import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award, Bell, BookOpen, BriefcaseBusiness, CheckCircle2, ChevronDown, CircleUserRound, ClipboardList, CreditCard, FolderCheck, GraduationCap, LayoutDashboard, LogOut, Menu, MessageSquare, Plus, Search, Settings, Sparkles, Users, type LucideIcon } from 'lucide-react';
import { Button, Dialog, Logo, ProjectCard, Tag, Tile, heading, input, panel, type Project } from './ui';
import { CoursesView } from '../components/courses-view';
import { CareerInsights } from '../components/career-insights';
import { datasetInternships } from '../internship-dataset';
import { money, supabase, safeError, type Certificate, type Contract, type Notification, type Payment } from './backend';
import { ContractMessages } from './ContractMessages';

export type Role = 'student' | 'business';
export type Status = 'Under review' | 'Active' | 'Completed' | 'Declined';
export type Application = { id: string; projectId: string; studentId: string; person: string; note: string; status: Status; personal?: boolean };
export type Account = { name: string; email: string; summary: string; skills: string; education?: string; website?: string; verification?: string };
export type View = 'Overview' | 'Explore Projects' | 'My Applications' | 'Active Projects' | 'Completed Projects' | 'My Skills' | 'Certificates' | 'Profile' | 'Settings' | 'Post a Project' | 'My Projects' | 'Applications' | 'Student Talent' | 'Messages' | 'Payments' | 'Business Profile';
const studentNav: [View, LucideIcon][] = [['Overview', LayoutDashboard], ['Explore Projects', Search], ['My Applications', ClipboardList], ['Active Projects', BriefcaseBusiness], ['Completed Projects', FolderCheck], ['My Skills', Sparkles], ['Messages', MessageSquare], ['Payments', CreditCard], ['Certificates', Award], ['Profile', CircleUserRound], ['Settings', Settings]];
const businessNav: [View, LucideIcon][] = [['Overview', LayoutDashboard], ['Post a Project', Plus], ['My Projects', BriefcaseBusiness], ['Applications', ClipboardList], ['Student Talent', Users], ['Messages', MessageSquare], ['Payments', CreditCard], ['Business Profile', CircleUserRound], ['Settings', Settings]];
const categories = [['technology','Technology'],['data','Data & Analytics'],['design','Design'],['marketing','Marketing'],['research','Research'],['operations','Business & Operations']];

function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return <section className={`${panel} p-4 sm:p-6`}><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-lg font-semibold">{title}</h2>{action}</div>{children}</section>;
}
function Empty({ children }: { children: ReactNode }) { return <p className="rounded-xl bg-ni-cream p-4 text-sm text-ni-muted">{children}</p>; }
function Stats({ items }: { items: { label: string; number: number; icon: LucideIcon }[] }) {
  return <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">{items.map(({ label, number, icon }, i) => <div key={label} className={`${panel} p-3 sm:p-4`}><Tile icon={icon} peach={i % 2 === 0} /><dt className="mt-3 text-sm text-ni-muted">{label}</dt><dd className="font-display text-2xl font-bold tabular-nums">{number}</dd></div>)}</dl>;
}
function ApplicationList({ items, projects, review, busy }: { items: Application[]; projects: Project[]; review?: (id: string, status: Status) => void; busy?: boolean }) {
  if (!items.length) return <Empty>No records to show in this view yet.</Empty>;
  return <ul className="divide-y divide-ni-brand/12">{items.map(item => { const project = projects.find(p => p.id === item.projectId); return <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
    <div className="min-w-0"><p className="font-semibold">{review ? item.person : project?.title}</p><p className="mt-0.5 text-sm text-ni-muted">{review ? project?.title : project?.company}</p>{review && <p className="mt-1 max-w-xl text-sm text-ni-muted">{item.note}</p>}</div>
    <div className="flex flex-wrap items-center gap-2"><Tag peach={item.status === 'Under review'}>{item.status}</Tag>
      {review && item.status === 'Under review' && <><Button variant="secondary" disabled={busy} onClick={() => review(item.id, 'Declined')}>Decline</Button>{project?.status === 'open' && Date.parse(project.deadline ?? '') > Date.now() && <Button disabled={busy} onClick={() => review(item.id, 'Active')}>Accept</Button>}</>}
    </div>
  </li>; })}</ul>;
}

