import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ArrowUpRight, Braces, ChartNoAxesColumnIncreasing, LayoutTemplate, Megaphone, Sparkles, PanelsTopLeft, Clock3, MapPin, X, type LucideIcon } from 'lucide-react';

export const shell = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8';
export const panel = 'rounded-[22px] border border-ni-brand/15 bg-white shadow-ni-card';
export const input = 'min-h-11 w-full rounded-xl border border-ni-brand/30 bg-white px-3 py-2 text-sm text-ni-ink';
export const heading = 'font-display font-bold leading-[1.14] tracking-[-.045em] text-ni-ink';

export function Mark({ className = 'size-10', inverse = false }: { className?: string; inverse?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 64 64" className={className}><rect width="64" height="64" rx="17" fill={inverse ? '#FFF8ED' : '#63366F'} /><path d="M17 44V20l30 24V20" fill="none" stroke={inverse ? '#63366F' : '#FFF8ED'} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="17" cy="44" r="4" fill={inverse ? '#44204E' : '#FBE6D5'} /><circle cx="47" cy="20" r="4" fill={inverse ? '#44204E' : '#EADCF0'} /></svg>;
}

export function Logo({ inverse = false, stacked = false, tagline = false }: { inverse?: boolean; stacked?: boolean; tagline?: boolean }) {
  return <span className={`inline-flex items-center gap-2.5 ${stacked ? 'flex-col text-center' : ''} ${inverse ? 'text-white' : 'text-ni-ink'}`}><Mark inverse={inverse} /><span><span className="block font-display text-[23px] font-bold leading-none tracking-[-.045em]">NIYOJIO<span aria-hidden="true" className={inverse ? 'text-ni-peach' : 'text-ni-light'}>.</span></span>{tagline && <span className={`mt-1.5 block text-sm ${inverse ? 'text-ni-lavender' : 'text-ni-muted'}`}>Learn. Build. Earn.</span>}</span></span>;
}

export const buttonStyle = (variant: 'primary' | 'secondary' | 'quiet' = 'primary') =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${variant === 'primary' ? 'bg-ni-dark bg-ni-cta text-white shadow-ni-card hover:bg-none hover:bg-ni-dark' : variant === 'secondary' ? 'border border-ni-brand/30 bg-white text-ni-dark hover:bg-ni-lavender' : 'text-ni-dark hover:bg-ni-lavender'}`;

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'quiet' }) {
  return <button type={type} className={`${buttonStyle(variant)} ${className} disabled:cursor-not-allowed disabled:bg-none disabled:bg-ni-lavender disabled:text-ni-dark`} {...props} />;
}

export function Tag({ children, peach = false }: { children: ReactNode; peach?: boolean }) {
  return <span className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold text-ni-dark ${peach ? 'bg-ni-peach' : 'bg-ni-lavender/65'}`}>{children}</span>;
}

