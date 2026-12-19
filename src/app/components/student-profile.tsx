import { useState } from 'react';
import { User, Mail, School, BookOpen, Award, CheckCircle2, Clock, XCircle, Download, CreditCard, Calendar, Trophy, GraduationCap } from 'lucide-react';
import { CertificateModal } from './certificate-modal';
import { ReceiptModal } from './receipt-modal';
import { CourseLink, courses } from './courses-view';
import { glassLift, glassPanel, glassPrimary } from './glass-ui';
import type { UserData } from './login-page';

interface Application {
  id: string;
  internshipTitle: string;
  company: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  appliedDate: string;
  completedDate?: string;
  paymentAmount?: string;
  paymentDate?: string;
  certificateUrl?: string;
}

const mockApplications: Application[] = [
  {
    id: '1',
    internshipTitle: 'Social Media Marketing Assistant',
    company: 'Chai Point Cafe',
    status: 'pending',
    appliedDate: '2026-04-22'
  },
  {
    id: '2',
    internshipTitle: 'Web Development Intern',
    company: 'TechNova Solutions',
    status: 'accepted',
    appliedDate: '2026-04-20'
  },
  {
    id: '3',
    internshipTitle: 'Graphic Design Assistant',
    company: 'Creative Print Studio',
    status: 'rejected',
    appliedDate: '2026-04-18'
  },
  {
    id: '4',
    internshipTitle: 'UI/UX Design Intern',
    company: 'DesignFirst Studio',
    status: 'completed',
    appliedDate: '2026-03-15',
    completedDate: '2026-04-20',
    paymentAmount: '₹11,000',
    paymentDate: '2026-04-22',
    certificateUrl: '#'
  },
  {
    id: '5',
    internshipTitle: 'Content Writing Intern',
    company: 'Digital Dukaan',
    status: 'completed',
    appliedDate: '2026-02-10',
    completedDate: '2026-03-25',
    paymentAmount: '₹9,000',
    paymentDate: '2026-03-27',
    certificateUrl: '#'
  }
];

interface StudentProfileProps {
  savedCourses: string[];
  userData: UserData;
}