function TalentList({ items, projects, onView }: { items: Application[]; projects: Project[]; onView: (id: string) => void }) {
  return items.length ? <div className="grid gap-3 lg:grid-cols-3">{items.map(person => <article key={person.id} className="min-w-0 rounded-2xl border border-ni-brand/15 bg-ni-cream p-4"><span className="grid size-10 place-items-center rounded-full bg-ni-lavender text-sm font-bold text-ni-dark">{person.person.split(' ').slice(0,2).map(part => part[0]).join('')}</span><h3 className="mt-3 font-display font-semibold">{person.person}</h3><p className="mt-1 text-sm text-ni-muted">{projects.find(p => p.id === person.projectId)?.title}</p><div className="my-3"><Tag>{person.status}</Tag></div><Button variant="secondary" onClick={() => onView(person.id)}>View profile</Button></article>)}</div> : <Empty>Students who apply to your projects will appear here.</Empty>;
}

function PostForm({ onSave, onCancel, company, existing, pending }: { onSave: (project: Project) => Promise<boolean>; onCancel: () => void; company: string; existing?: Project; pending: boolean }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    if (!text('title') || !text('description') || !text('skills')) return;
    void onSave({ id: existing?.id ?? '', title: text('title'), company, skills: Array.from(new Set(text('skills').split(',').map(v => v.trim()).filter(Boolean))), duration: `${text('duration')} weeks`, budget: text('budget'), location: text('location'), description: text('description'), kind: 0, owned: true, category: text('category'), stipendPaise: Math.round(Number(text('budget')) * 100), durationWeeks: Number(text('duration')), deadline: new Date(`${text('deadline')}T23:59:59+05:30`).toISOString(), positions: Number(text('positions')), experience: text('experience') });
  }
  return <Section title="Project brief"><form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
    <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Project title<input className={input} name="title" required minLength={3} maxLength={90} defaultValue={existing?.title} placeholder="e.g. Redesign our onboarding flow" /></label>
    <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Deliverables<textarea className={input} name="description" required minLength={10} maxLength={5000} rows={4} defaultValue={existing?.description} /></label>
    <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Required skills (comma-separated)<input className={input} name="skills" required maxLength={500} defaultValue={existing?.skills.join(', ')} placeholder="Figma, User research" /></label>
    <label className="grid gap-1.5 text-sm font-semibold">Duration (weeks)<input className={input} name="duration" type="number" required min={1} max={12} defaultValue={existing?.durationWeeks ?? 2} /></label>
    <label className="grid gap-1.5 text-sm font-semibold">Stipend (₹)<input className={input} name="budget" type="number" required min={1} max={1000000} step="0.01" defaultValue={existing?.stipendPaise ? existing.stipendPaise / 100 : ''} /></label>
    <label className="grid gap-1.5 text-sm font-semibold">Category<select name="category" className={input} defaultValue={existing?.category}>{categories.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
    <label className="grid gap-1.5 text-sm font-semibold">Application deadline (India time)<input className={input} name="deadline" type="date" required defaultValue={existing?.deadline?.slice(0,10)} /></label>
    <label className="grid gap-1.5 text-sm font-semibold">Available positions<input className={input} name="positions" type="number" required min={1} max={100} defaultValue={existing?.positions ?? 1} /></label>
    <label className="grid gap-1.5 text-sm font-semibold">Experience<select className={input} name="experience" defaultValue={existing?.experience}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
    <label className="grid gap-1.5 text-sm font-semibold">Work mode<select name="location" className={input} defaultValue={existing?.location}><option>Remote</option><option>On-site</option><option>Hybrid</option></select></label>
    <div className="flex flex-wrap gap-2 sm:col-span-2"><Button type="submit" disabled={pending}>{existing ? 'Save changes' : 'Publish project'}</Button><Button variant="secondary" onClick={onCancel}>Cancel</Button></div>
  </form></Section>;
}

