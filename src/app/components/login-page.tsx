import { useState } from 'react';
import { User, Building2, ArrowLeft, Mail, Lock, GraduationCap, MapPin, Phone, Globe, Users, Briefcase } from 'lucide-react';
import { SkillNestBrand } from './skillnest-brand';
import { GlassAtmosphere, glassFields, glassLift, glassPanel } from './glass-ui';

export interface UserData {
  name: string;
  email: string;
  university?: string;
  major?: string;
  year?: string;
  phone: string;
  company?: string;
  companySize?: string;
  industry?: string;
  location?: string;
  website?: string;
}

interface LoginPageProps {
  initialRole: 'student' | 'sme' | null;
  onLogin: (userType: 'student' | 'sme', userData: UserData) => void;
  onBack: () => void;
}

const previewBackdrop = `relative isolate flex min-h-screen items-center justify-center bg-nest-cream bg-nest-liquid p-4 text-nest-ink ${glassFields}`;
const entryCard = glassPanel;

export function LoginPage({ initialRole, onLogin, onBack }: LoginPageProps) {
  const [userType, setUserType] = useState<'student' | 'sme' | null>(initialRole);
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    university: '',
    major: '',
    year: 'First Year',
    phone: '',
    company: '',
    companySize: '',
    industry: '',
    location: '',
    website: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userType) {
      const userData: UserData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        university: formData.university,
        major: formData.major,
        year: formData.year,
        company: formData.company,
        companySize: formData.companySize,
        industry: formData.industry,
        location: formData.location,
        website: formData.website
      };
      onLogin(userType, userData);
    }
  };

  // Selection Screen
  if (!userType) {
    return (
      <div className={previewBackdrop}>
        <GlassAtmosphere />
        <div className="max-w-6xl w-full">
          <button
            onClick={onBack}
            className="mb-6 flex min-h-11 items-center gap-2 text-nest-muted hover:text-nest-ink"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>

          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <SkillNestBrand />
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">Choose a SkillNest preview</h1>
            <p className="mt-2 text-nest-muted">Try the student or business workspace with sample data.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Student Card */}
            <button
              onClick={() => setUserType('student')}
              className={`${entryCard} ${glassLift} p-5 text-left sm:p-8`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-white bg-nest-lilac bg-nest-surface shadow-nest-lens">
                  <GraduationCap aria-hidden="true" className="size-8 text-nest-plum" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Student</h2>
                  <p className="text-sm text-gray-500">Find Internships</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                Access micro-internships, gain experience, and earn while you learn
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700">Browse sample internship listings</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center">
                    <span className="text-blue-600 font-bold">₹</span>
                  </div>
                  <span className="text-gray-700">Compare stipends and project durations</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700">See sample completion certificates</span>
                </div>
              </div>
            </button>

            {/* SME Card */}
            <button
              onClick={() => setUserType('sme')}
              className={`${entryCard} ${glassLift} p-5 text-left sm:p-8`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-white bg-nest-jade bg-nest-surface shadow-nest-lens">
                  <Building2 aria-hidden="true" className="size-8 text-nest-patina" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">SME/Business</h2>
                  <p className="text-sm text-gray-500">Hire Talent</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                Post opportunities, hire talented students, and grow your business
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-green-50 rounded flex items-center justify-center">
                    <Users className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Access skilled first-year students</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-green-50 rounded flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Post unlimited opportunities</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-green-50 rounded flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Manage applications easily</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Login/Signup Form
  const isStudent = userType === 'student';

  return (
    <div className={previewBackdrop}>
      <GlassAtmosphere />
      <div className={`w-full ${isSignup ? 'max-w-4xl' : 'max-w-md'}`}>
        <button
          onClick={() => setUserType(null)}
          className="mb-6 flex min-h-11 items-center gap-2 text-nest-muted hover:text-nest-ink"
        >
          <ArrowLeft className="w-5 h-5" />
          Change user type
        </button>

        <div className={`${entryCard} p-5 sm:p-8`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mb-4 flex justify-center"><SkillNestBrand /></div>
            <h1 className="mb-2 font-display text-2xl font-extrabold">
              {isStudent ? 'Student preview' : 'Business preview'}
            </h1>
            <p className="text-gray-600">
              Use sample details only. This preview doesn’t authenticate or save accounts.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* STUDENT SIGNUP FORM */}
            {isSignup && isStudent && (
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Priya Sharma"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="student@university.ac.in"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">University *</label>
                  <input
                    type="text"
                    required
                    value={formData.university}
                    onChange={(e) => setFormData({...formData, university: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="IIT Delhi"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Major/Course *</label>
                  <input
                    type="text"
                    required
                    value={formData.major}
                    onChange={(e) => setFormData({...formData, major: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Computer Science"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Year *</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({...formData, year: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option>First Year</option>
                    <option>Second Year</option>
                    <option>Third Year</option>
                    <option>Fourth Year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Password *</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Create a strong password"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SME SIGNUP FORM */}
            {isSignup && !isStudent && (
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Contact Person Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Rajesh Kumar"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Business Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="contact@company.in"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Tech Solutions Pvt Ltd"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Industry *</label>
                  <input
                    type="text"
                    required
                    value={formData.industry}
                    onChange={(e) => setFormData({...formData, industry: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="IT Services, E-commerce, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Company Size *</label>
                  <select
                    value={formData.companySize}
                    onChange={(e) => setFormData({...formData, companySize: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    required
                  >
                    <option value="">Select size</option>
                    <option>1-10 employees</option>
                    <option>11-50 employees</option>
                    <option>51-200 employees</option>
                    <option>200+ employees</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Location *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Bengaluru, Mumbai, etc."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Website (Optional)</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="url"
                      value={formData.website}
                      onChange={(e) => setFormData({...formData, website: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="https://company.com"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Password *</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Create a strong password"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* LOGIN FORM (Both Student and SME) */}
            {!isSignup && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${isStudent ? 'focus:ring-blue-500' : 'focus:ring-green-500'}`}
                      placeholder={isStudent ? "student@university.ac.in" : "contact@company.in"}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${isStudent ? 'focus:ring-blue-500' : 'focus:ring-green-500'}`}
                      placeholder="Enter your password"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className={`w-full rounded-full py-3 font-semibold text-white motion-safe:transition-[filter] hover:brightness-110 ${isStudent ? 'bg-nest-plum bg-nest-pill shadow-nest-pill' : 'bg-nest-patina'}`}
            >
              {isSignup ? 'Open preview with these details' : 'Enter preview'}
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignup(!isSignup)}
              className={`min-h-11 ${isStudent ? 'text-nest-plum' : 'text-nest-patina'} hover:underline text-sm font-medium`}
            >
              {isSignup ? 'Use the short form instead' : 'Enter sample profile details'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
