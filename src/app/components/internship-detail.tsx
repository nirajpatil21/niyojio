import { Building2, MapPin, Clock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import type { Internship } from './browse-view';
import { archiveLabel } from '../internship-dataset';
import { GlassEmblem, glassPanel, glassPrimary } from './glass-ui';

interface InternshipDetailProps {
  internship: Internship;
  onBack: () => void;
  onApply: (internshipId: string) => void;
}

export function InternshipDetail({ internship, onBack, onApply }: InternshipDetailProps) {
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    university: '',
    major: '',
    year: 'First Year',
    why: '',
    availability: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onApply(internship.id);
      setShowApplicationForm(false);
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        university: '',
        major: '',
        year: 'First Year',
        why: '',
        availability: ''
      });
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className={`${glassPanel} p-6 text-center sm:p-12`}>
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Your demo application was recorded for this session. Nothing was sent to {internship.company}.
          </p>
        </div>
      </div>
    );
  }

  if (showApplicationForm) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => setShowApplicationForm(false)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to details
        </button>

        <div className={`${glassPanel} p-5 sm:p-8`}>
          <h2 className="mb-6 font-display text-2xl font-extrabold">Apply for {internship.title}</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="john.smith@university.ac.uk"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">University</label>
                <input
                  type="text"
                  required
                  value={formData.university}
                  onChange={(e) => setFormData({...formData, university: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="IIT Delhi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Major</label>
                <input
                  type="text"
                  required
                  value={formData.major}
                  onChange={(e) => setFormData({...formData, major: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Computer Science"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Why are you interested in this micro-internship?</label>
              <textarea
                required
                value={formData.why}
                onChange={(e) => setFormData({...formData, why: e.target.value})}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Tell us about your interest and what you hope to learn..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Availability</label>
              <textarea
                required
                value={formData.availability}
                onChange={(e) => setFormData({...formData, availability: e.target.value})}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Available Monday-Friday afternoons, 10-15 hours per week"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className={`${glassPrimary} flex-1`}
              >
                Submit Application
              </button>
              <button
                type="button"
                onClick={() => setShowApplicationForm(false)}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="mb-6 flex min-h-11 items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to browse
      </button>

      <div className={`${glassPanel} p-5 sm:p-8`}>
        <div className="mb-6">
          {internship.archived && <p className="mb-3 text-sm font-bold text-nest-plum">{archiveLabel}</p>}
          <div className="flex items-center justify-between gap-3">
            <h1 className="mb-3 min-w-0 font-display text-3xl font-extrabold tracking-tight">{internship.title}</h1>
            <GlassEmblem icon={Building2} />
          </div>
          <div className="flex items-center gap-4 text-gray-600 mb-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              <span className="font-medium">{internship.company}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{internship.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{internship.duration}</span>
            </div>
            <div className="flex items-center gap-2 font-semibold text-green-700 text-lg">
              <span>{internship.pay}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {internship.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white bg-nest-lilac px-3 py-1 text-sm text-nest-plum shadow-nest-glass"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {internship.archived ? (
          <div className="rounded-2xl border border-white bg-nest-lilac p-4 text-nest-ink">
            <h2 className="mb-1 font-bold">Archived listing</h2>
            <p className="text-sm leading-relaxed text-nest-muted">The dataset does not include application links, requirements, or current availability. Applications aren’t available here for archived listings.</p>
          </div>
        ) : <div className="space-y-6">
          <div>
            <h2 className="font-semibold text-lg mb-2">About this opportunity</h2>
            <p className="text-gray-700">{internship.detailedDescription}</p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">Responsibilities</h2>
            <ul className="space-y-2">
              {internship.responsibilities.map((item, index) => (
                <li key={index} className="flex gap-2 text-gray-700">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">Requirements</h2>
            <ul className="space-y-2">
              {internship.requirements.map((item, index) => (
                <li key={index} className="flex gap-2 text-gray-700">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t">
            <button
              onClick={() => setShowApplicationForm(true)}
              className={`${glassPrimary} w-full`}
            >
              Apply Now
            </button>
          </div>
        </div>}
      </div>
    </div>
  );
}
