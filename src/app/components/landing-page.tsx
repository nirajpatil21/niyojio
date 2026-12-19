import { useRef, type PointerEvent } from 'react';
import { Award, ArrowRight, ArrowUpRight, CheckCircle2, Building2, GraduationCap, Target, MapPin, Zap, Wallet, XCircle, Clock, Briefcase, Code2, Megaphone, Palette, Mail, Phone, Sparkles } from 'lucide-react';
import type { Internship } from './browse-view';
import { SkillNestBrand } from './skillnest-brand';
import { archiveLabel } from '../internship-dataset';

interface LandingPageProps {
  onGetStarted: () => void;
  onExplore: (role: 'student' | 'sme') => void;
  internships: Internship[];
}

const glass = 'rounded-[26px] border border-white/90 bg-white/55 bg-nest-surface shadow-nest-glass backdrop-blur-md backdrop-saturate-150';
const action = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold motion-safe:transition-[box-shadow,filter]';
const primaryAction = 'border border-[#92649b] bg-nest-plum bg-nest-pill text-white shadow-nest-pill hover:brightness-110';
const clearAction = 'border border-white/90 bg-white/55 bg-nest-surface text-nest-ink shadow-nest-glass backdrop-blur-md hover:brightness-105';
const bounds = 'mx-auto max-w-[1280px] px-5 sm:px-8';
const previewIcons = [Code2, Megaphone, Palette];

function LiquidRibbon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 760 620" fill="none" className="pointer-events-none absolute -right-[29%] -bottom-14 -z-10 w-[165%] max-w-none opacity-80 sm:-right-[12%] sm:w-[104%] lg:-top-[50px] lg:-right-[56px] lg:bottom-auto lg:w-[69%] lg:opacity-100">
      <defs>
        <linearGradient id="liquid-band" x1="183" y1="115" x2="574" y2="579" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffd59d" /><stop offset=".18" stopColor="#fffbeb" /><stop offset=".35" stopColor="#da9a73" /><stop offset=".55" stopColor="#a77da5" /><stop offset=".72" stopColor="#71bea5" /><stop offset=".87" stopColor="#f1ffec" /><stop offset="1" stopColor="#56977f" />
        </linearGradient>
        <linearGradient id="liquid-edge" x1="190" y1="102" x2="688" y2="508" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" /><stop offset=".28" stopColor="#ffe4bb" /><stop offset=".53" stopColor="#f7d9ee" /><stop offset=".77" stopColor="white" /><stop offset="1" stopColor="#c4f3df" />
        </linearGradient>
        <linearGradient id="liquid-reflection" x1="652" y1="171" x2="158" y2="409" gradientUnits="userSpaceOnUse">
          <stop stopColor="#eaffdf" /><stop offset=".22" stopColor="#88c6ab" /><stop offset=".55" stopColor="#f5d5df" /><stop offset=".82" stopColor="#eaa470" /><stop offset="1" stopColor="#fffdf4" />
        </linearGradient>
        <filter id="liquid-depth" x="-25%" y="-28%" width="150%" height="160%">
          <feDropShadow dx="2" dy="18" stdDeviation="20" floodColor="#6c4c62" floodOpacity=".34" />
        </filter>
        <path id="liquid-loop" d="M173 336C126 220 226 92 382 84c126-7 283 66 286 178 3 115-113 215-253 229-115 12-213-55-224-125-10-70 76-106 137-75 55 28 102 159 203 175 105 16 164-62 176-152" />
      </defs>
      <use href="#liquid-loop" stroke="url(#liquid-band)" strokeWidth="99" strokeLinecap="round" filter="url(#liquid-depth)" />
      <use href="#liquid-loop" stroke="url(#liquid-reflection)" strokeWidth="73" strokeLinecap="round" opacity=".62" />
      <use href="#liquid-loop" stroke="url(#liquid-band)" strokeWidth="51" strokeLinecap="round" opacity=".55" />
      <path d="M144 304C117 188 239 69 387 69c146 0 271 78 283 168M203 388c31 64 115 108 222 96 126-15 230-109 246-195M329 313c55 39 82 146 182 166 79 16 154-22 188-88" stroke="url(#liquid-edge)" strokeWidth="3.5" strokeLinecap="round" opacity=".95" />
      <path d="M156 246C178 135 286 93 397 102c94 7 180 38 221 88M261 440c81 53 189 41 279-8" stroke="white" strokeWidth="9" strokeLinecap="round" opacity=".5" />
      <ellipse cx="605" cy="91" rx="21" ry="15" transform="rotate(-26 605 91)" fill="url(#liquid-band)" stroke="#f7fdff" strokeWidth="2" />
      <circle cx="120" cy="453" r="12" fill="url(#liquid-reflection)" stroke="#f7fdff" strokeWidth="2" />
    </svg>
  );
}

