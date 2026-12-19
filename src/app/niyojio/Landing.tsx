import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Building2, Check, ChevronDown, Code2, Compass, GraduationCap, Layers3, Menu, MousePointer2, Send, Sparkles, Target, Trophy, Users, X } from 'lucide-react';
import { Button, Logo, Mark, ProjectCard, Tag, Tile, buttonStyle, heading, panel, shell, type Project } from './ui';

const links = [['Home', '#home'], ['Explore Opportunities', '#opportunities'], ['For Businesses', '#business'], ['How It Works', '#how-it-works'], ['About', '#about']] as const;
const process = {
  student: [{ icon: GraduationCap, title: 'Create your profile', copy: 'Show businesses what you know, what you’re learning, and the kind of work you want to do.' }, { icon: Compass, title: 'Discover and apply', copy: 'Find a project that fits your skills and schedule. Share why you’re the right person for it.' }, { icon: Trophy, title: 'Build and showcase', copy: 'Deliver real work, earn a stipend on paid projects, and add the experience to your portfolio.' }],
  business: [{ icon: BriefcaseBusiness, title: 'Post a project', copy: 'Define the outcome, timeline, and budget so students know what they’re applying for.' }, { icon: Users, title: 'Select student talent', copy: 'Review applicants’ skills and work samples, then choose the right fit for your project.' }, { icon: BadgeCheck, title: 'Review and complete', copy: 'Give feedback on deliverables and close out the project once the work is done.' }],
};

