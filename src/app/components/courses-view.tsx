import { useEffect, useRef, useState } from 'react';
import { BookOpen, Award, TrendingUp, Code, Palette, BarChart, Globe, Video, FileText, Search, Filter, ExternalLink, Bookmark, X, type LucideIcon } from 'lucide-react';
import { GlassHeading, glassLift, glassPanel } from './glass-ui';

export interface Course {
  id: string;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  provider: string;
  url: string;
  skills: string[];
  description: string;
  topics: string[];
  icon: LucideIcon;
  color: string;
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'Learn Web Development',
    category: 'Technical',
    level: 'Beginner',
    provider: 'MDN',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
    skills: ['HTML', 'CSS', 'JavaScript'],
    description: 'Learn the basics of web development and create your first website.',
    topics: ['HTML Structure', 'CSS Styling', 'JavaScript Basics', 'Responsive Design', 'DOM Manipulation'],
    icon: Code,
    color: 'blue'
  },
  {
    id: '2',
    title: 'Digital Marketing Certification Course',
    category: 'Marketing',
    level: 'Beginner',
    provider: 'HubSpot Academy',
    url: 'https://academy.hubspot.com/courses/digital-marketing',
    skills: ['Social Media', 'SEO', 'Content Marketing'],
    description: 'Master the fundamentals of digital marketing and social media strategy.',
    topics: ['Social Media Marketing', 'SEO Basics', 'Content Strategy', 'Email Marketing', 'Analytics'],
    icon: TrendingUp,
    color: 'green'
  },
  {
    id: '3',
    title: 'Beginning Graphic Design',
    category: 'Design',
    level: 'Beginner',
    provider: 'LearnFree (GCFGlobal)',
    url: 'https://edu.gcfglobal.org/en/beginning-graphic-design/',
    skills: ['Typography', 'Color', 'Design Principles'],
    description: 'Learn how typography, color, and layout work together in everyday design.',
    topics: ['Typography', 'Color', 'Layout and Composition', 'Images', 'Branding and Identity'],
    icon: Palette,
    color: 'purple'
  },
  {
    id: '4',
    title: 'Excel Foundations',
    category: 'Technical',
    level: 'Beginner',
    provider: 'LearnFree (GCFGlobal)',
    url: 'https://edu.gcfglobal.org/en/excel/',
    skills: ['Excel', 'Data Analysis', 'Charts'],
    description: 'Master Excel for data analysis, visualization, and business intelligence.',
    topics: ['Formulas & Functions', 'Pivot Tables', 'Data Visualization', 'Conditional Formatting', 'Basic Statistics'],
    icon: BarChart,
    color: 'orange'
  },
  {
    id: '5',
    title: 'CS50’s Introduction to Programming with Python',
    category: 'Technical',
    level: 'Beginner',
    provider: 'Harvard CS50',
    url: 'https://cs50.harvard.edu/python/',
    skills: ['Python', 'Programming', 'Problem Solving'],
    description: 'Start your programming journey with Python, one of the most popular languages.',
    topics: ['Python Syntax', 'Variables & Data Types', 'Control Flow', 'Functions', 'File Handling'],
    icon: Code,
    color: 'blue'
  },
  {
    id: '6',
    title: 'Content Marketing Certification Course',
    category: 'Marketing',
    level: 'Beginner',
    provider: 'HubSpot Academy',
    url: 'https://academy.hubspot.com/courses/content-marketing',
    skills: ['Writing', 'Communication', 'SEO'],
    description: 'Learn to write compelling content for blogs, websites, and marketing materials.',
    topics: ['Writing Fundamentals', 'SEO Writing', 'Storytelling', 'Editing & Proofreading', 'Tone & Voice'],
    icon: FileText,
    color: 'green'
  },
  {
    id: '7',
    title: 'DaVinci Resolve Training',
    category: 'Design',
    level: 'Beginner',
    provider: 'Blackmagic Design',
    url: 'https://www.blackmagicdesign.com/products/davinciresolve/training',
    skills: ['DaVinci Resolve', 'Video Editing', 'Color Grading'],
    description: 'Work through official training videos and practice materials for DaVinci Resolve.',
    topics: ['Editing', 'Color Grading', 'Fairlight Audio', 'Fusion Visual Effects'],
    icon: Video,
    color: 'purple'
  },
  {
    id: '8',
    title: 'Foundations of User Experience (UX) Design',
    category: 'Design',
    level: 'Beginner',
    provider: 'Google on Coursera',
    url: 'https://www.coursera.org/learn/foundations-user-experience-design',
    skills: ['UX Design', 'Design Thinking', 'User-Centred Design'],
    description: 'Explore what UX designers do and the principles behind designing for users.',
    topics: ['UX Roles', 'The Design Process', 'User-Centred Design', 'Accessibility'],
    icon: Palette,
    color: 'purple'
  },
  {
    id: '9',
    title: 'Social Media Marketing Certification Course',
    category: 'Marketing',
    level: 'Beginner',
    provider: 'HubSpot Academy',
    url: 'https://academy.hubspot.com/courses/social-media',
    skills: ['Social Media', 'Content Creation', 'Analytics'],
    description: 'Manage social media accounts effectively and grow your online presence.',
    topics: ['Platform Strategies', 'Content Planning', 'Engagement Tactics', 'Analytics', 'Influencer Marketing'],
    icon: Globe,
    color: 'green'
  },
  {
    id: '10',
    title: 'Learn React',
    category: 'Technical',
    level: 'Intermediate',
    provider: 'React',
    url: 'https://react.dev/learn',
    skills: ['React', 'JavaScript', 'Frontend'],
    description: 'Build modern web applications with React, the most popular JavaScript library.',
    topics: ['Components', 'Props & State', 'Events', 'Effects', 'Managing State'],
    icon: Code,
    color: 'blue'
  },
  {
    id: '11',
    title: 'Improving Communication Skills',
    category: 'Soft Skills',
    level: 'Beginner',
    provider: 'University of Pennsylvania on Coursera',
    url: 'https://www.coursera.org/learn/communication-skills',
    skills: ['Communication', 'Persuasion', 'Negotiation'],
    description: 'Explore how to build trust, listen well, and communicate more effectively at work.',
    topics: ['Building Trust', 'Active Listening', 'Persuasion', 'Effective Communication'],
    icon: FileText,
    color: 'orange'
  },
  {
    id: '12',
    title: 'Customer Service Training',
    category: 'Soft Skills',
    level: 'Beginner',
    provider: 'HubSpot Academy',
    url: 'https://academy.hubspot.com/courses/customer-service',
    skills: ['Communication', 'Problem-solving', 'Empathy'],
    description: 'Master customer service skills and learn to handle difficult situations.',
    topics: ['Communication Techniques', 'Conflict Resolution', 'Customer Psychology', 'Phone Etiquette', 'Complaint Handling'],
    icon: Globe,
    color: 'orange'
  }
];