function OpportunityPreview({ internships }: { internships: Internship[] }) {
  const layer = useRef<HTMLDivElement>(null);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    layer.current?.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - top) / height) * 10}deg`);
    layer.current?.style.setProperty('--tilt-y', `${((event.clientX - left) / width - 0.5) * 12 - 7}deg`);
  }

  function resetTilt() {
    layer.current?.style.removeProperty('--tilt-x');
    layer.current?.style.removeProperty('--tilt-y');
  }

  return (
    <div onPointerMove={tilt} onPointerLeave={resetTilt} className="relative min-w-0 lg:mr-7 lg:perspective-[1250px]">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-7 bottom-0 hidden h-28 rounded-[100%] bg-[#56374d]/30 blur-3xl lg:block" />
      <div ref={layer} className="relative lg:transform-3d motion-safe:transition-transform motion-safe:duration-300 lg:[transform:rotateX(var(--tilt-x,3deg))_rotateY(var(--tilt-y,-7deg))]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden rounded-[36px] border border-white/90 bg-nest-jade/65 shadow-nest-lens lg:block lg:[transform:translate3d(23px,-19px,-48px)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden rounded-[36px] border border-white/90 bg-nest-apricot/65 shadow-nest-glass lg:block lg:[transform:translate3d(12px,-10px,-22px)]" />
      <div className="relative rounded-[34px] border border-white/95 bg-nest-cream/80 bg-nest-surface p-4 text-nest-ink shadow-nest-lens backdrop-blur-[14px] backdrop-saturate-150 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-nest-muted">
            <span className="grid size-8 place-items-center rounded-full border border-white bg-white/55 text-nest-plum shadow-nest-glass"><Briefcase aria-hidden="true" className="size-4" /></span>
            Opportunity board
          </div>
          <span className="rounded-full border border-white bg-white/55 px-2.5 py-1 text-xs font-bold text-nest-plum">Catalog preview</span>
        </div>
        <h2 className="mb-1 font-display text-2xl font-extrabold tracking-tight">Find your first project</h2>
        <p className="mb-1 text-sm text-nest-muted">{internships.length} listings to explore</p>
        <p className="mb-4 text-sm text-nest-muted">{archiveLabel}</p>
        <ul className="space-y-2.5">
          {internships.slice(0, 3).map((internship, index) => {
            const Icon = previewIcons[index];
            return (
              <li key={internship.id} className="flex min-w-0 flex-wrap items-center gap-3 rounded-[18px] border border-white/90 bg-white/60 p-3 shadow-[inset_0_1px_1px_white,0_3px_9px_#68445615]">
                <span className={`grid size-10 shrink-0 place-items-center rounded-[13px] border border-white shadow-nest-glass ${['bg-nest-lilac text-nest-plum', 'bg-nest-apricot text-nest-copper', 'bg-nest-jade text-nest-patina'][index]}`}><Icon aria-hidden="true" className="size-5" /></span>
                <div className="min-w-0 flex-[1_1_130px]">
                  <p className="text-sm font-bold leading-snug">{internship.title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-nest-muted">{internship.company} · {internship.duration}{internship.archived ? ' · Archived' : ' · Preview post'}</p>
                </div>
                <span className="ml-auto max-w-full rounded-full border border-white bg-nest-jade/85 px-2.5 py-1.5 text-sm font-bold text-nest-patina">{internship.pay}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <GlassPrism />
      <div className="relative mx-auto -mt-1 w-fit rounded-full border border-white bg-nest-jade/90 bg-nest-surface px-4 py-2 text-sm font-bold text-nest-patina shadow-nest-lens backdrop-blur-lg lg:absolute lg:right-[-10px] lg:bottom-[-16px] lg:[transform:translateZ(32px)]">
        <span className="flex items-center gap-2"><CheckCircle2 aria-hidden="true" className="size-4" /> Stipends shown as listed</span>
      </div>
      </div>
    </div>
  );
}

function GlassPrism() {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 150" className="pointer-events-none absolute -top-17 -right-9 hidden w-28 overflow-visible lg:block lg:[transform:translateZ(38px)_rotate(9deg)]">
      <defs>
        <linearGradient id="prism-top" x2="1" y2="1"><stop stopColor="#fffdf3" /><stop offset=".47" stopColor="#ffd4a0" /><stop offset="1" stopColor="#c39bb8" /></linearGradient>
        <linearGradient id="prism-front" x2=".8" y2="1"><stop stopColor="#e1ffe4" /><stop offset=".48" stopColor="#9ed6bd" /><stop offset="1" stopColor="#448871" /></linearGradient>
        <linearGradient id="prism-side" x2=".4" y2="1"><stop stopColor="#f4d8f1" /><stop offset=".5" stopColor="#b080a3" /><stop offset="1" stopColor="#664868" /></linearGradient>
      </defs>
      <g className="drop-shadow-[4px_13px_13px_#55384d50]" stroke="#fff9ef" strokeLinejoin="round" strokeWidth="2">
        <path d="M13 47 67 17 126 46 72 79Z" fill="url(#prism-top)" />
        <path d="M13 47 72 79 72 136 13 103Z" fill="url(#prism-front)" />
        <path d="M72 79 126 46 126 103 72 136Z" fill="url(#prism-side)" />
      </g>
      <path d="M20 45 67 22 116 47M19 54v44l48 29M77 81l43-27" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
      <path d="m40 47 27-14 30 15-27 15Zm13 8v10l17 9 16-9V55m11-7v13" fill="none" stroke="#59395c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LandingPage({ onGetStarted, onExplore, internships }: LandingPageProps) {
  return (
    <div id="top" className="min-h-screen bg-nest-cream bg-nest-liquid text-nest-ink">
      <header className={`${bounds} py-4 sm:py-5`}>
        <div className={`${glass} flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-2 sm:rounded-full sm:px-5`}>
          <a href="#top" className="flex min-h-11 items-center rounded-xl"><SkillNestBrand /></a>
          <nav aria-label="Main navigation" className="order-last flex w-full flex-wrap items-center gap-x-5 border-t border-slate-200 sm:order-0 sm:w-auto sm:border-0 md:gap-x-7">
            {[['Why SkillNest', '#why-skillnest'], ['Internship status', '#internship-status'], ['How it works', '#how-it-works']].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-semibold text-nest-muted hover:text-nest-plum">{label}</a>
            ))}
          </nav>
          <button onClick={onGetStarted} className={`${action} ${primaryAction} px-3 sm:px-5`}>Get started <ArrowUpRight aria-hidden="true" className="size-4" /></button>
        </div>
      </header>
      <main>
      <div className={bounds}>
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden rounded-[32px] border border-white bg-nest-cream bg-nest-hero shadow-nest-lens sm:rounded-[44px]">
          <LiquidRibbon />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#fff8ed_7%,#fff8edda_34%,transparent_63%)] lg:bg-[linear-gradient(90deg,#fff8ed_12%,#fff8ede0_39%,transparent_66%)]" />
          <div className="grid items-center gap-9 px-5 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:px-12 lg:py-[66px] xl:px-[60px]">
            <div className="min-w-0">
              <p className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/90 bg-nest-apricot/65 px-3 py-1.5 text-xs font-bold tracking-[.075em] text-nest-copper uppercase shadow-nest-glass"><Sparkles aria-hidden="true" className="size-4 shrink-0" /> Built for first-year students in India</p>
              <h1 id="hero-title" className="font-display text-[clamp(2.45rem,5.2vw,4.7rem)] leading-[1.04] font-extrabold tracking-[-.06em]">Your first step<br className="hidden sm:block" /> into <span className="text-nest-plum">real work.</span></h1>
              <p className="mt-5 max-w-[420px] text-base leading-relaxed text-nest-muted sm:text-lg">Explore the June 2025 internship archive to compare roles, durations, and stipends across India. Try the SkillNest preview to see how student and business workflows work.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={() => onExplore('student')} className={`${action} ${primaryAction}`}>Explore internships <ArrowRight aria-hidden="true" className="size-4" /></button>
                <button onClick={() => onExplore('sme')} className={`${action} ${clearAction}`}><Building2 aria-hidden="true" className="size-4" /> For businesses</button>
              </div>
            </div>
            <OpportunityPreview internships={internships} />
          </div>
          <div className="grid gap-x-6 gap-y-3 border-t border-white/85 bg-nest-cream/75 px-5 py-4 text-sm font-bold text-nest-muted backdrop-blur-lg backdrop-saturate-150 sm:grid-cols-3 sm:px-10 lg:px-[60px]">
            {[{ Icon: Wallet, label: 'Paid and unpaid listings' }, { Icon: Clock, label: 'Durations from 1 to 12 months' }, { Icon: MapPin, label: 'On-site, hybrid, and remote' }].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2"><Icon aria-hidden="true" className="size-4 shrink-0 text-nest-patina" />{label}</div>
            ))}
          </div>
        </section>
      </div>

      {/* Why Choose Us Section */}
      <section id="why-skillnest" className={`${bounds} scroll-mt-6 py-14 sm:py-[68px]`}>
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-bold tracking-[.16em] text-nest-plum uppercase">The SkillNest approach</p>
          <h2 className="mb-3 font-display text-3xl font-extrabold tracking-[-.045em] sm:text-[42px]">Why Choose Us?</h2>
          <p className="text-base text-nest-muted">A simpler way for students and local businesses to work together.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Target, title: 'Find the right project', copy: 'Explore roles by title, company, or location.', color: 'bg-nest-lilac text-nest-plum' },
            { Icon: Building2, title: 'Work with local SMEs', copy: 'Help Indian businesses solve problems on projects with a clear scope.', color: 'bg-nest-jade text-nest-patina' },
            { Icon: Zap, title: 'Start in your first year', copy: 'Build experience through short projects that fit around your studies.', color: 'bg-nest-apricot text-nest-copper' },
            { Icon: Wallet, title: 'See stipends upfront', copy: 'Compare project pay and duration before deciding where to apply.', color: 'bg-nest-jade text-nest-patina' },
          ].map(({ Icon, title, copy, color }) => (
            <article key={title} className={`${glass} p-5 hover:shadow-nest-hover motion-safe:transition-[translate,box-shadow] motion-safe:hover:-translate-y-1 sm:p-6`}>
              <span className={`mb-4 grid size-11 place-items-center rounded-full border border-white bg-[radial-gradient(circle_at_28%_18%,#ffffffd9,transparent_60%)] shadow-nest-glass ${color}`}><Icon aria-hidden="true" className="size-5" /></span>
              <h3 className="mb-2 font-display text-lg font-extrabold tracking-tight">{title}</h3>
              <p className="text-sm leading-relaxed text-nest-muted">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="internship-status" className={`${bounds} scroll-mt-6`}>
        <div className="rounded-[34px] border border-white bg-nest-jade bg-[linear-gradient(135deg,#eef5e9,#d2ebdf_70%,#f5eddc)] p-5 shadow-nest-lens sm:p-9">
          <p className="mb-2 text-sm font-bold tracking-[.16em] text-nest-patina uppercase">Internship status</p>
          <h2 className="mb-2 font-display text-3xl font-extrabold tracking-[-.045em] sm:text-4xl">Track your journey</h2>
          <p className="mb-6 text-nest-muted">What each application status means.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { Icon: Clock, title: 'Under review', copy: 'The business is considering your application.', color: 'bg-amber-100 text-amber-900' },
              { Icon: CheckCircle2, title: 'Approved', copy: 'The business has accepted your application. Look for details on the next steps.', color: 'bg-emerald-100 text-emerald-900' },
              { Icon: XCircle, title: 'Declined', copy: 'The business didn’t select your application. Keep exploring projects that match your skills.', color: 'bg-red-100 text-red-900' },
            ].map(({ Icon, title, copy, color }) => (
              <article key={title} className={`${glass} p-5`}>
                <span className={`mb-3 inline-flex items-center gap-2 rounded-full border border-white px-3 py-2 text-sm font-bold shadow-nest-glass ${color}`}><Icon aria-hidden="true" className="size-4" />{title}</span>
                <p className="text-sm leading-relaxed text-nest-muted">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="how-it-works" className={`${bounds} scroll-mt-6 py-14 sm:py-[68px]`}>
        <h2 className="mb-6 text-center font-display text-3xl font-extrabold tracking-[-.045em] sm:text-4xl">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            { Icon: GraduationCap, title: 'Create your profile', copy: 'Share your course, skills, and interests.' },
            { Icon: Briefcase, title: 'Explore and apply', copy: 'Compare projects and apply where your skills fit.' },
            { Icon: Award, title: 'Finish your project', copy: 'Build work you can show and see examples of completion certificates and payment receipts in the preview.' },
          ].map(({ Icon, title, copy }, index) => (
            <li key={title} className={`${glass} p-6`}>
              <div className="mb-4 flex items-center justify-between"><span className="grid size-11 place-items-center rounded-full border border-white bg-nest-apricot text-nest-copper shadow-nest-glass"><Icon aria-hidden="true" className="size-5" /></span><span className="text-sm font-bold tracking-widest text-nest-plum">0{index + 1}</span></div>
              <h3 className="mb-2 font-display font-extrabold">{title}</h3>
              <p className="text-sm leading-relaxed text-nest-muted">{copy}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className={`${bounds} pb-14`}>
        <section className={`${glass} flex flex-wrap items-center justify-between gap-5 p-6 sm:p-9`}>
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Ready to find your first project?</h2>
            <p className="mt-2 text-sm text-nest-muted">Try the student or business preview. Changes aren’t saved after a reload.</p>
          </div>
          <button onClick={onGetStarted} className={`${action} ${primaryAction}`}>Get started <ArrowRight aria-hidden="true" className="size-4" /></button>
        </section>
      </div>
      </main>
      <footer className="bg-nest-ink py-9 text-nest-lilac">
        <div className={`${bounds} flex flex-wrap justify-between gap-6`}>
          <div>
            <SkillNestBrand light />
            <p className="mt-3 text-sm">Learn. Work. Grow.</p>
            <p className="mt-3 text-sm">© {new Date().getFullYear()} All Rights Reserved by Niraj Patil and team</p>
          </div>
          <div>
            <p className="text-sm font-bold text-white">Developer contact · NIRAJ PATIL</p>
            <address className="flex flex-col text-sm not-italic sm:flex-row sm:gap-5">
              <a href="mailto:patilns2809@gmail.com" className="inline-flex min-h-11 items-center gap-2 hover:underline"><Mail aria-hidden="true" className="size-4" /> patilns2809@gmail.com</a>
              <a href="tel:+919270445710" className="inline-flex min-h-11 items-center gap-2 hover:underline"><Phone aria-hidden="true" className="size-4" /> 9270445710</a>
            </address>
          </div>
        </div>
      </footer>
    </div>
  );
}
