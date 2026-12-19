import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Building2, GraduationCap } from 'lucide-react';
import { authRedirect, safeError, supabase } from './backend';
import { Button, Logo, Tag, Tile, heading, input, panel, shell } from './ui';
import type { Role } from './Workspace';

export type AccessMode = 'login' | 'register' | 'forgot' | 'recovery';

export function AccountAccess({ preferred, initialMode, back, onRecovered }: {
  preferred: Role | null; initialMode: AccessMode; back: () => void; onRecovered: () => void;
}) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState<Role>(preferred ?? 'student');
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  function change(next: AccessMode) { setMode(next); setNotice(''); setError(''); }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    setPending(true); setError(''); setNotice('');
    try {
      if (mode === 'register') {
        const name = String(data.get('name') ?? '').trim();
        if (name.length < 2) { setError('Enter at least two characters for the name.'); return; }
        const result = await supabase.auth.signUp({ email, password, options: {
          data: { niyojio_role: role, display_name: name }, emailRedirectTo: authRedirect(),
        } });
        if (result.error) throw result.error;
        if (!result.data.session) setNotice('Check your email for a verification link, then return to sign in.');
      } else if (mode === 'login') {
        const result = await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
      } else if (mode === 'forgot') {
        const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: authRedirect() });
        if (result.error) throw result.error;
        setNotice('If an account exists for that email, you’ll receive password reset instructions.');
      } else {
        if (password !== String(data.get('confirm') ?? '')) { setError('The passwords do not match.'); return; }
        const result = await supabase.auth.updateUser({ password });
        if (result.error) throw result.error;
        onRecovered();
      }
    } catch (failure) { setError(safeError(failure)); }
    finally { setPending(false); }
  }

  const titles = { login: 'Sign in to NIYOJIO', register: 'Choose your NIYOJIO workspace.', forgot: 'Reset your password', recovery: 'Set a new password' };
  return <main className="min-h-screen bg-ni-cream text-ni-ink">
    <div className={`${shell} flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-ni-brand/12 py-3`}><Logo tagline />{mode !== 'recovery' && <Button variant="quiet" onClick={back}><ArrowLeft aria-hidden="true" className="size-4" /> Back to website</Button>}</div>
    <div className={`${shell} py-12 sm:py-16`}>
      <Tag>Account access</Tag>
      <h1 className={`${heading} mt-4 max-w-2xl text-4xl sm:text-5xl`}>{titles[mode]}</h1>
      {mode === 'register' && <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {[
          { role: 'student' as const, icon: GraduationCap, title: 'I’m a student', copy: 'Find opportunities, apply for projects, and build a portfolio.' },
          { role: 'business' as const, icon: Building2, title: 'I’m a business', copy: 'Post a project brief, review applicants, and work with student talent.' },
        ].map(item => <button type="button" aria-pressed={role === item.role} key={item.role} onClick={() => setRole(item.role)} className={`${panel} p-5 text-left sm:p-7 ${role === item.role ? 'border-ni-brand ring-1 ring-ni-brand' : ''}`}><Tile icon={item.icon} peach={item.role === 'business'} /><span className="mt-4 block font-display text-xl font-semibold">{item.title}</span><span className="mt-2 block text-sm text-ni-muted">{item.copy}</span></button>)}
      </div>}
      <form key={mode} onSubmit={submit} className={`${panel} mt-7 grid max-w-xl gap-4 p-5 sm:p-7`}>
        {mode === 'register' && <label className="grid gap-1.5 text-sm font-semibold">{role === 'student' ? 'Full name' : 'Business name'}<input className={input} name="name" autoComplete={role === 'student' ? 'name' : 'organization'} required minLength={2} maxLength={100} /></label>}
        {mode !== 'recovery' && <label className="grid gap-1.5 text-sm font-semibold">Email<input className={input} type="email" name="email" required autoComplete="email" /></label>}
        {mode !== 'forgot' && <label className="grid gap-1.5 text-sm font-semibold">Password<input className={input} type="password" name="password" required minLength={mode === 'login' ? undefined : 12} maxLength={72} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />{mode !== 'login' && <span className="font-normal text-ni-muted">Use at least 12 characters.</span>}</label>}
        {mode === 'recovery' && <label className="grid gap-1.5 text-sm font-semibold">Confirm password<input className={input} type="password" name="confirm" required minLength={12} maxLength={72} autoComplete="new-password" /></label>}
        {error && <p role="alert" className="rounded-xl bg-ni-peach p-3 text-sm text-ni-dark">{error}</p>}
        {notice && <p role="status" className="rounded-xl bg-ni-lavender p-3 text-sm text-ni-dark">{notice}</p>}
        <Button type="submit" disabled={pending}>{pending ? 'Working…' : mode === 'register' ? 'Create account' : mode === 'login' ? 'Sign in' : mode === 'forgot' ? 'Send reset link' : 'Update password'} <ArrowRight aria-hidden="true" className="size-4" /></Button>
        {mode !== 'recovery' && <div className="flex flex-wrap gap-2">
          {mode !== 'login' && <Button variant="quiet" onClick={() => change('login')}>Back to sign in</Button>}
          {mode === 'login' && <><Button variant="quiet" onClick={() => change('register')}>Create an account</Button><Button variant="quiet" onClick={() => change('forgot')}>Forgot password?</Button></>}
        </div>}
      </form>
    </div>
  </main>;
}