function CollaborationArt() {
  return <div className="relative isolate overflow-hidden rounded-[30px] border border-ni-brand/10 bg-ni-peach">
    <svg aria-hidden="true" viewBox="0 0 580 482" className="block h-auto w-full" fill="none">
      <defs><pattern id="ni-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#63366F" opacity=".22" /></pattern></defs>
      <rect width="580" height="482" rx="30" fill="#FBE6D5" />
      <path d="M353 482c-18-102 26-200 86-278 47-60 94-75 141-87v365Z" fill="#EADCF0" />
      <path d="M0 272c65-13 138-2 201 45 63 48 94 97 104 165H0Z" fill="#FFF8ED" opacity=".7" />
      <circle cx="289" cy="253" r="185" stroke="#713D78" strokeOpacity=".24" strokeDasharray="4 7" />
      <circle cx="289" cy="253" r="150" stroke="#713D78" strokeOpacity=".2" />
      <path d="M22 103h122v122H22zM444 327h108v108H444z" fill="url(#ni-dots)" />
      <path d="M65 357Q95 300 152 279M406 220Q506 194 529 234" stroke="#713D78" strokeDasharray="5 7" strokeWidth="1.5" />
      <ellipse cx="287" cy="407" rx="220" ry="19" fill="#44204E" opacity=".14" />

      <g transform="translate(143 104) rotate(-7 150 116)">
        <rect x="9" y="13" width="302" height="232" rx="19" fill="#63366F" opacity=".26"/>
        <rect x="0" y="0" width="302" height="232" rx="19" fill="#FFF8ED" stroke="#44204E" strokeWidth="2" />
        <path d="M0 34h302" stroke="#44204E" strokeWidth="2" />
        <circle cx="17" cy="17" r="3" fill="#713D78" /><circle cx="28" cy="17" r="3" fill="#713D78" opacity=".6" /><circle cx="39" cy="17" r="3" fill="#713D78" opacity=".4" />
        <rect x="15" y="49" width="64" height="167" rx="10" fill="#EADCF0" />
        <rect x="25" y="64" width="38" height="6" rx="3" fill="#63366F" /><rect x="25" y="87" width="30" height="5" rx="2.5" fill="#713D78" opacity=".52" /><rect x="25" y="104" width="34" height="5" rx="2.5" fill="#713D78" opacity=".52" /><rect x="25" y="121" width="25" height="5" rx="2.5" fill="#713D78" opacity=".52" />
        <rect x="92" y="50" width="192" height="72" rx="12" fill="#63366F" />
        <path d="m111 99 37-22 27 9 37-19 43 9" stroke="#EADCF0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><circle cx="255" cy="76" r="5" fill="#FBE6D5" />
        <rect x="92" y="135" width="91" height="72" rx="10" fill="#FBE6D5" /><rect x="193" y="135" width="91" height="72" rx="10" fill="#EADCF0" />
        <path d="m120 161-9 8 9 8m28-16 9 8-9 8m-8-20-12 24" stroke="#63366F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M217 182v-13m12 13v-22m12 22v-16m12 16v-26" stroke="#63366F" strokeWidth="5" strokeLinecap="round" />
      </g>

      <g transform="translate(68 255)">
        <path d="M38 89 18 130h117l-26-42" fill="#44204E" /><path d="M29 93c4-30 19-59 49-59 22 0 39 14 48 37l9 26" fill="#713D78" stroke="#44204E" strokeWidth="2" />
        <path d="M57 48c7-11 9-18 8-27h30c0 10 2 18 8 27-12 15-32 15-46 0Z" fill="#FBE6D5" stroke="#44204E" strokeWidth="2" />
        <path d="M57 16C55 0 70-11 86-8c15 3 21 14 14 32l-5 9c-11 10-25 6-31-4Z" fill="#FBE6D5" stroke="#44204E" strokeWidth="2" />
        <path d="M54 21C43-7 64-24 85-18c19 1 26 14 23 28-6-1-13-5-18-12-4 10-14 15-23 14l-2 12-8 2Z" fill="#28172F" />
        <path d="M90 19h1m0 9c-3 2-6 2-9 0" stroke="#44204E" strokeWidth="2" strokeLinecap="round" />
        <path d="m52 76 20 25 32 4m10-33 20 14 24-9" stroke="#44204E" strokeWidth="2" strokeLinecap="round" />
        <path d="m72 101 28 6 12-4m34-22 13-8 12 2" stroke="#FBE6D5" strokeWidth="8" strokeLinecap="round" />
        <path d="M98 111h81l14-51h-76a7 7 0 0 0-7 5Z" fill="#EADCF0" stroke="#44204E" strokeWidth="2" strokeLinejoin="round" /><path d="M84 112h108" stroke="#44204E" strokeWidth="4" strokeLinecap="round" /><path d="m143 80 8 6-8 6" stroke="#63366F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g transform="translate(392 240)">
        <path d="M25 119 7 147h118l-13-38" fill="#44204E" />
        <path d="M13 115c5-46 26-73 62-75 32 3 46 34 47 75" fill="#EADCF0" stroke="#44204E" strokeWidth="2" />
        <path d="m55 35-4 14c7 10 27 13 37 0l-5-18" fill="#FBE6D5" stroke="#44204E" strokeWidth="2" />
        <path d="M45 13C47-4 65-12 81-4c13 6 15 22 9 35-4 12-14 17-26 15-12-2-16-9-19-17-8 0-9-15 0-16Z" fill="#FBE6D5" stroke="#44204E" strokeWidth="2" />
        <path d="M41 19C30 9 35-10 53-15c14-5 35-7 41 8 7 15 0 28-2 31l-7-13c-15 2-21-2-25-7-5 6-8 11-13 18Z" fill="#28172F" />
        <path d="M58 24h9m7 0h9m-16 0h7m-4 12c3 2 6 1 8-1" stroke="#44204E" strokeWidth="2" strokeLinecap="round" />
        <path d="m39 81-14 20 23 13m50-36 1 26-15 9" stroke="#44204E" strokeWidth="2" strokeLinecap="round" />
        <path d="M50 112h37" stroke="#FBE6D5" strokeWidth="8" strokeLinecap="round" />
        <path d="M28 116h81" stroke="#44204E" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M73 388h434" stroke="#44204E" strokeWidth="3" strokeLinecap="round" />
      <path d="m111 217 4 8 9 2-7 6 1 9-7-4-8 4 2-9-7-6 9-2ZM492 140l4 9 9 3-9 3-4 9-3-9-9-3 9-3Z" fill="#713D78" />
    </svg>
    <div className="absolute top-[8%] left-[5%] flex items-center gap-2 rounded-[12px] border border-ni-brand/15 bg-white px-2.5 py-2 text-xs font-semibold text-ni-dark shadow-ni-card sm:px-3.5"><span className="grid size-6 place-items-center rounded-lg bg-ni-lavender"><Code2 aria-hidden="true" className="size-3.5" /></span> Real projects</div>
    <div className="absolute right-[5%] bottom-[9%] flex items-center gap-2 rounded-[12px] border border-ni-brand/15 bg-white px-2.5 py-2 text-xs font-semibold text-ni-dark shadow-ni-card sm:px-3.5"><span className="grid size-6 place-items-center rounded-lg bg-ni-peach"><BadgeCheck aria-hidden="true" className="size-3.5" /></span> Portfolio-ready work</div>
  </div>;
}

