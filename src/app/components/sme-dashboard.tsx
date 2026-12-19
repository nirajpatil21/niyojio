import { useState } from 'react';
import { Building2, Plus, Users, FileText, Calendar, CheckCircle2, XCircle, Mail, Clock } from 'lucide-react';
import type { Internship } from './browse-view';
import { GlassHeading, glassLift, glassPanel, glassPrimary } from './glass-ui';

interface Posting {
  id: string;
  title: string;
  duration: string;
  applicants: number;
  status: 'active' | 'closed';
  postedDate: string;
}

interface Applicant {
  id: string;
  name: string;
  university: string;
  major: string;
  email: string;
  appliedDate: string;
  status?: 'pending' | 'accepted' | 'rejected';
}

const mockPostings: Posting[] = [
  // Active Internships
  {
    id: '1',
    title: 'Social Media Marketing Assistant',
    duration: '4 weeks',
    applicants: 8,
    status: 'active',
    postedDate: '2026-04-22'
  },
  {
    id: '2',
    title: 'Customer Service Support',
    duration: '3 weeks',
    applicants: 12,
    status: 'active',
    postedDate: '2026-04-15'
  },
  {
    id: '3',
    title: 'Web Development Intern',
    duration: '6 weeks',
    applicants: 15,
    status: 'active',
    postedDate: '2026-04-18'
  },
  {
    id: '4',
    title: 'Data Entry & Analysis',
    duration: '3 weeks',
    applicants: 6,
    status: 'active',
    postedDate: '2026-04-25'
  },
  {
    id: '5',
    title: 'Graphic Design Assistant',
    duration: '5 weeks',
    applicants: 10,
    status: 'active',
    postedDate: '2026-04-20'
  },
  {
    id: '6',
    title: 'Content Writer',
    duration: '4 weeks',
    applicants: 7,
    status: 'active',
    postedDate: '2026-04-28'
  },
  {
    id: '7',
    title: 'Digital Marketing Intern',
    duration: '6 weeks',
    applicants: 14,
    status: 'active',
    postedDate: '2026-04-12'
  },
  {
    id: '8',
    title: 'Mobile App Testing',
    duration: '3 weeks',
    applicants: 5,
    status: 'active',
    postedDate: '2026-04-30'
  },
  // Completed Internships
  {
    id: '9',
    title: 'SEO Optimization Project',
    duration: '5 weeks',
    applicants: 9,
    status: 'closed',
    postedDate: '2026-02-10'
  },
  {
    id: '10',
    title: 'E-commerce Product Listing',
    duration: '4 weeks',
    applicants: 11,
    status: 'closed',
    postedDate: '2026-02-15'
  },
  {
    id: '11',
    title: 'Market Research Assistant',
    duration: '3 weeks',
    applicants: 8,
    status: 'closed',
    postedDate: '2026-01-20'
  },
  {
    id: '12',
    title: 'Email Marketing Campaign',
    duration: '4 weeks',
    applicants: 6,
    status: 'closed',
    postedDate: '2026-03-05'
  },
  {
    id: '13',
    title: 'Video Editing Assistant',
    duration: '5 weeks',
    applicants: 7,
    status: 'closed',
    postedDate: '2026-02-28'
  },
  {
    id: '14',
    title: 'Business Development Research',
    duration: '6 weeks',
    applicants: 10,
    status: 'closed',
    postedDate: '2026-01-15'
  },
  {
    id: '15',
    title: 'UI/UX Design Project',
    duration: '5 weeks',
    applicants: 12,
    status: 'closed',
    postedDate: '2026-02-22'
  },
  {
    id: '16',
    title: 'Python Automation Scripts',
    duration: '4 weeks',
    applicants: 8,
    status: 'closed',
    postedDate: '2026-03-10'
  }
];

const mockApplicants: Record<string, Applicant[]> = {
  '1': [
    {
      id: '1',
      name: 'Priya Sharma',
      university: 'IIT Delhi',
      major: 'Computer Science',
      email: 'priya.sharma@iitd.ac.in',
      appliedDate: '2026-04-22',
      status: 'pending'
    },
    {
      id: '2',
      name: 'Rahul Verma',
      university: 'Delhi University',
      major: 'Marketing',
      email: 'rahul.verma@du.ac.in',
      appliedDate: '2026-04-23',
      status: 'pending'
    },
    {
      id: '3',
      name: 'Amit Kumar',
      university: 'BITS Pilani',
      major: 'Computer Science',
      email: 'amit.kumar@bits.ac.in',
      appliedDate: '2026-04-21',
      status: 'pending'
    }
  ]
};