interface CoursesViewProps {
  savedCourses: string[];
  onToggleSaved: (id: string) => void;
}

export function CourseLink({ course, className }: { course: Course; className: string }) {
  return <a href={course.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${course.title} on ${course.provider} (opens in a new tab)`} className={`${className} inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-center text-sm font-bold`}>Open course <ExternalLink aria-hidden="true" className="size-4 shrink-0" /></a>;
}

export function CoursesView({ savedCourses, onToggleSaved }: CoursesViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (selectedCourse && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selectedCourse]);

  const categories = Array.from(new Set(courses.map(c => c.category)));
  const levels = Array.from(new Set(courses.map(c => c.level)));

  const filteredCourses = courses.filter(course => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel && (!savedOnly || savedCourses.includes(course.id));
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 text-blue-600';
      case 'green': return 'bg-green-100 text-green-600';
      case 'purple': return 'bg-purple-100 text-purple-600';
      case 'orange': return 'bg-orange-100 text-orange-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleViewDetails = (course: Course, trigger: HTMLButtonElement) => {
    dialogTrigger.current = trigger;
    setSelectedCourse(course);
  };

  const handleCloseModal = () => {
    setSelectedCourse(null);
    dialogTrigger.current?.focus();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <GlassHeading icon={BookOpen} title="Learning Courses" description="Build internship skills with courses and tutorials from external providers.">
          <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(value => !value)} className={`mt-4 flex min-h-11 items-center gap-2 rounded-full border border-white/80 px-4 text-sm font-bold ${savedOnly ? 'bg-nest-plum bg-nest-pill text-white shadow-nest-pill' : 'bg-white/75 text-nest-plum shadow-nest-glass'}`}>
            <Bookmark aria-hidden="true" className="size-4" /> Saved courses ({savedCourses.length})
          </button>
      </GlassHeading>

      {/* Info Banner */}
      <div className="mb-8 rounded-[26px] border border-white bg-nest-jade/65 p-5 shadow-nest-glass">
        <div className="flex items-start gap-3">
          <BookOpen aria-hidden="true" className="mt-1 size-5 shrink-0 text-nest-patina" />
          <div>
            <h3 className="mb-1 font-bold text-nest-patina">Learn on the provider’s site</h3>
            <p className="text-sm text-nest-muted">
              Courses open in a new tab. Providers handle access, pricing, progress, and certificates. SkillNest only saves your shortlist for this session.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className={`${glassPanel} mb-6 flex flex-wrap gap-3 p-3 sm:p-4`}>
        <div className="relative min-w-0 flex-[1_1_16rem]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            aria-label="Search courses"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

        <div className="relative min-w-0 flex-[1_1_10rem] sm:grow-0">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white appearance-none"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="relative min-w-0 flex-[1_1_10rem] sm:grow-0">
          <select
            aria-label="Filter by level"
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white appearance-none"
          >
            <option value="all">All Levels</option>
            {levels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-sm text-gray-600">
        {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} found
      </div>

      {/* Courses Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => {
          const Icon = course.icon;
          return (
            <div
              key={course.id}
              className={`${glassPanel} ${glassLift} p-5 sm:p-6`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`grid size-12 place-items-center rounded-2xl border border-white shadow-nest-glass ${getColorClasses(course.color)}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                  {course.level}
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
              <p className="mb-3 text-sm font-semibold text-nest-plum">{course.provider} · {course.category}</p>

              {/* Description */}
              <p className="text-gray-700 text-sm mb-4">{course.description}</p>

              {/* Skills */}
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

              {/* Topics */}
              <div className="border-t pt-4">
                <p className="mb-2 text-sm font-semibold text-gray-700">What you'll learn:</p>
                <ul className="space-y-1">
                  {course.topics.slice(0, 3).map((topic, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                  {course.topics.length > 3 && (
                    <li className="text-sm text-nest-muted">
                      +{course.topics.length - 3} more topics
                    </li>
                  )}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                <CourseLink course={course} className="flex-1 bg-nest-plum bg-nest-pill text-white hover:brightness-110" />
                <button type="button" onClick={e => handleViewDetails(course, e.currentTarget)} aria-label={`Details for ${course.title}`} className="min-h-11 rounded-xl border border-nest-plum/20 px-3 text-sm font-bold text-nest-plum">Details</button>
                <button type="button" onClick={() => onToggleSaved(course.id)} aria-label={`Save ${course.title}`} aria-pressed={savedCourses.includes(course.id)} className={`grid size-11 place-items-center rounded-xl border border-nest-plum/20 ${savedCourses.includes(course.id) ? 'bg-nest-plum text-white' : 'text-nest-plum'}`}>
                  <Bookmark aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <p className="mb-4 text-nest-muted">{savedOnly && savedCourses.length === 0 ? 'No saved courses yet.' : 'No courses match your filters.'}</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedLevel('all');
              setSavedOnly(false);
            }}
            className="min-h-11 text-nest-plum hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Course Detail Modal */}
      {selectedCourse && (
        <dialog ref={dialogRef} onClose={handleCloseModal} aria-labelledby="provider-course-title" className="m-auto max-h-[88dvh] w-11/12 max-w-2xl overflow-y-auto rounded-[28px] border border-white bg-nest-cream bg-nest-surface text-nest-ink shadow-nest-lens backdrop:bg-nest-ink/55 backdrop:backdrop-blur-sm">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 ${getColorClasses(selectedCourse.color)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    {(() => {
                      const Icon = selectedCourse.icon;
                      return <Icon className="w-8 h-8" />;
                    })()}
                  </div>
                  <div>
                    <h2 id="provider-course-title" className="mb-2 text-2xl font-bold">{selectedCourse.title}</h2>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-semibold text-nest-plum">{selectedCourse.provider}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(selectedCourse.level)}`}>
                        {selectedCourse.level}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close course details"
                  className="grid size-11 shrink-0 place-items-center rounded-full text-nest-plum hover:bg-nest-lilac"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">About this course</h3>
                <p className="text-gray-700">{selectedCourse.description}</p>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Skills you'll gain</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCourse.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Topics */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">What you'll learn</h3>
                <ul className="space-y-2">
                  {selectedCourse.topics.map((topic, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <CourseLink course={selectedCourse} className="w-full bg-nest-plum bg-nest-pill text-white hover:brightness-110" />
            </div>
        </dialog>
      )}
    </div>
  );
}
