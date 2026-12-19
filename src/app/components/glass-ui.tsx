import { useEffect, useRef, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export const glassPanel = 'rounded-[28px] border border-white/90 bg-nest-cream/75 bg-nest-surface shadow-nest-glass backdrop-blur-md backdrop-saturate-150';
export const glassLift = 'hover:shadow-nest-hover focus-within:shadow-nest-hover motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1';
export const glassControl = 'min-h-11 rounded-xl border border-nest-plum/20 bg-white/75 text-nest-ink shadow-nest-field';
export const glassFields = '[&_input:not([type=file])]:min-h-11 [&_input:not([type=file])]:rounded-xl [&_input:not([type=file])]:border-nest-plum/20 [&_input:not([type=file])]:bg-white/75 [&_input:not([type=file])]:shadow-nest-field [&_select]:min-h-11 [&_select]:rounded-xl [&_select]:border-nest-plum/20 [&_select]:bg-white/75 [&_select]:shadow-nest-field [&_textarea]:rounded-xl [&_textarea]:border-nest-plum/20 [&_textarea]:bg-white/75 [&_textarea]:shadow-nest-field';
export const glassPrimary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#91659a] bg-nest-plum bg-nest-pill px-5 py-2 text-sm font-bold text-white shadow-nest-pill hover:brightness-110 motion-safe:active:translate-y-px';

export function GlassAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-28 -right-20 size-[min(56vw,620px)] rounded-full border border-white/90 bg-[radial-gradient(circle_at_35%_25%,#fffaf0_0%,#f5c9ab_25%,#c3ded2_62%,#ac8daf_92%)] opacity-70 shadow-nest-lens" />
      <div className="absolute top-[40%] -left-[12rem] size-[min(42rem,78vw)] -rotate-[28deg] rounded-[46%] border-[27px] border-[#e0c7e1]/75 bg-transparent opacity-70 shadow-[inset_0_8px_28px_#fff,inset_0_-10px_30px_#94739f60,0_0_0_2px_#ffffffbc,0_22px_72px_#6f52792c]" />
      <div className="absolute right-[11%] bottom-[6%] size-24 rounded-full border border-white bg-[radial-gradient(circle_at_32%_22%,#fff,#d0eee1_35%,#87b7a6_96%)] opacity-75 shadow-nest-lens sm:size-36" />
    </div>
  );
}

export function GlassEmblem({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span aria-hidden="true" className="relative hidden h-24 w-28 shrink-0 place-items-center perspective-[450px] sm:grid">
      <span className="absolute bottom-1 h-4 w-20 rounded-full bg-nest-ink/25 blur-md" />
      <span className="relative grid size-16 place-items-center transform-3d [transform:rotateX(12deg)_rotateY(-24deg)_rotateZ(-10deg)]">
        <span className="absolute inset-0 rounded-[19px] border border-white bg-nest-jade/90 shadow-nest-lens [transform:translate3d(12px,9px,-23px)]" />
        <span className="absolute inset-0 rounded-[19px] border border-white bg-nest-apricot/90 shadow-nest-glass [transform:translate3d(6px,5px,-12px)]" />
        <span className="relative grid size-full place-items-center rounded-[19px] border border-white bg-[#fff4ef]/85 bg-nest-surface text-nest-plum shadow-nest-lens"><Icon className="size-7" /></span>
      </span>
    </span>
  );
}

export function GlassHeading({ title, description, icon, children }: { title: string; description: string; icon: LucideIcon; children?: ReactNode }) {
  return (
    <section className="relative mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-white bg-nest-cream/90 bg-nest-hero p-5 shadow-nest-lens sm:p-7">
      <div className="min-w-0 flex-1 basis-52">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-nest-muted sm:text-base">{description}</p>
        {children}
      </div>
      <GlassEmblem icon={icon} />
    </section>
  );
}

export function GlassDialog({ title, action, children, onClose, wide = false }: {
  title: string; action: ReactNode; children: ReactNode; onClose: () => void; wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className={`m-auto max-h-[88dvh] w-11/12 overflow-y-auto rounded-[28px] border border-white bg-nest-cream bg-nest-surface text-nest-ink shadow-nest-lens backdrop:bg-nest-ink/55 backdrop:backdrop-blur-sm ${wide ? 'max-w-4xl' : 'max-w-2xl'}`}>
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-nest-plum/10 bg-nest-cream/90 px-4 py-3 backdrop-blur-lg sm:px-6">
        <h2 className="font-display text-lg font-extrabold">{title}</h2>
        <div className="flex flex-wrap items-center gap-2">
          {action}
          <button type="button" aria-label={`Close ${title}`} onClick={() => ref.current?.close()} className="grid size-11 place-items-center rounded-full border border-white bg-nest-lilac text-xl font-semibold text-nest-plum shadow-nest-glass hover:bg-white">×</button>
        </div>
      </header>
      {children}
    </dialog>
  );
}
