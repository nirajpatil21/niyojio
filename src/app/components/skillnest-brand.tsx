import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import logo from '../../imports/image-1.png';

export function SkillNestBrand({ light = false }: { light?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 font-display text-[22px] font-extrabold tracking-[-.055em] ${light ? 'text-white' : 'text-nest-ink'}`}>
      <span aria-hidden="true" className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-white bg-white text-nest-plum shadow-nest-glass">
        {failed ? <GraduationCap className="size-6" /> : (
          <img src={logo} alt="" onError={() => setFailed(true)} className="absolute top-[-38%] left-[-122%] w-[344%] max-w-none" />
        )}
      </span>
      <span>Skill<span className={light ? 'text-nest-apricot' : 'text-nest-plum'}>Nest</span></span>
    </span>
  );
}