function ProfileForm({ account, onSave, role, pending }: { account: Account; onSave: (account: Account) => Promise<boolean>; role: Role; pending: boolean }) {
  const [notice, setNotice] = useState(false);
  return <Section title={role === 'business' ? 'Business information' : 'Profile information'}><form className="grid gap-4" onSubmit={async event => {
    event.preventDefault(); const data = new FormData(event.currentTarget); const value = (key: string) => String(data.get(key) ?? '').trim();
    if (!value('name')) return;
    setNotice(false);
    setNotice(await onSave({ ...account, name: value('name'), summary: value('summary'), skills: value('skills'), education: value('education'), website: value('website') }));
  }}>
    <label className="grid gap-1.5 text-sm font-semibold">{role === 'business' ? 'Business name' : 'Full name'}<input className={input} name="name" defaultValue={account.name} required /></label>
    <label className="grid gap-1.5 text-sm font-semibold">Sign-in email<input className={input} type="email" value={account.email} readOnly /></label>
    <label className="grid gap-1.5 text-sm font-semibold">About<textarea className={input} name="summary" rows={4} maxLength={2000} defaultValue={account.summary} /></label>
    <label className="grid gap-1.5 text-sm font-semibold">{role === 'student' ? 'Portfolio URL' : 'Business website'}<input className={input} type="url" name="website" pattern="https://.+" maxLength={600} placeholder="https://" defaultValue={account.website} /></label>
    {role === 'student' && <><label className="grid gap-1.5 text-sm font-semibold">Education<input className={input} name="education" maxLength={300} defaultValue={account.education} /></label><label className="grid gap-1.5 text-sm font-semibold">Skills (comma-separated)<input className={input} name="skills" maxLength={750} defaultValue={account.skills} /></label></>}
    {role === 'business' && <Tag peach>Verification: {account.verification ?? 'unverified'}</Tag>}
    <div className="flex flex-wrap items-center gap-3"><Button type="submit" disabled={pending}>Save profile</Button>{notice && <p role="status" className="text-sm text-ni-brand">Profile saved.</p>}</div>
  </form></Section>;
}