export function StudentProfile({ savedCourses, userData }: StudentProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: userData.name,
    email: userData.email,
    university: userData.university || '',
    major: userData.major || '',
    year: userData.year || 'First Year',
    bio: 'Passionate about technology and eager to gain real-world experience. Looking for opportunities to apply my skills and learn from professionals.',
    skills: ['JavaScript', 'Python', 'Social Media', 'Content Creation', 'Communication']
  });

  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [applications] = useState<Application[]>(mockApplications);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const getStatusIcon = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'accepted':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'completed':
        return <Trophy className="w-5 h-5 text-blue-600" />;
    }
  };

  const getStatusText = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return 'Under Review';
      case 'accepted':
        return 'Accepted';
      case 'rejected':
        return 'Not Selected';
      case 'completed':
        return 'Completed';
    }
  };

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'accepted':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'completed':
        return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  return (
    <>
      {selectedApplication && (
        <>
          <CertificateModal
            isOpen={certificateModalOpen}
            onClose={() => setCertificateModalOpen(false)}
            studentName={profile.name}
            internshipTitle={selectedApplication.internshipTitle}
            company={selectedApplication.company}
            completedDate={selectedApplication.completedDate || ''}
            duration="6 weeks"
          />
          <ReceiptModal
            isOpen={receiptModalOpen}
            onClose={() => setReceiptModalOpen(false)}
            studentName={profile.name}
            internshipTitle={selectedApplication.internshipTitle}
            company={selectedApplication.company}
            paymentAmount={selectedApplication.paymentAmount || ''}
            paymentDate={selectedApplication.paymentDate || ''}
            duration="6 weeks"
          />
        </>
      )}

      <div className="max-w-4xl mx-auto px-4 py-8">
      <div className={`${glassPanel} mb-6 p-5 sm:p-8`}>
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="relative group">
              <div className="grid size-16 place-items-center overflow-hidden rounded-full border-4 border-white/85 bg-nest-plum bg-nest-pill shadow-nest-lens sm:size-24">
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="size-8 text-white sm:size-12" />
                )}
              </div>
              {isEditing && (
                <label htmlFor="photo-upload" className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-center">
                    <User className="w-6 h-6 text-white mx-auto mb-1" />
                    <span className="text-xs text-white font-medium">Change Photo</span>
                  </div>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              )}
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="min-w-0">
              <h1 className="wrap-break-word font-display text-2xl font-extrabold text-nest-ink sm:text-3xl">
                {profile.name || 'Student profile'}
              </h1>
              <p className="text-gray-600 font-medium">{profile.year} • {profile.major}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                  Active
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                  Verified
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={glassPrimary}
          >
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-700">
                <Mail className="w-4 h-4" />
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.email}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-700">
                <School className="w-4 h-4" />
                University
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.university}
                  onChange={(e) => setProfile({...profile, university: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.university}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-700">
                <BookOpen className="w-4 h-4" />
                Major
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.major}
                  onChange={(e) => setProfile({...profile, major: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              ) : (
                <p className="text-gray-900 font-medium">{profile.major}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-700">
                <Award className="w-4 h-4" />
                Year
              </label>
              {isEditing ? (
                <select
                  value={profile.year}
                  onChange={(e) => setProfile({...profile, year: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option>First Year</option>
                  <option>Second Year</option>
                  <option>Third Year</option>
                  <option>Fourth Year</option>
                </select>
              ) : (
                <p className="text-gray-900 font-medium">{profile.year}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Bio</label>
            {isEditing ? (
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-3 text-gray-700">Skills</label>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
              {isEditing && (
                <button className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                  + Add Skill
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Saved Courses */}
      {savedCourses.length > 0 && (
        <div className={`${glassPanel} mb-6 p-5 sm:p-8`}>
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold">My Saved Courses</h2>
            <span className="text-sm text-gray-500">({savedCourses.length})</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {savedCourses.map((courseId) => {
              const course = courses.find(c => c.id === courseId);
              if (!course) return null;

              const Icon = course.icon;
              const getColorClasses = (color: string) => {
                switch (color) {
                  case 'blue': return 'bg-blue-100 text-blue-600';
                  case 'green': return 'bg-green-100 text-green-600';
                  case 'purple': return 'bg-purple-100 text-purple-600';
                  case 'orange': return 'bg-orange-100 text-orange-600';
                  default: return 'bg-gray-100 text-gray-600';
                }
              };

              const getLevelColor = (level: string) => {
                switch (level) {
                  case 'Beginner': return 'bg-green-100 text-green-700';
                  case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
                  case 'Advanced': return 'bg-red-100 text-red-700';
                  default: return 'bg-gray-100 text-gray-700';
                }
              };

              return (
                <div
                  key={course.id}
                  className={`${glassPanel} ${glassLift} p-5`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 ${getColorClasses(course.color)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                      {course.level}
                    </span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                  <p className="mb-3 text-sm font-semibold text-nest-plum">{course.provider} · {course.category}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {course.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <CourseLink course={course} className="w-full border border-nest-plum/20 bg-nest-lilac text-nest-plum hover:bg-white" />
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className={`${glassPanel} p-5 sm:p-8`}>
        <h2 className="text-xl font-bold mb-6">My Applications</h2>

        {applications.length === 0 ? (
          <p className="text-gray-500 text-center py-8">You haven't applied to any internships yet.</p>
        ) : (
          <div className="space-y-8">
            {/* Completed Internships with Payment Proof */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-lg">Completed Internships</h3>
                <span className="text-sm text-gray-500">({applications.filter(a => a.status === 'completed').length})</span>
              </div>
              {applications.filter(a => a.status === 'completed').length === 0 ? (
                <p className="text-gray-400 text-sm ml-7">No completed internships yet</p>
              ) : (
                <div className="space-y-4 ml-7">
                  {applications.filter(a => a.status === 'completed').map((app) => (
                    <div
                      key={app.id}
                      className="rounded-[24px] border border-white bg-nest-lilac/80 bg-nest-surface p-4 shadow-nest-glass backdrop-blur-md sm:p-5"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{app.internshipTitle}</h4>
                          <p className="text-gray-600 text-sm mb-2">{app.company}</p>
                          <div className="flex gap-4 text-xs text-gray-500">
                            <span>Applied: {new Date(app.appliedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                            <span>•</span>
                            <span>Completed: {new Date(app.completedDate!).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 border border-blue-300">
                          <Trophy className="w-4 h-4" />
                          <span className="text-sm font-medium">Completed</span>
                        </div>
                      </div>

                      {/* Payment Proof Section */}
                      <div className={`${glassPanel} p-4`}>
                        <div className="flex items-center gap-2 mb-3">
                          <CreditCard className="w-5 h-5 text-green-600" />
                          <h5 className="font-semibold text-green-700">Payment Received</h5>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <CreditCard className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Amount Paid</p>
                              <p className="font-semibold text-lg text-green-700">{app.paymentAmount}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <Calendar className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Payment Date</p>
                              <p className="font-semibold">{new Date(app.paymentDate!).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={() => {
                              setSelectedApplication(app);
                              setCertificateModalOpen(true);
                            }}
                            className={glassPrimary}
                          >
                            <Download className="w-4 h-4" />
                            View Certificate
                          </button>
                          <button
                            onClick={() => {
                              setSelectedApplication(app);
                              setReceiptModalOpen(true);
                            }}
                            className="flex min-h-11 items-center gap-2 rounded-full border border-white bg-nest-jade px-4 py-2 text-sm font-bold text-nest-patina shadow-nest-glass hover:bg-white"
                          >
                            <Download className="w-4 h-4" />
                            View Receipt
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* Accepted Applications */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold text-lg">Approved Applications</h3>
                <span className="text-sm text-gray-500">({applications.filter(a => a.status === 'accepted').length})</span>
              </div>
              {applications.filter(a => a.status === 'accepted').length === 0 ? (
                <p className="text-gray-400 text-sm ml-7">No approved applications yet</p>
              ) : (
                <div className="space-y-3 ml-7">
                  {applications.filter(a => a.status === 'accepted').map((app) => (
                    <div
                      key={app.id}
                      className="rounded-[24px] border border-white bg-nest-jade/85 bg-nest-surface p-4 shadow-nest-glass backdrop-blur-md"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{app.internshipTitle}</h4>
                          <p className="text-gray-600 text-sm mb-2">{app.company}</p>
                          <p className="text-gray-500 text-xs">Applied on {new Date(app.appliedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 border border-green-300">
                          <CheckCircle2 className="w-4 h-4" />
                          <span className="text-sm font-medium">Approved</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pending Applications */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-lg">Waiting for Response</h3>
                <span className="text-sm text-gray-500">({applications.filter(a => a.status === 'pending').length})</span>
              </div>
              {applications.filter(a => a.status === 'pending').length === 0 ? (
                <p className="text-gray-400 text-sm ml-7">No pending applications</p>
              ) : (
                <div className="space-y-3 ml-7">
                  {applications.filter(a => a.status === 'pending').map((app) => (
                    <div
                      key={app.id}
                      className="rounded-[24px] border border-white bg-nest-apricot/80 bg-nest-surface p-4 shadow-nest-glass backdrop-blur-md"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{app.internshipTitle}</h4>
                          <p className="text-gray-600 text-sm mb-2">{app.company}</p>
                          <p className="text-gray-500 text-xs">Applied on {new Date(app.appliedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 border border-yellow-300">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm font-medium">Under Review</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Rejected Applications */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-red-600" />
                <h3 className="font-semibold text-lg">Rejected Applications</h3>
                <span className="text-sm text-gray-500">({applications.filter(a => a.status === 'rejected').length})</span>
              </div>
              {applications.filter(a => a.status === 'rejected').length === 0 ? (
                <p className="text-gray-400 text-sm ml-7">No rejected applications</p>
              ) : (
                <div className="space-y-3 ml-7">
                  {applications.filter(a => a.status === 'rejected').map((app) => (
                    <div
                      key={app.id}
                      className="rounded-[24px] border border-white bg-red-100/75 bg-nest-surface p-4 shadow-nest-glass backdrop-blur-md"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{app.internshipTitle}</h4>
                          <p className="text-gray-600 text-sm mb-2">{app.company}</p>
                          <p className="text-gray-500 text-xs">Applied on {new Date(app.appliedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 border border-red-300">
                          <XCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">Not Selected</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
