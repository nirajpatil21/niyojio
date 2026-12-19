import { Building2, Clock, MapPin } from 'lucide-react';

interface InternshipCardProps {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  skills: string[];
  description: string;
  posted: string;
  pay: string;
  archived?: boolean;
  onClick: () => void;
}

export function InternshipCard({
  title,
  company,
  location,
  duration,
  skills,
  description,
  posted,
  pay,
  archived,
  onClick
}: InternshipCardProps) {
  return (
    <article className="relative rounded-[26px] border border-white bg-white/65 bg-nest-surface p-6 shadow-nest-glass backdrop-blur-md backdrop-saturate-150 hover:bg-white/95 hover:shadow-nest-hover focus-within:shadow-nest-hover motion-safe:transition-[translate,box-shadow,background-color] motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1">
      <button type="button" onClick={onClick} aria-label={`View ${title} at ${company}`} className="absolute inset-0 cursor-pointer rounded-[26px]" />
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1">{title}</h3>
          <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
            <Building2 className="w-4 h-4" />
            <span>{company}</span>
          </div>
        </div>
      </div>

      {description && <p className="text-gray-700 text-sm mb-4 line-clamp-2">{description}</p>}

      <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{duration}</span>
        </div>
        <div className="flex items-center gap-1 font-semibold text-green-700">
          <span>{pay}</span>
        </div>
      </div>

      {skills.length > 0 && <div className="flex flex-wrap gap-2 mb-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
          >
            {skill}
          </span>
        ))}
      </div>}

      {archived
        ? <span className="inline-flex rounded-full bg-nest-lilac px-2.5 py-1 text-xs font-bold text-nest-plum">Archived · Jun 2025</span>
        : posted && <div className="text-sm text-nest-muted">Posted {posted}</div>}
    </article>
  );
}