function SectionTitle({ label, title, text }: { label: string; title: string; text?: string }) {
  return <div className="mb-8"><p className="mb-2 text-sm font-bold tracking-[.13em] text-ni-brand uppercase">{label}</p><h2 className={`${heading} text-3xl sm:text-[42px]`}>{title}</h2>{text && <p className="mt-3 max-w-xl text-base leading-relaxed text-ni-muted">{text}</p>}</div>;
}

export function Landing({ onStart, onLogin, onApply, onBrand, projects, listingStatus }: { onStart: (role?: 'student' | 'business') => void; onLogin: () => void; onApply: (project: Project) => void; onBrand: () => void; projects: Project[]; listingStatus: 'loading' | 'ready' | 'error' }) {
  const [menu, setMenu] = useState(false);
  const [audience, setAudience] = useState<'student' | 'business'>('student');
  const [skill, setSkill] = useState('');
  const skills = ['React', 'Python', 'Figma', 'Data Analysis', 'Content Strategy', 'Power BI', 'JavaScript', 'Research'];
  const shown = skill ? projects.filter(project => project.skills.includes(skill)) : projects;
  return <div id="home" className="min-h-screen bg-white text-ni-ink">
    <header className="relative z-20 border-b border-ni-brand/10 bg-ni-cream">
      <div className={`${shell} flex min-h-20 items-center justify-between gap-4`}>
        <a href="#home" className="inline-flex min-h-11 items-center" aria-label="NIYOJIO home"><Logo /></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">{links.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-medium text-ni-dark hover:underline">{label}</a>)}</nav>
        <div className="hidden items-center gap-2 lg:flex"><Button variant="quiet" onClick={onLogin}>Login</Button><Button onClick={() => onStart()}>Get Started <ArrowUpRight aria-hidden="true" className="size-4" /></Button></div>
        <button type="button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-controls="ni-mobile-nav" aria-expanded={menu} onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-xl border border-ni-brand/25 lg:hidden">{menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      </div>
      {menu && <nav id="ni-mobile-nav" aria-label="Mobile navigation" className={`${shell} grid gap-1 border-t border-ni-brand/15 py-4 lg:hidden`}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium hover:bg-ni-lavender">{label}</a>)}<div className="mt-2 flex flex-wrap gap-2"><Button variant="secondary" onClick={onLogin}>Login</Button><Button onClick={() => onStart()}>Get Started</Button></div></nav>}
    </header>
    <main>
      <section className="bg-ni-cream">
        <div className={`${shell} grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[1.02fr_1fr] lg:gap-12 xl:gap-16 xl:py-[72px]`}>
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-ni-brand/20 bg-white/65 px-3.5 py-1.5 text-xs font-bold tracking-[.09em] text-ni-dark uppercase"><Sparkles aria-hidden="true" className="size-3.5" /> The micro-internship platform</span>
            <h1 className={`${heading} max-w-[640px] text-[clamp(2.55rem,4.55vw,4.25rem)]`}>Your skills deserve <span className="text-ni-brand">real-world experience.</span></h1>
            <p className="mt-5 font-display text-base font-semibold text-ni-ink sm:text-xl">Learn by doing. Grow by building.</p>
            <p className="mt-3 max-w-[470px] text-base leading-[1.75] text-ni-muted">Discover short-term projects from real businesses, apply your skills, gain practical experience and build a portfolio that proves what you can do.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className={`${buttonStyle()} min-h-12`} href="#opportunities">Explore Opportunities <ArrowRight aria-hidden="true" className="size-4" /></a>
              <button className={`${buttonStyle('secondary')} min-h-12`} onClick={() => onStart('business')}>Hire Student Talent</button>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ni-dark">{['Short-term projects', 'Built for students'].map(item => <span key={item} className="flex items-center gap-1.5"><BadgeCheck aria-hidden="true" className="size-4 text-ni-brand" />{item}</span>)}</div>
          </div>
          <CollaborationArt />
        </div>
      </section>

      <section id="about" className="scroll-mt-4 border-y border-ni-brand/10 bg-white py-8"><div className={`${shell} grid items-center gap-6 lg:grid-cols-[.85fr_1.4fr]`}>
        <div><p className="mb-1 text-xs font-bold tracking-[.12em] text-ni-brand uppercase">Made for both sides of the brief</p><p className="font-display text-lg font-semibold">Real projects. Real skills. Real opportunities.</p></div>
        <div className="flex flex-wrap gap-x-7 gap-y-3 lg:justify-end">{[{ Icon: GraduationCap, label: 'College students' }, { Icon: Sparkles, label: 'Early-stage startups' }, { Icon: Building2, label: 'Small businesses' }].map(({ Icon, label }) => <span key={label} className="flex items-center gap-2 text-sm font-semibold text-ni-dark"><Icon aria-hidden="true" className="size-5 text-ni-brand" />{label}</span>)}</div>
      </div></section>

      <section id="how-it-works" className={`${shell} scroll-mt-4 py-14 sm:py-20`}>
        <div className="flex flex-wrap items-end justify-between gap-x-5"><SectionTitle label="From brief to portfolio" title="How NIYOJIO works" text="A clear path from finding the right match to finishing the work." /><div className="mb-8 flex w-fit gap-1 rounded-2xl bg-ni-lavender/55 p-1" aria-label="How it works for"><Button variant={audience === 'student' ? 'primary' : 'quiet'} aria-pressed={audience === 'student'} onClick={() => setAudience('student')}>Students</Button><Button variant={audience === 'business' ? 'primary' : 'quiet'} aria-pressed={audience === 'business'} onClick={() => setAudience('business')}>Businesses</Button></div></div>
        <ol className="grid gap-4 md:grid-cols-3">{process[audience].map(({ icon, title, copy }, i) => <li key={title} className={`${panel} p-6`}><div className="mb-5 flex items-center justify-between"><Tile icon={icon} peach={i === 1} /><span className="font-display text-xl font-semibold text-ni-brand">0{i + 1}</span></div><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ni-muted">{copy}</p></li>)}</ol>
      </section>

      <section id="opportunities" className="scroll-mt-4 border-y border-ni-brand/10 bg-ni-cream py-14 sm:py-20"><div className={shell}>
        <div className="flex flex-wrap items-start justify-between gap-x-5"><SectionTitle label="Opportunity board" title="Featured micro-internships" text="Recently published briefs from businesses on NIYOJIO." /></div>
        {skill && <p className="mb-4 flex flex-wrap items-center gap-2 text-sm text-ni-dark">Showing {skill} projects <Button variant="secondary" onClick={() => setSkill('')}>Clear filter</Button></p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map(project => <ProjectCard key={project.id} project={project} onApply={onApply} />)}</div>
        {!shown.length && <p role="status" className={`${panel} p-5 text-sm text-ni-muted`}>{listingStatus === 'loading' ? 'Loading open projects…' : listingStatus === 'error' ? 'Projects aren’t available right now. Please try again later.' : 'There are no open projects matching this view.'}</p>}
      </div></section>

      <section className={`${shell} py-14 sm:py-20`}><SectionTitle label="Find your fit" title="Popular skills" text="Start with a skill you know, or pick one you’d like to put into practice." /><div className="flex flex-wrap gap-2.5">{skills.map(item => <a key={item} href="#opportunities" onClick={() => setSkill(item)} className={`${buttonStyle('secondary')} rounded-full`}><MousePointer2 aria-hidden="true" className="size-4" />{item}</a>)}</div></section>

      <section className="border-y border-ni-brand/10 bg-ni-lavender/35 py-14 sm:py-20"><div className={shell}><SectionTitle label="Built around real work" title="Why choose NIYOJIO?" /><div className="grid gap-4 md:grid-cols-3">{[
        { icon: Target, title: 'Clear briefs, tangible outcomes', copy: 'Know what you’re building, how long it takes, and what the work pays before applying.' },
        { icon: Layers3, title: 'Experience that fits your schedule', copy: 'Choose focused, short-term projects that work alongside classes and other commitments.' },
        { icon: BadgeCheck, title: 'Proof of what you can do', copy: 'Turn a completed brief into a portfolio piece you can explain with confidence.' },
      ].map(({ icon, title, copy }) => <article key={title} className={`${panel} p-6`}><Tile icon={icon} /><h3 className="mt-4 font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ni-muted">{copy}</p></article>)}</div></div></section>

      <section className={`${shell} py-14 sm:py-20`}><SectionTitle label="Illustrative student stories" title="What a first project can look like" text="These fictional examples show how students might use NIYOJIO." /><div className="grid gap-4 md:grid-cols-2">{[
        { initials: 'AM', name: 'Aditi M.', role: 'Design student', quote: 'My first brief gave me something concrete to talk about in interviews. I could explain the decisions I made, not just show the final screens.' },
        { initials: 'RK', name: 'Rohan K.', role: 'Computer science student', quote: 'Working with a business meant learning to ask better questions. The dashboard ended up being a portfolio piece I was proud to share.' },
      ].map(({ initials, name, role, quote }) => <figure key={name} className={`${panel} p-6`}><blockquote className="text-base leading-relaxed">“{quote}”</blockquote><figcaption className="mt-5 flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-ni-peach text-sm font-bold text-ni-dark">{initials}</span><div><p className="text-sm font-bold">{name}</p><p className="text-sm text-ni-muted">{role}</p></div></figcaption></figure>)}</div></section>

      <section id="business" className={`${shell} scroll-mt-4 pb-14 sm:pb-20`}><div className="flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[26px] bg-ni-dark p-7 text-white sm:p-12"><div><p className="mb-2 text-sm font-bold tracking-[.12em] text-ni-peach uppercase">For startups and SMEs</p><h2 className="max-w-[610px] font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">Have a project? Find someone ready to build it.</h2><p className="mt-3 max-w-md leading-relaxed text-ni-lavender">Start with a task you can scope clearly. Meet students who are ready to put their skills to work.</p></div><Button variant="secondary" onClick={() => onStart('business')}>Post a Project <ArrowUpRight aria-hidden="true" className="size-4" /></Button></div></section>

      <section id="faq" className={`${shell} scroll-mt-4 pb-16 sm:pb-24`}><SectionTitle label="Frequently asked questions" title="Good to know" /><div className="grid gap-3">{[
        ['What is a micro-internship?', 'It’s a short, project-based assignment with a defined deliverable. It’s designed to fit around a student’s schedule.'],
        ['Do I need previous internship experience?', 'Not necessarily. Check the skills in the brief and use coursework, personal projects, or other work samples to show what you can do.'],
        ['How do stipends work?', 'A project lists its budget up front. Online checkout and payouts are not enabled yet.'],
        ['Can businesses post a project?', 'Yes. Create a verified email account, publish your brief, and review student applications in your business workspace.'],
      ].map(([question, answer]) => <details key={question} className={`${panel} group px-5`}><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">{question}<ChevronDown aria-hidden="true" className="size-5 shrink-0 text-ni-brand group-open:rotate-180" /></summary><p className="max-w-2xl pb-5 text-sm leading-relaxed text-ni-muted">{answer}</p></details>)}</div></section>
    </main>
    <footer className="bg-ni-ink py-10 text-white"><div className={`${shell} flex flex-wrap justify-between gap-7`}><div><Logo inverse tagline /><p className="mt-4 text-sm text-ni-lavender">A place to start doing real work.</p></div><nav aria-label="Footer navigation" className="flex flex-wrap items-start gap-x-5 gap-y-1 self-center">{[['Explore', '#opportunities'], ['Businesses', '#business'], ['FAQ', '#faq']].map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm text-ni-lavender hover:underline">{label}</a>)}<button onClick={onBrand} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ni-lavender hover:underline"><Send aria-hidden="true" className="size-4" /> Brand & design kit</button></nav><div className="basis-full border-t border-ni-lavender/20 pt-5 text-sm text-ni-lavender">© {new Date().getFullYear()} NIYOJIO</div></div></footer>
  </div>;
}

export function BrandKit({ onBack }: { onBack: () => void }) {
  return <main className={`${shell} py-9 text-ni-ink`}>
    <Button variant="secondary" onClick={onBack}>Back to NIYOJIO</Button>
    <div className="mt-8"><SectionTitle label="01 — Brand Identity" title="NIYOJIO brand kit" text="The geometric N links two points: student talent and business opportunity." /></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[{ label: 'Primary horizontal', inverse: false, stacked: false }, { label: 'Stacked', inverse: false, stacked: true }, { label: 'Dark background', inverse: true, stacked: false }].map(({ label, inverse, stacked }) => <div key={label} className={`${panel} ${inverse ? 'bg-ni-ink text-white' : ''} grid min-h-38 place-items-center gap-2 p-5`}><Logo inverse={inverse} stacked={stacked} tagline /><span className="text-sm">{label}</span></div>)}
      <div className={`${panel} grid min-h-38 place-items-center gap-2 p-5`}><Mark className="size-16" /><span className="text-sm">App icon & favicon</span></div>
    </div>
    <div className="mt-12"><SectionTitle label="02 — Design System" title="Tokens & components" /></div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{[['Deep Plum', '#28172F'], ['Brand Purple', '#63366F'], ['Light Purple', '#713D78'], ['Dark Purple', '#44204E'], ['Cream', '#FFF8ED'], ['Peach', '#FBE6D5'], ['Lavender', '#EADCF0'], ['White', '#FFFFFF'], ['Secondary Text', '#766B79']].map(([name, hex]) => <div key={hex} className={`${panel} overflow-hidden`}><div aria-hidden="true" className="h-14 border-b border-ni-brand/10" style={{ backgroundColor: hex }} /><div className="p-3 text-sm"><b>{name}</b><p className="text-ni-muted">{hex}</p></div></div>)}</div>
    <div className={`${panel} mt-6 flex flex-wrap items-center gap-4 p-5`}><span className="font-display font-bold">Poppins · Headings</span><span>Inter · Body text</span><Button onClick={onBack}>Primary action</Button><Button variant="secondary" onClick={onBack}>Secondary action</Button><Tag>Skill tag</Tag><Tag peach>Pending review</Tag></div>
    <p className="mt-8 text-sm text-ni-muted">03 — Landing Website · 04 — Student Dashboard · 05 — Business Dashboard</p>
  </main>;
}
