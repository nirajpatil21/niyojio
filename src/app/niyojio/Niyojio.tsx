import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { ArrowRight } from 'lucide-react';
import { BrandKit, Landing } from './Landing';
import { Workspace, type Role, type View } from './Workspace';
import { AccountAccess, type AccessMode } from './AccountAccess';
import { AdminWorkspace } from './AdminWorkspace';
import { action, getIdentity, loadWorkspace, publishedProjects, safeError, supabase, updateProfile, writeProject, type Identity } from './backend';
import { Button, Dialog, Logo, input, panel, shell, type Project } from './ui';

export default function Niyojio() {
  const [screen, setScreen] = useState<'landing' | 'access' | 'workspace' | 'brand'>('landing');
  const [mode, setMode] = useState<AccessMode>('login');
  const [preferred, setPreferred] = useState<Role | null>(null);
  const [view, setView] = useState<View>('Overview');
  const [session, setSession] = useState<Session | null>(null);
  const [recovery, setRecovery] = useState(false);
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [data, setData] = useState<Awaited<ReturnType<typeof loadWorkspace>> | null>(null);
  const [featured, setFeatured] = useState<Project[]>([]);
  const [listingStatus, setListingStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [applying, setApplying] = useState<Project | null>(null);
  const [pending, setPending] = useState(false);
  const [issue, setIssue] = useState('');
  const [applicationError, setApplicationError] = useState('');
  const [reload, setReload] = useState(0);
  const locked = useRef(false);
  const authUser = useRef<string | undefined>(undefined);
  const identityId = session?.user.id;
  const email = session?.user.email ?? '';

  useEffect(() => { window.scrollTo(0, 0); }, [screen, view]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, next) => {
      if (authUser.current !== next?.user.id) {
        authUser.current = next?.user.id;
        setIdentity(null); setData(null); setView('Overview'); setApplying(null);
      }
      setSession(next);
      if (!next) {
        setRecovery(false);
        if (event === 'SIGNED_OUT') setScreen('landing');
      }
      if (event === 'PASSWORD_RECOVERY') {
        setRecovery(true); setMode('recovery'); setScreen('access');
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!identityId || recovery) return;
    let current = true;
    setIssue('');
    setScreen('workspace');
    getIdentity(identityId, email).then(account => {
      if (!current) return;
      setIdentity(account);
      setScreen('workspace');
    }).catch(error => {
      if (current) { setIdentity(null); setScreen('workspace'); setIssue(safeError(error)); }
    });
    return () => { current = false; };
  }, [identityId, email, recovery, reload]);

  useEffect(() => {
    if (!identity || identity.role === 'admin' || recovery || identity.id !== identityId) return;
    let current = true;
    loadWorkspace(identity).then(fresh => { if (current) setData(fresh); }).catch(error => { if (current) setIssue(safeError(error)); });
    return () => { current = false; };
  }, [identity, identityId, recovery]);

  useEffect(() => {
    if (screen !== 'landing') return;
    let current = true;
    setListingStatus('loading');
    publishedProjects().then(items => { if (current) { setFeatured(items); setListingStatus('ready'); } })
      .catch(() => { if (current) { setFeatured([]); setListingStatus('error'); } });
    return () => { current = false; };
  }, [screen]);

  useEffect(() => {
    if (!identityId || !identity || identity.id !== identityId || identity.role === 'admin' || recovery) return;
    let closed = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => { loadWorkspace(identity).then(next => { if (!closed && !locked.current) setData(next); }).catch(() => {}); }, 250);
    };
    const channel = supabase.channel(`niyojio-workspace-${identityId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications', filter: `user_id=eq.${identityId}` }, refresh)
      .subscribe();
    return () => { closed = true; clearTimeout(timeout); void supabase.removeChannel(channel); };
  }, [identity, identityId, recovery]);

  function start(next?: Role, nextMode: AccessMode = 'register') {
    if (identityId && !recovery) { setScreen('workspace'); return; }
    setPreferred(next ?? null); setMode(nextMode); setScreen('access');
  }
  function openProject(project: Project) { setApplicationError(''); setApplying(project); }

  async function mutate(write: () => Promise<void>, after?: () => void, report = setIssue) {
    if (locked.current || !identity || identity.id !== identityId || recovery) return false;
    locked.current = true; setPending(true); report('');
    try {
      await write();
      if (authUser.current !== identity.id) return false;
      after?.();
      try { const fresh = await loadWorkspace(identity); if (authUser.current === identity.id) setData(fresh); }
      catch { if (authUser.current === identity.id) setIssue('Your change was saved, but the workspace could not refresh. Use Retry to reload it.'); }
      return true;
    } catch (error) { if (authUser.current === identity.id) report(safeError(error)); return false; }
    finally { locked.current = false; setPending(false); }
  }

  async function logout() {
    if (locked.current) return;
    const result = await supabase.auth.signOut({ scope: 'local' });
    if (result.error) { setIssue(safeError(result.error)); return; }
    setApplying(null); setScreen('landing'); setView('Overview'); setIssue('');
  }

  function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!applying || identity?.role !== 'student') return;
    const note = String(new FormData(event.currentTarget).get('note') ?? '').trim();
    if (!note) return;
    void mutate(() => action('submit_application', { p_project: applying.id, p_note: note }), () => { setApplying(null); setView('My Applications'); setScreen('workspace'); }, setApplicationError);
  }

  return <>
    {screen === 'landing' && <Landing onStart={start} onLogin={() => start(undefined,'login')} onApply={openProject} onBrand={() => setScreen('brand')} projects={featured} listingStatus={listingStatus} />}
    {screen === 'access' && <AccountAccess key={`${mode}-${preferred}`} preferred={preferred} initialMode={mode} back={() => setScreen('landing')} onRecovered={() => { setRecovery(false); setScreen('workspace'); }} />}
    {screen === 'brand' && <BrandKit onBack={() => setScreen('landing')} />}
    {screen === 'workspace' && issue && <div className={`${shell} py-4`}><div role="alert" className={`${panel} flex flex-wrap items-center justify-between gap-3 p-4 text-sm`}>{issue}<Button variant="secondary" onClick={() => setReload(value => value + 1)}>Retry</Button></div></div>}
    {screen === 'workspace' && !recovery && identity?.id === identityId && identity && data && identity.role !== 'admin' && <Workspace
      key={identity.id} role={identity.role} userId={identity.id} view={view} navigate={setView} logout={logout}
      projects={data.projects} applications={data.applications} contracts={data.contracts} notifications={data.notifications} payments={data.payments} certificates={data.certificates} savedProjects={data.saved}
      onApply={openProject} onReview={(id, status) => { if (status === 'Active' || status === 'Declined') void mutate(() => action('review_application', { p_application: id, p_accept: status === 'Active' })); }}
      account={identity.account} onAccount={account => mutate(() => updateProfile(identity, account), () => setIdentity({ ...identity, account }))}
      onPost={project => mutate(() => writeProject(project), () => setView('My Projects'))}
      onCloseProject={id => mutate(() => action('close_project', { p_project: id }))}
      onDeliver={(id, note) => mutate(() => action('deliver_contract', { p_contract: id, p_note: note }))}
      onApprove={id => mutate(() => action('approve_contract', { p_contract: id }))}
      onSaveProject={id => mutate(async () => {
        const result = data.saved.includes(id) ? await supabase.from('saved_projects').delete().eq('student_id', identity.id).eq('project_id', id)
          : await supabase.from('saved_projects').insert({ student_id: identity.id, project_id: id });
        if (result.error) throw result.error;
      })}
      alerts={identity.alerts} onAlerts={value => mutate(async () => {
        const { error } = await supabase.from('users').update({ alerts_enabled: value }).eq('id', identity.id).select('id').single();
        if (error) throw error;
      }, () => setIdentity({ ...identity, alerts: value }))}
      onReadNotifications={() => void mutate(() => action('read_notifications'))}
      pending={pending}
    />}
    {screen === 'workspace' && !recovery && identity?.id === identityId && identity?.role === 'admin' && <AdminWorkspace key={identity.id} logout={logout} />}
    {screen === 'workspace' && (!identity || identity.id !== identityId || (!data && identity.role !== 'admin')) && <main className={`${shell} py-8`}><Logo /><p className="my-5 text-sm text-ni-muted" role="status">{issue ? 'Workspace could not load.' : 'Loading your workspace…'}</p><Button variant="secondary" onClick={logout}>Sign out</Button></main>}
    {applying && <Dialog title={applying.title} onClose={() => setApplying(null)}>
      <p className="mb-2 text-sm font-semibold text-ni-brand">{applying.company} · {applying.duration} · {applying.budget}</p>
      <p className="mb-4 leading-relaxed text-ni-muted">{applying.description}</p>
      {!identityId ? <Button onClick={() => { setApplying(null); start('student','login'); }}>Sign in to apply</Button>
        : identity?.role !== 'student' ? <p className="text-sm text-ni-muted">{identity ? 'Only student accounts can apply.' : 'Loading your account…'}</p>
        : data?.applications.some(a => a.personal && a.projectId === applying.id) ?
          <div className="rounded-xl bg-ni-cream p-4"><p className="text-sm text-ni-dark">You already have an application for this role.</p><Button variant="secondary" className="mt-3" onClick={() => { setApplying(null); setView('My Applications'); setScreen('workspace'); }}>View my applications</Button></div> :
          <form onSubmit={submitApplication} className="grid gap-3"><label className="grid gap-1.5 text-sm font-semibold">Why are you a good fit?<textarea name="note" rows={3} className={input} required maxLength={500} placeholder="Briefly describe a relevant skill or project." /></label>{applicationError && <p role="alert" className="text-sm text-ni-dark">{applicationError}</p>}<Button type="submit" disabled={pending}>{pending ? 'Submitting…' : 'Submit application'} <ArrowRight aria-hidden="true" className="size-4" /></Button></form>}
    </Dialog>}
  </>;
}
