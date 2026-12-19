import { useState } from 'react';
import { BarChart3, Database, CircleCheck, Percent, ArrowRight } from 'lucide-react';
import { careerDatasets, type CareerDatasetKey, type Experience } from '../career-outcomes';
import { GlassEmblem, glassControl, glassPanel } from './glass-ui';

const experienceLabels: Record<Experience, string> = {
  internships: 'Internships completed',
  projects: 'Projects completed',
  certifications: 'Certifications earned',
};
const number = new Intl.NumberFormat('en-IN');
const percent = new Intl.NumberFormat('en-IN', { style: 'percent', maximumFractionDigits: 1 });
const select = `${glassControl} w-full px-3 py-2 text-sm`;

export function CareerInsights({ onBrowseCourses }: { onBrowseCourses: () => void }) {
  const [datasetKey, setDatasetKey] = useState<CareerDatasetKey>('selection');
  const [experience, setExperience] = useState<Experience>('internships');
  const dataset = careerDatasets[datasetKey];
  const groups = dataset.groups[experience];
  const count = groups.reduce((sum, row) => sum + row[1], 0);
  const outcomes = groups.reduce((sum, row) => sum + row[2], 0);
  const rate = percent.format(outcomes / count);

  return (
    <main className="mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
      <section className="rounded-[30px] border border-white bg-nest-cream bg-nest-hero p-5 shadow-nest-lens sm:p-8">
        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-nest-plum"><BarChart3 aria-hidden="true" className="size-5" /> Student outcome datasets</p>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Career Insights</h1>
            <p className="mt-2 max-w-xl text-nest-muted">Compare internship selection and placement outcomes by internships, projects, or certifications completed.</p>
          </div>
          <GlassEmblem icon={BarChart3} />
        </div>
        <div className="mt-5 grid gap-4 sm:max-w-xl sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-bold">Dataset
            <select className={select} value={datasetKey} onChange={e => setDatasetKey(e.target.value as CareerDatasetKey)}>
              {Object.entries(careerDatasets).map(([key, item]) => <option value={key} key={key}>{item.label}</option>)}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-bold">Group by
            <select className={select} value={experience} onChange={e => setExperience(e.target.value as Experience)}>
              {Object.entries(experienceLabels).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
            </select>
          </label>
        </div>
      </section>

      <dl aria-live="polite" className="my-6 grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Records', value: number.format(count), Icon: Database, color: 'bg-nest-lilac text-nest-plum' },
          { label: dataset.outcome, value: number.format(outcomes), Icon: CircleCheck, color: 'bg-nest-jade text-nest-patina' },
          { label: `${dataset.outcome === 'Placed' ? 'Placement' : 'Selection'} rate`, value: rate, Icon: Percent, color: 'bg-nest-apricot text-nest-copper' },
        ].map(({ label, value, Icon, color }) => (
          <div key={label} className={`${glassPanel} flex items-center gap-4 p-4 sm:p-5`}>
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl border border-white shadow-nest-glass ${color}`}><Icon aria-hidden="true" className="size-5" /></span>
            <div><dt className="text-sm text-nest-muted">{label}</dt><dd className="font-display text-2xl font-extrabold tabular-nums">{value}</dd></div>
          </div>
        ))}
      </dl>

      <section className={`${glassPanel} p-4 sm:p-7`}>
        <h2 id="career-groups" className="font-display text-xl font-extrabold">{dataset.outcome} by {experienceLabels[experience].toLowerCase()}</h2>
        <p className="mt-1 text-sm text-nest-muted">{dataset.source}. Rates use the number of records in each group.</p>
        <table aria-labelledby="career-groups" className="mt-4 w-full table-fixed border-collapse text-sm tabular-nums">
          <thead className="border-b border-nest-plum/20 text-nest-muted">
            <tr><th scope="col" className="py-2 text-left">Count</th><th scope="col" className="py-2 text-right">Records</th><th scope="col" className="py-2 text-right">{dataset.outcome}</th><th scope="col" className="py-2 text-right">Rate</th></tr>
          </thead>
          <tbody>
            {groups.map(([value, total, successes]) => {
              const share = successes / total;
              return (
                <tr key={value} className="border-b border-nest-plum/10 last:border-0">
                  <th scope="row" className="py-2.5 text-left font-bold">{value}</th>
                  <td className="py-2.5 text-right">{number.format(total)}</td>
                  <td className="py-2.5 text-right">{number.format(successes)}</td>
                  <td className="py-2.5 text-right font-bold text-nest-patina">
                    {percent.format(share)}
                    <span aria-hidden="true" className="mt-1 ml-auto hidden h-2 max-w-28 overflow-hidden rounded-full bg-nest-jade shadow-nest-field sm:block"><span className="block h-full rounded-full bg-linear-to-b from-[#4f9380] to-nest-patina shadow-[inset_0_1px_0_#ffffff6b]" style={{ width: `${share * 100}%` }} /></span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
      <p className="mt-5 text-sm text-nest-muted">These are outcomes recorded in the supplied files, not SkillNest results. The comparisons don’t show cause and effect or predict any student’s chances.</p>
      <div className={`${glassPanel} mt-5 flex flex-wrap items-center justify-between gap-3 p-5`}>
        <div>
          <h2 className="font-display text-lg font-extrabold">Build a skill for your next project</h2>
          <p className="text-sm text-nest-muted">Find courses in coding, design, marketing, and communication.</p>
        </div>
        <button type="button" onClick={onBrowseCourses} className="flex min-h-11 items-center gap-2 rounded-full bg-nest-plum bg-nest-pill px-4 text-sm font-bold text-white hover:brightness-110">Browse courses <ArrowRight aria-hidden="true" className="size-4" /></button>
      </div>
    </main>
  );
}