export type Project = { id: string; title: string; company: string; skills: string[]; duration: string; budget: string; location: string; description: string; kind: number; owned?: boolean; completed?: boolean; status?: string; category?: string; stipendPaise?: number; durationWeeks?: number; deadline?: string; positions?: number; experience?: string; available?: boolean };
export const projects: Project[] = [
  { id: 'web', title: 'Frontend Website Development', company: 'Studio North', skills: ['React', 'Tailwind CSS', 'JavaScript'], duration: '3 weeks', budget: '₹8,000', location: 'Remote', description: 'Build a responsive marketing site from supplied wireframes and hand off clean components.', kind: 0 },
  { id: 'python', title: 'Python Data Analysis', company: 'Grain & Growth', skills: ['Python', 'Pandas', 'Data Analysis'], duration: '2 weeks', budget: '₹6,500', location: 'Remote', description: 'Clean a sample sales dataset and present the patterns in a short notebook.', kind: 1 },
  { id: 'ux', title: 'UI/UX Design', company: 'Forma Labs', skills: ['Figma', 'Prototyping', 'UX Research'], duration: '3 weeks', budget: '₹7,500', location: 'Remote', description: 'Prototype an onboarding flow and document the reasoning behind your design decisions.', kind: 2 },
  { id: 'social', title: 'Social Media Marketing', company: 'Morrow Coffee', skills: ['Content Strategy', 'Canva', 'Analytics'], duration: '2 weeks', budget: '₹5,000', location: 'On-site · Pune', description: 'Create a two-week campaign and a simple template to track engagement.', kind: 3 },
  { id: 'ai', title: 'AI Research Assistant', company: 'Lattice Works', skills: ['Python', 'Research', 'Documentation'], duration: '4 weeks', budget: '₹9,000', location: 'Remote', description: 'Compare existing tools against a set of research tasks and summarize what you find.', kind: 4 },
  { id: 'dashboard', title: 'Business Data Dashboard', company: 'Ledger Tree', skills: ['Excel', 'Power BI', 'Data Analysis'], duration: '3 weeks', budget: '₹8,500', location: 'On-site · Bengaluru', description: 'Turn sample business reports into an interactive dashboard with clear, useful KPIs.', kind: 5 },
];
const projectIcons = [Braces, ChartNoAxesColumnIncreasing, LayoutTemplate, Megaphone, Sparkles, PanelsTopLeft];
export function Tile({ icon: Icon, peach = false }: { icon: LucideIcon; peach?: boolean }) {
  return <span className={`grid size-11 shrink-0 place-items-center rounded-[13px] text-ni-dark ${peach ? 'bg-ni-peach' : 'bg-ni-lavender/70'}`}><Icon aria-hidden="true" className="size-5" /></span>;
}

export function ProjectCard({ project, onApply, applied = false }: { project: Project; onApply: (project: Project) => void; applied?: boolean }) {
  return <article className={`${panel} flex min-w-0 flex-col p-5 sm:p-6`}>
    <div className="mb-4 flex items-start justify-between gap-2"><Tile icon={projectIcons[project.kind] ?? Braces} peach={project.kind % 2 === 1} /><Tag><MapPin aria-hidden="true" className="mr-1 size-3" />{project.location}</Tag></div>
    <h3 className="font-display text-lg leading-tight font-semibold">{project.title}</h3>
    <p className="mt-1 text-sm text-ni-muted">{project.company}</p>
    <div className="mt-4 mb-5 flex flex-wrap gap-1.5">{project.skills.map(skill => <Tag key={skill}>{skill}</Tag>)}</div>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-ni-brand/15 pt-4">
      <div><p className="font-display text-base font-bold">{project.budget}</p><p className="mt-0.5 flex items-center gap-1.5 text-sm text-ni-muted"><Clock3 aria-hidden="true" className="size-3.5" />{project.duration}</p></div>
      <Button variant="secondary" onClick={() => onApply(project)} disabled={applied || (project.status !== undefined && (project.status !== 'open' || project.available === false || Date.parse(project.deadline ?? '') <= Date.now()))}>{applied ? 'Applied' : project.status !== undefined && (project.status !== 'open' || project.available === false || Date.parse(project.deadline ?? '') <= Date.now()) ? 'Applications closed' : 'Apply'}</Button>
    </div>
  </article>;
}

export function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (ref.current && !ref.current.open) ref.current.showModal(); }, []);
  return <dialog ref={ref} onClose={onClose} aria-label={title} className="m-auto max-h-[85dvh] w-11/12 max-w-xl overflow-y-auto rounded-[24px] border border-ni-lavender bg-white p-5 text-ni-ink shadow-ni-card backdrop:bg-ni-ink/55 sm:p-7">
    <div className="mb-4 flex items-center justify-between gap-3"><h2 className={`${heading} text-2xl`}>{title}</h2><button type="button" aria-label="Close dialog" onClick={() => ref.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-ni-lavender"><X aria-hidden="true" className="size-5" /></button></div>{children}
  </dialog>;
}
