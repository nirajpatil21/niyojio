import { useEffect, useState } from 'react';
import { action, safeError, supabase } from './backend';
import { Button, Logo, Tag, heading, panel, shell } from './ui';

type Business = { user_id: string; name: string; verification: string };
type Brief = { id: string; title: string; company: string; status: string };

export function AdminWorkspace({ logout }: { logout: () => void }) {
  const [records, setRecords] = useState<{ businesses: Business[]; briefs: Brief[] }>();
  const [reload, setReload] = useState(0);
  const [pending, setPending] = useState(false);
  const [issue, setIssue] = useState('');
  useEffect(() => {
    let current = true;
    Promise.all([
      supabase.from('business_profiles').select('user_id,name,verification').order('created_at', { ascending: false }).limit(100),
      supabase.from('projects').select('id,title,company,status').order('created_at', { ascending: false }).limit(100),
    ]).then(([businesses, briefs]) => {
      if (!current) return;
      if (businesses.error || briefs.error) { setIssue(safeError(businesses.error ?? briefs.error)); return; }
      setRecords({ businesses: businesses.data ?? [], briefs: briefs.data ?? [] });
    }).catch(error => { if (current) setIssue(safeError(error)); });
    return () => { current = false; };
  }, [reload]);

  async function change(name: string, args: Record<string, string>) {
    setIssue(''); setPending(true);
    try { await action(name, args); setReload(value => value + 1); }
    catch (error) { setIssue(safeError(error)); }
    finally { setPending(false); }
  }

  return <main className={`${shell} min-h-screen py-8 text-ni-ink`}>
    <div className="mb-6 flex flex-wrap justify-between gap-3"><Logo /><Button variant="secondary" disabled={pending} onClick={logout}>Sign out</Button></div>
    <h1 className={`${heading} mb-2 text-3xl sm:text-4xl`}>Marketplace administration</h1>
    <p className="mb-5 text-sm text-ni-muted">Review recent businesses and hide projects that don’t meet marketplace standards.</p>
    {issue && <div role="alert" className="mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-ni-peach p-3 text-sm">{issue}<Button variant="secondary" onClick={() => { setIssue(''); setReload(value => value + 1); }}>Retry</Button></div>}
    {!records && !issue && <p role="status" className="text-sm text-ni-muted">Loading moderation records…</p>}
    {records && <div className="grid gap-4 lg:grid-cols-2">
      <section className={`${panel} p-5`}><h2 className="font-display text-xl font-semibold">Recent businesses</h2>
        {!records.businesses.length && <p className="mt-2 text-sm text-ni-muted">No businesses yet.</p>}
        <ul className="mt-2 divide-y divide-ni-brand/15">{records.businesses.map(item => <li key={item.user_id} className="grid gap-2 py-3"><div className="flex flex-wrap items-center gap-2"><p className="font-semibold">{item.name}</p><Tag>{item.verification}</Tag></div><div className="flex flex-wrap gap-2">{(['verified','rejected'] as const).filter(value => value !== item.verification).map(value => <Button key={value} variant="secondary" disabled={pending} onClick={() => void change('admin_verify_business', { p_business: item.user_id, p_decision: value })}>{value === 'verified' ? 'Mark verified' : 'Reject verification'}</Button>)}</div></li>)}</ul>
      </section>
      <section className={`${panel} p-5`}><h2 className="font-display text-xl font-semibold">Recent projects</h2>
        {!records.briefs.length && <p className="mt-2 text-sm text-ni-muted">No projects yet.</p>}
        <ul className="mt-2 divide-y divide-ni-brand/15">{records.briefs.map(item => <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3"><div><p className="font-semibold">{item.title}</p><p className="text-sm text-ni-muted">{item.company} · {item.status}</p></div>{['open','closed'].includes(item.status) && <Button variant="secondary" disabled={pending} onClick={() => { if (window.confirm(`Hide “${item.title}” from the marketplace?`)) void change('admin_moderate_project', { p_project: item.id }); }}>Hide project</Button>}</li>)}</ul>
      </section>
    </div>}
  </main>;
}