export function Workspace({ role, userId, view, navigate, logout, projects, applications, onApply, onReview, onPost, account, onAccount, contracts, payments, certificates, notifications, savedProjects, alerts, onAlerts, onCloseProject, onDeliver, onApprove, onSaveProject, onReadNotifications, pending: busy }: {
  role: Role; userId: string; view: View; navigate: (view: View) => void; logout: () => void; projects: Project[]; applications: Application[]; onApply: (project: Project) => void; onReview: (id: string, status: Status) => void; onPost: (project: Project) => Promise<boolean>; account: Account; onAccount: (account: Account) => Promise<boolean>;
  contracts: Contract[]; payments: Payment[]; certificates: Certificate[]; notifications: Notification[]; savedProjects: string[];
  alerts: boolean; onAlerts: (value: boolean) => Promise<boolean>; pending: boolean;
  onCloseProject: (id: string) => Promise<boolean>; onDeliver: (id: string, note: string) => Promise<boolean>; onApprove: (id: string) => Promise<boolean>; onSaveProject: (id: string) => Promise<boolean>; onReadNotifications: () => void;
}) {
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState('All locations');
  const [thread, setThread] = useState<string>();
  const [editing, setEditing] = useState<Project>();
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [profile, setProfile] = useState<{ id: string; details?: { name: string; education: string; summary: string; skills: string[] }; error?: string } | null>(null);
  const [resource, setResource] = useState<'skills' | 'courses' | 'insights'>('skills');
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [archive, setArchive] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [selectedArchive, setSelectedArchive] = useState<(typeof datasetInternships)[number] | null>(null);
  const myApplications = applications.filter(item => item.personal);
  const owned = projects.filter(project => project.owned);
  const reviewItems = applications.filter(item => owned.some(p => p.id === item.projectId));
  const active = myApplications.filter(item => item.status === 'Active');
  const completed = myApplications.filter(item => item.status === 'Completed');
  const waiting = myApplications.filter(item => item.status === 'Under review');
  const pending = reviewItems.filter(item => item.status === 'Under review');
  const skills = account.skills.split(',').map(skill => skill.trim()).filter(Boolean);
  const profileCompletion = [account.name, account.email, account.summary, account.skills].filter(s => s.trim()).length * 25;
  const choose = (next: View) => { setEditing(undefined); setThread(undefined); setMobile(false); navigate(next); };
  const contact = (id: string) => { choose('Messages'); setThread(id); };
  const openProfile = async (id: string) => {
    const applicant = reviewItems.find(item => item.id === id);
    if (!applicant) return;
    setProfile({ id });
    const result = await supabase.from('student_profiles').select('name,education,summary,skills').eq('user_id', applicant.studentId).single();
    setProfile(current => current?.id !== id ? current : result.error ? { id, error: safeError(result.error) } : { id, details: result.data });
  };
  const student = role === 'student';
  const title = view === 'Overview' ? student ? 'Student overview' : 'Business overview' : view;
  const term = search.trim().toLowerCase();
  const open = (p: Project) => p.status === 'open' && Date.parse(p.deadline ?? '') > Date.now() && p.available !== false;
  const recommended = projects.filter(p => open(p) && !myApplications.some(a => a.projectId === p.id)).slice(0, 3);
  const unread = notifications.filter(item => !item.read_at).length;
  const contractList = (items: Contract[]) => items.length ? <ul className="grid gap-3">{items.map(contract => <li key={contract.id} className="grid gap-3 rounded-xl border border-ni-brand/15 p-4">
    <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="font-semibold">{projects.find(p => p.id === contract.project_id)?.title ?? 'Project contract'}</h3><p className="text-sm text-ni-muted">{student ? contract.company : contract.student_name} · {money(contract.stipend_paise)}</p></div><Tag>{({active:'In progress',submitted:'Work submitted',approved:'Approved · payment not verified',settled:'Settled',cancelled:'Cancelled'})[contract.status]}</Tag></div>
    {contract.delivery_note && <p className="whitespace-pre-wrap break-words text-sm">{contract.delivery_note}</p>}
    {student && contract.status === 'active' && <form className="grid gap-2" onSubmit={async event => { event.preventDefault(); const form = event.currentTarget; const note = String(new FormData(form).get('delivery') ?? '').trim(); if (note && await onDeliver(contract.id, note)) form.reset(); }}><label className="grid gap-1.5 text-sm font-semibold">Deliverables<textarea className={input} name="delivery" required maxLength={2000} rows={2} /></label><div><Button type="submit" disabled={busy}>Submit work</Button></div></form>}
    <div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={() => contact(contract.id)}>Messages</Button>{!student && contract.status === 'submitted' && <Button disabled={busy} onClick={() => void onApprove(contract.id)}>Approve work</Button>}</div>
  </li>)}</ul> : <Empty>No contracts to show in this view yet.</Empty>;
  let content: ReactNode;

  switch (view) {
    case 'Overview':
      content = student ? <>
        <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]"><div className="rounded-[24px] bg-ni-dark p-6 text-white sm:p-7"><Tag peach>Student workspace</Tag><h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">Welcome, {account.name.split(' ')[0] || 'student'}.</h2><p className="mt-2 text-sm leading-relaxed text-ni-lavender">Find a project that fits your skills and turn it into work you can show.</p><Button variant="secondary" className="mt-5" onClick={() => choose('Explore Projects')}>Explore Projects <ArrowRight className="size-4" aria-hidden="true" /></Button></div><Section title="Profile completion"><p className="font-display text-3xl font-bold text-ni-brand">{profileCompletion}%</p><div role="progressbar" aria-label="Profile completion" aria-valuenow={profileCompletion} className="my-3 h-2 overflow-hidden rounded-full bg-ni-lavender"><div className="h-full rounded-full bg-ni-brand" style={{ width: `${profileCompletion}%` }} /></div><p className="mb-2 text-sm text-ni-muted">Add a bio and skills so businesses can see what you bring.</p><Button variant="quiet" onClick={() => choose('Profile')}>Edit profile <ArrowUpRight className="size-4" aria-hidden="true" /></Button></Section></div>
        <Stats items={[{ label: 'Active applications', number: waiting.length, icon: ClipboardList }, { label: 'Ongoing projects', number: active.length, icon: BriefcaseBusiness }, { label: 'Completed projects', number: completed.length, icon: FolderCheck }, { label: 'Skills in profile', number: skills.length, icon: Sparkles }]} />
        <div><h2 className="mb-3 font-display text-xl font-semibold">Recommended opportunities</h2><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{recommended.map(project => <ProjectCard key={project.id} project={project} onApply={onApply} />)}</div>{!recommended.length && <Empty>No new open projects right now.</Empty>}</div>
        <div className="grid gap-4 xl:grid-cols-3"><Section title="Active applications"><ApplicationList items={waiting} projects={projects} /></Section><Section title="Recently completed"><ApplicationList items={completed.slice(-3)} projects={projects} /></Section><Section title="Skills overview"><div className="flex flex-wrap gap-2">{skills.map(skill => <Tag key={skill}>{skill}</Tag>)}</div>{!skills.length && <Empty>Add skills from your profile.</Empty>}<Button variant="quiet" className="mt-2" onClick={() => choose('My Skills')}>See skills & courses</Button></Section></div>
      </> : <>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-ni-dark p-6 text-white sm:p-7"><div><Tag peach>Business workspace</Tag><h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{account.name || 'Your business'}</h2><p className="mt-2 text-sm text-ni-lavender">Post focused briefs, review applicants, and track project delivery.</p></div><Button variant="secondary" onClick={() => choose('Post a Project')}><Plus aria-hidden="true" className="size-4" /> Post a Project</Button></div>
        <Stats items={[{ label: 'Open projects', number: owned.filter(open).length, icon: BriefcaseBusiness }, { label: 'Total applications', number: reviewItems.length, icon: Users }, { label: 'Projects completed', number: owned.filter(p => p.completed).length, icon: FolderCheck }, { label: 'Pending reviews', number: pending.length, icon: ClipboardList }]} />
        <Section title="Recent applicants"><TalentList items={reviewItems.slice(-3).reverse()} projects={projects} onView={id => void openProfile(id)} /></Section>
        <Section title="Recent project activity" action={<Button variant="quiet" onClick={() => choose('Applications')}>Review applications</Button>}><ApplicationList items={reviewItems.slice(-4).reverse()} projects={projects} review={onReview} busy={busy} /></Section>
      </>;
      break;
    case 'Explore Projects': {
      const results = projects.filter(p => (savedOnly ? savedProjects.includes(p.id) : open(p)) && (mode === 'All locations' || p.location === mode) && [p.title, p.company, ...p.skills].some(v => v.toLowerCase().includes(term)));
      const archived = datasetInternships.filter(p => [p.title, p.company, p.location].some(v => v.toLowerCase().includes(term)));
      content = <>
        <div className={`${panel} flex flex-wrap gap-3 p-4`}>
          <label className="relative min-w-0 flex-[1_1_13rem]"><Search aria-hidden="true" className="absolute top-3.5 left-3 size-4 text-ni-brand" /><input className={`${input} pl-9`} aria-label="Search projects" placeholder="Search projects, companies, or skills" value={search} onChange={event => setSearch(event.target.value)} /></label>
          {!archive && <select className={`${input} w-full sm:w-auto`} aria-label="Filter by work mode" value={mode} onChange={event => setMode(event.target.value)}>{['All locations', 'Remote', 'On-site', 'Hybrid'].map(item => <option key={item}>{item}</option>)}</select>}
          {!archive && <Button variant="secondary" aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}>{savedOnly ? 'Show all open projects' : 'Show saved projects'}</Button>}
          <Button variant="secondary" aria-pressed={archive} onClick={() => { setArchive(!archive); setSearch(''); }}>{archive ? 'Back to marketplace' : 'Browse 2025 archive'}</Button>
        </div>
        <p className="text-sm text-ni-muted">{archive ? `${archived.length} archived Internshala listings · June 2025. View only.` : `${results.length} ${savedOnly ? 'saved' : 'open'} projects`}</p>
        {archive ? <div className="grid gap-3 md:grid-cols-2">{archived.map(p => <article key={p.id} className={`${panel} flex flex-wrap items-center justify-between gap-3 p-4`}><div><h3 className="font-semibold">{p.title}</h3><p className="text-sm text-ni-muted">{p.company} · {p.location}</p></div><Button variant="secondary" onClick={() => setSelectedArchive(p)}>View details</Button></article>)}</div> :
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{results.map(project => <div key={project.id} className="grid content-start gap-2"><ProjectCard project={project} onApply={onApply} applied={myApplications.some(a => a.projectId === project.id)} /><Button variant="secondary" aria-pressed={savedProjects.includes(project.id)} disabled={busy} onClick={() => void onSaveProject(project.id)}>{savedProjects.includes(project.id) ? 'Remove from saved' : 'Save project'}</Button></div>)}</div>}
        {!archive && savedOnly && savedProjects.some(id => !projects.some(p => p.id === id)) && <div className={`${panel} grid gap-2 p-4`}><p className="text-sm text-ni-muted">Some saved projects are no longer publicly available.</p>{savedProjects.filter(id => !projects.some(p => p.id === id)).map((id, index) => <Button key={id} variant="secondary" disabled={busy} onClick={() => void onSaveProject(id)}>Remove unavailable project {index + 1}</Button>)}</div>}
        {(archive ? archived : results).length === 0 && <Empty>No projects match your filters.</Empty>}
      </>; break;
    }
    case 'My Applications': content = <Section title={view}><ApplicationList items={myApplications} projects={projects} /></Section>; break;
    case 'Active Projects': case 'Completed Projects':
      content = <Section title={view}>{contractList(contracts.filter(c => view === 'Completed Projects' ? c.status === 'settled' : c.status !== 'settled' && c.status !== 'cancelled'))}</Section>; break;
    case 'Certificates': content = <Section title="Completion certificates">{certificates.filter(c => !c.revoked_at).map(item => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-ni-brand/12 py-3"><p className="font-semibold">{projects.find(p => p.id === contracts.find(c => c.id === item.contract_id)?.project_id)?.title ?? 'Project certificate'}</p><Button variant="secondary" onClick={() => setCertificate(item)}>View certificate</Button></div>)}{!certificates.some(c => !c.revoked_at) && <Empty>No certificates have been issued. Certificates require approved work and verified settlement.</Empty>}</Section>; break;
    case 'My Skills':
      content = <>
        <div className="flex flex-wrap gap-2">{(['skills', 'courses', 'insights'] as const).map((item, i) => <Button key={item} variant={resource === item ? 'primary' : 'secondary'} aria-pressed={resource === item} onClick={() => setResource(item)}>{['Skills', 'Learning Courses', 'Career Insights'][i]}</Button>)}</div>
        {resource === 'skills' ? <Section title="Skills on your profile" action={<Button variant="quiet" onClick={() => choose('Profile')}>Edit skills</Button>}><div className="flex flex-wrap gap-2">{skills.map(skill => <Tag key={skill}>{skill}</Tag>)}</div>{!skills.length && <Empty>No skills added yet.</Empty>}</Section> : resource === 'courses' ? <><p className="text-sm text-ni-muted">Course bookmarks last until you reload or sign out.</p><CoursesView savedCourses={saved} onToggleSaved={id => setSaved(list => list.includes(id) ? list.filter(x => x !== id) : [...list, id])} /></> : <CareerInsights onBrowseCourses={() => setResource('courses')} />}
      </>; break;
    case 'Profile': case 'Business Profile': content = <ProfileForm role={role} account={account} onSave={onAccount} pending={busy} />; break;
    case 'Settings': content = <Section title="Account preferences"><label className="flex min-h-11 items-center gap-3 text-sm font-semibold"><input type="checkbox" checked={alerts} disabled={busy} onChange={event => void onAlerts(event.target.checked)} className="size-5 accent-ni-brand" /> Show unread notification count</label></Section>; break;
    case 'Post a Project': content = <PostForm key={editing?.id ?? 'new'} company={account.name} existing={editing} pending={busy} onSave={onPost} onCancel={() => choose('My Projects')} />; break;
    case 'My Projects': content = <><Section title="Your project briefs" action={<Button onClick={() => choose('Post a Project')}><Plus className="size-4" aria-hidden="true" /> New project</Button>}>{owned.map(p => <article key={p.id} className="border-b border-ni-brand/12 py-4 last:border-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{p.title}</h3><Tag>{p.status === 'open' ? Date.parse(p.deadline ?? '') <= Date.now() ? 'Expired' : p.available === false ? 'Positions filled' : 'Open' : p.status}</Tag></div><p className="mt-1 text-sm text-ni-muted">{p.description}</p><p className="mt-2 text-sm font-semibold text-ni-brand">{p.duration} · {p.budget} · {p.location}</p>{p.status === 'open' && <div className="mt-3 flex flex-wrap gap-2"><Button variant="secondary" disabled={busy} onClick={() => { choose('Post a Project'); setEditing(p); }}>Edit brief</Button><Button variant="secondary" disabled={busy} onClick={() => void onCloseProject(p.id)}>Close applications</Button></div>}</article>)}{!owned.length && <Empty>You haven’t published any projects yet.</Empty>}</Section><Section title="Contracts & deliverables">{contractList(contracts)}</Section></>; break;
    case 'Applications': content = <Section title="Review applicants"><ApplicationList items={reviewItems} projects={projects} review={onReview} busy={busy} /></Section>; break;
    case 'Student Talent': content = <Section title="Student applicants"><TalentList items={reviewItems} projects={projects} onView={id => void openProfile(id)} /></Section>; break;
    case 'Messages': content = <Section title="Project messages"><ContractMessages key={thread ?? 'all'} contracts={contracts} userId={userId} initialContract={thread} /></Section>; break;
    case 'Payments': content = <Section title="Stipend records">{payments.map(p => <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-ni-brand/12 py-3"><div><p className="font-semibold">{projects.find(project => project.id === contracts.find(c => c.id === p.contract_id)?.project_id)?.title ?? 'Project payment'}</p><p className="text-sm text-ni-muted">{money(p.amount_paise)}</p></div><Tag>{p.status.replace(/_/g, ' ')}</Tag></div>)}{!payments.length && <Empty>No payment records yet.</Empty>}<p className="mt-3 text-sm text-ni-muted">Online checkout and payouts are not enabled. Approving work does not confirm a payment.</p></Section>; break;
  }

  return <div className="min-h-screen bg-ni-cream text-ni-ink">
    <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="border-b border-ni-brand/15 bg-white lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between gap-3 p-4 lg:p-5"><button type="button" onClick={() => choose('Overview')} className="inline-flex min-h-11 items-center"><Logo /></button><button type="button" className="grid size-11 place-items-center rounded-xl border border-ni-brand/20 lg:hidden" aria-expanded={mobile} aria-controls="ni-sidebar" aria-label="Toggle workspace navigation" onClick={() => setMobile(!mobile)}>{mobile ? <ChevronDown aria-hidden="true" /> : <Menu aria-hidden="true" />}</button></div>
        <div id="ni-sidebar" className={`${mobile ? 'block' : 'hidden'} px-3 pb-4 lg:block`}>
          <p className="px-3 pt-2 pb-2 text-xs font-bold tracking-[.11em] text-ni-brand uppercase">{student ? 'Student workspace' : 'Business workspace'}</p>
          <nav aria-label="Workspace navigation" className="grid gap-0.5">{(student ? studentNav : businessNav).map(([label, Icon]) => <button key={label} type="button" aria-current={view === label ? 'page' : undefined} onClick={() => choose(label)} className={`flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-left text-sm font-semibold ${view === label ? 'bg-ni-lavender text-ni-dark' : 'text-ni-muted hover:bg-ni-cream'}`}><Icon aria-hidden="true" className="size-4.5 shrink-0" />{label}</button>)}</nav>
          <button onClick={logout} disabled={busy} className="mt-5 flex min-h-11 w-full items-center gap-2.5 rounded-xl border-t border-ni-brand/10 px-3 text-sm font-semibold text-ni-dark hover:bg-ni-cream"><LogOut aria-hidden="true" className="size-4" /> Sign out</button>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-5 sm:px-7 lg:px-8 lg:py-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="mb-1 text-sm font-semibold text-ni-brand">NIYOJIO / {student ? 'Student' : 'Business'}</p><h1 className={`${heading} text-3xl sm:text-4xl`}>{title}</h1></div><div className="flex items-center gap-2">{alerts && unread > 0 && <Tag peach>{unread} unread</Tag>}<button type="button" aria-label="Notifications" className="grid size-11 place-items-center rounded-xl border border-ni-brand/20 bg-white text-ni-dark" onClick={() => setShowAlerts(true)}><Bell className="size-4.5" aria-hidden="true" /></button></div></div>
        <div className="grid gap-5">{content}</div>
      </main>
    </div>
    {showAlerts && <Dialog title="Recent notifications" onClose={() => setShowAlerts(false)}>{notifications.length ? <ul className="max-h-72 divide-y divide-ni-brand/12 overflow-y-auto">{notifications.map(item => <li key={item.id} className={`py-2 text-sm ${item.read_at ? 'text-ni-muted' : 'font-semibold'}`}>{!item.read_at && <span className="sr-only">Unread: </span>}{item.title}</li>)}</ul> : <Empty>No notifications yet.</Empty>}{unread > 0 && <Button className="mt-3" variant="secondary" disabled={busy} onClick={onReadNotifications}>Mark all as read</Button>}</Dialog>}
    {certificate && certificates.some(item => item.id === certificate.id && !item.revoked_at) && <Dialog title="Completion certificate" onClose={() => setCertificate(null)}><div className="rounded-2xl border border-ni-brand/20 bg-ni-cream p-5 text-center"><Award aria-hidden="true" className="mx-auto mb-3 size-9 text-ni-brand" /><p className="font-display text-xl font-bold">{contracts.find(c => c.id === certificate.contract_id)?.student_name ?? account.name}</p><p className="mt-2 text-sm">For completing {projects.find(p => p.id === contracts.find(c => c.id === certificate.contract_id)?.project_id)?.title ?? 'this project'}.</p><p className="mt-4 break-all text-sm text-ni-muted">Credential ID: {certificate.verification_id}</p></div></Dialog>}
    {profile && <Dialog title="Applicant profile" onClose={() => setProfile(null)}>{profile.details ? <div className="grid gap-2"><p className="font-display text-xl font-semibold">{profile.details.name}</p><p className="text-sm text-ni-muted">{profile.details.education}</p><p className="whitespace-pre-wrap break-words text-sm">{profile.details.summary}</p><div className="flex flex-wrap gap-2">{profile.details.skills.map((skill, index) => <Tag key={`${index}-${skill}`}>{skill}</Tag>)}</div></div> : <p role={profile.error ? 'alert' : 'status'} className="text-sm text-ni-muted">{profile.error ?? 'Loading profile…'}</p>}</Dialog>}
    {selectedArchive && <Dialog title={selectedArchive.title} onClose={() => setSelectedArchive(null)}><p className="mb-2 text-sm text-ni-muted">{selectedArchive.company} · {selectedArchive.location}</p><p className="text-sm font-semibold">{selectedArchive.pay} · {selectedArchive.duration}</p><p className="mt-3 text-sm text-ni-muted">June 2025 archive. Applications are not available for this listing.</p></Dialog>}
  </div>;
}