interface SmeDashboardProps {
  onAddInternship: (internship: Internship) => void;
}

export function SmeDashboard({ onAddInternship }: SmeDashboardProps) {
  const [postings, setPostings] = useState<Posting[]>(mockPostings);
  const [selectedPosting, setSelectedPosting] = useState<string | null>(null);
  const [showNewPostingForm, setShowNewPostingForm] = useState(false);
  const [newPosting, setNewPosting] = useState({
    title: '',
    duration: '',
    description: '',
    skills: '',
    requirements: ''
  });
  const [applicants, setApplicants] = useState<Record<string, Applicant[]>>(mockApplicants);
  const [notification, setNotification] = useState<{message: string; type: 'success' | 'error'} | null>(null);

  const handleCreatePosting = (e: React.FormEvent) => {
    e.preventDefault();

    const postingId = String(Date.now());

    // Create new posting object for SME dashboard
    const posting: Posting = {
      id: postingId,
      title: newPosting.title,
      duration: newPosting.duration,
      applicants: 0,
      status: 'active',
      postedDate: new Date().toISOString().split('T')[0]
    };

    // Create full internship object for student browse view
    const internship: Internship = {
      id: postingId,
      title: newPosting.title,
      company: 'Your Company', // You can make this dynamic based on SME profile
      location: 'India', // You can make this dynamic
      duration: newPosting.duration,
      skills: newPosting.skills ? newPosting.skills.split(',').map(s => s.trim()) : [],
      description: newPosting.description,
      posted: 'Just now',
      detailedDescription: newPosting.description,
      requirements: newPosting.requirements ? newPosting.requirements.split('\n').filter(r => r.trim()) : [],
      responsibilities: ['To be defined'],
      contactEmail: 'contact@company.in', // You can make this dynamic
      pay: '₹10,000' // You can add pay field to the form
    };

    // Add to postings list (SME view)
    setPostings(prev => [posting, ...prev]);

    // Add to internships list (Student browse view)
    onAddInternship(internship);

    showNotification('New internship posted successfully!', 'success');
    setShowNewPostingForm(false);
    setNewPosting({
      title: '',
      duration: '',
      description: '',
      skills: '',
      requirements: ''
    });
  };

  const handleAcceptApplicant = (postingId: string, applicantId: string, applicantName: string) => {
    setApplicants(prev => ({
      ...prev,
      [postingId]: prev[postingId].map(app =>
        app.id === applicantId ? { ...app, status: 'accepted' as const } : app
      )
    }));
    showNotification(`${applicantName}'s application has been accepted!`, 'success');
  };

  const handleRejectApplicant = (postingId: string, applicantId: string, applicantName: string) => {
    if (window.confirm(`Are you sure you want to reject ${applicantName}'s application?`)) {
      setApplicants(prev => ({
        ...prev,
        [postingId]: prev[postingId].map(app =>
          app.id === applicantId ? { ...app, status: 'rejected' as const } : app
        )
      }));
      showNotification(`${applicantName}'s application has been rejected.`, 'success');
    }
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  if (showNewPostingForm) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className={`${glassPanel} p-5 sm:p-8`}>
          <h2 className="mb-6 font-display text-2xl font-extrabold">Post New Micro-Internship</h2>

          <form onSubmit={handleCreatePosting} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Internship Title</label>
              <input
                type="text"
                required
                value={newPosting.title}
                onChange={(e) => setNewPosting({...newPosting, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Social Media Marketing Assistant"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Duration</label>
              <input
                type="text"
                required
                value={newPosting.duration}
                onChange={(e) => setNewPosting({...newPosting, duration: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 4 weeks"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                required
                value={newPosting.description}
                onChange={(e) => setNewPosting({...newPosting, description: e.target.value})}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe the internship and what the student will be doing..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Required Skills (comma-separated)</label>
              <input
                type="text"
                required
                value={newPosting.skills}
                onChange={(e) => setNewPosting({...newPosting, skills: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Social Media, Content Creation, Photography"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Requirements</label>
              <textarea
                required
                value={newPosting.requirements}
                onChange={(e) => setNewPosting({...newPosting, requirements: e.target.value})}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="List the requirements for applicants..."
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className={`${glassPrimary} flex-1`}
              >
                Post Internship
              </button>
              <button
                type="button"
                onClick={() => setShowNewPostingForm(false)}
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

  if (selectedPosting) {
    const posting = postings.find(p => p.id === selectedPosting);
    const postingApplicants = applicants[selectedPosting] || [];
    const pendingApplicants = postingApplicants.filter(a => a.status === 'pending');
    const acceptedApplicants = postingApplicants.filter(a => a.status === 'accepted');
    const rejectedApplicants = postingApplicants.filter(a => a.status === 'rejected');

    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Notification Toast */}
        {notification && (
          <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 ${
            notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
          } text-white animate-slide-in`}>
            {notification.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <XCircle className="w-5 h-5" />
            )}
            <span>{notification.message}</span>
          </div>
        )}
        <button
          onClick={() => setSelectedPosting(null)}
          className="mb-6 text-gray-600 hover:text-gray-900"
        >
          ← Back to dashboard
        </button>

        <div className={`${glassPanel} p-5 sm:p-8`}>
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">{posting?.title}</h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="text-gray-600">Total: {postingApplicants.length}</span>
              <span className="text-green-600 font-medium">Accepted: {acceptedApplicants.length}</span>
              <span className="text-yellow-600 font-medium">Pending: {pendingApplicants.length}</span>
              <span className="text-red-600 font-medium">Rejected: {rejectedApplicants.length}</span>
            </div>
          </div>

          {/* Pending Applications */}
          {pendingApplicants.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                Pending Applications ({pendingApplicants.length})
              </h3>
              <div className="space-y-4">
                {pendingApplicants.map((applicant) => (
                  <div
                    key={applicant.id}
                    className="rounded-[24px] border border-white bg-nest-apricot/80 bg-nest-surface p-4 shadow-nest-glass backdrop-blur-md sm:p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-lg">{applicant.name}</h4>
                        <p className="text-gray-600">{applicant.university}</p>
                        <p className="text-gray-600">{applicant.major}</p>
                      </div>
                      <div className="text-sm text-gray-500">
                        Applied {new Date(applicant.appliedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => handleAcceptApplicant(selectedPosting, applicant.id, applicant.name)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Accept
                      </button>
                      <button
                        onClick={() => handleRejectApplicant(selectedPosting, applicant.id, applicant.name)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                      <a
                        href={`mailto:${applicant.email}`}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                      >
                        <Mail className="w-4 h-4" />
                        Contact
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Accepted Applications */}
          {acceptedApplicants.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-green-700">
                <CheckCircle2 className="w-5 h-5" />
                Accepted Applications ({acceptedApplicants.length})
              </h3>
              <div className="space-y-4">
                {acceptedApplicants.map((applicant) => (
                  <div
                    key={applicant.id}
                    className="rounded-[24px] border border-white bg-nest-jade/85 bg-nest-surface p-4 shadow-nest-glass backdrop-blur-md sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-lg">{applicant.name}</h4>
                        <p className="text-gray-600">{applicant.university}</p>
                        <p className="text-gray-600">{applicant.major}</p>
                        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-green-600 text-white rounded-full text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4" />
                          Accepted
                        </div>
                      </div>
                      <a
                        href={`mailto:${applicant.email}`}
                        className="flex items-center gap-2 px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
                      >
                        <Mail className="w-4 h-4" />
                        Contact
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rejected Applications */}
          {rejectedApplicants.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-red-700">
                <XCircle className="w-5 h-5" />
                Rejected Applications ({rejectedApplicants.length})
              </h3>
              <div className="space-y-4">
                {rejectedApplicants.map((applicant) => (
                  <div
                    key={applicant.id}
                    className="rounded-[24px] border border-white bg-red-100/75 bg-nest-surface p-4 shadow-nest-glass backdrop-blur-md sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-lg">{applicant.name}</h4>
                        <p className="text-gray-600">{applicant.university}</p>
                        <p className="text-gray-600">{applicant.major}</p>
                        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-red-600 text-white rounded-full text-sm font-medium">
                          <XCircle className="w-4 h-4" />
                          Rejected
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {postingApplicants.length === 0 && (
            <p className="text-gray-500 text-center py-8">No applications yet.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 ${
          notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
        } text-white animate-slide-in`}>
          {notification.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <XCircle className="w-5 h-5" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Welcome Banner */}
      <GlassHeading icon={Building2} title="Business dashboard" description="Manage internships, review applications, and build your team.">
        <span className="mt-3 inline-flex rounded-full border border-white bg-nest-jade px-3 py-1 text-sm font-bold text-nest-patina shadow-nest-glass">Chai Point Cafe</span>
      </GlassHeading>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">Manage your micro-internship postings and applications</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className={`${glassPanel} p-6`}>
          <div className="flex items-center gap-3 mb-2">
            <div className="grid size-12 place-items-center rounded-2xl border border-white bg-nest-lilac shadow-nest-glass">
              <FileText className="size-6 text-nest-plum" />
            </div>
            <div>
              <span className="text-gray-600 text-sm">Active Postings</span>
              <p className="text-3xl font-bold text-gray-900">{postings.filter(p => p.status === 'active').length}</p>
            </div>
          </div>
        </div>

        <div className={`${glassPanel} p-6`}>
          <div className="flex items-center gap-3 mb-2">
            <div className="grid size-12 place-items-center rounded-2xl border border-white bg-nest-jade shadow-nest-glass">
              <Users className="size-6 text-nest-patina" />
            </div>
            <div>
              <span className="text-gray-600 text-sm">Total Applicants</span>
              <p className="text-3xl font-bold text-gray-900">{postings.reduce((sum, p) => sum + p.applicants, 0)}</p>
            </div>
          </div>
        </div>

        <div className={`${glassPanel} p-6`}>
          <div className="flex items-center gap-3 mb-2">
            <div className="grid size-12 place-items-center rounded-2xl border border-white bg-nest-apricot shadow-nest-glass">
              <Calendar className="size-6 text-nest-copper" />
            </div>
            <div>
              <span className="text-gray-600 text-sm">This Month</span>
              <p className="text-3xl font-bold text-gray-900">{postings.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={`${glassPanel} mb-8 p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="mb-1 font-display font-extrabold text-nest-plum">Ready to hire talented students?</h3>
            <p className="text-sm text-nest-muted">Post a new internship opportunity and start receiving applications</p>
          </div>
          <button
            onClick={() => setShowNewPostingForm(true)}
            className={glassPrimary}
          >
            <Plus className="w-5 h-5" />
            Post New Internship
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Your Internship Postings</h2>
      </div>

      {postings.length === 0 ? (
        <div className={`${glassPanel} p-6 text-center sm:p-12`}>
          <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Internships Posted Yet</h3>
          <p className="text-gray-600 mb-6">Start building your team by posting your first internship opportunity</p>
          <button
            onClick={() => setShowNewPostingForm(true)}
            className={glassPrimary}
          >
            Post Your First Internship
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {postings.map((posting) => (
            <div
              key={posting.id}
              className={`${glassPanel} ${glassLift} relative p-5 sm:p-6`}
            >
              <button type="button" onClick={() => setSelectedPosting(posting.id)} aria-label={`Review applicants for ${posting.title}`} className="absolute inset-0 z-10 cursor-pointer rounded-[28px]" />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1 basis-48">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-lg">{posting.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      posting.status === 'active'
                        ? 'bg-green-100 text-green-700 border border-green-300'
                        : 'bg-gray-100 text-gray-700 border border-gray-300'
                    }`}>
                      {posting.status === 'active' ? '✓ Active' : 'Closed'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-sm text-gray-600 sm:gap-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {posting.duration}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-medium text-nest-plum">
                      <Users className="w-4 h-4" />
                      {posting.applicants} applicants
                    </span>
                    <span>•</span>
                    <span>Posted {new Date(posting.postedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</span>
                  </div>
                </div>
                <div className="text-sm font-bold text-nest-plum">
                  View Applications →
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
