import { User, Building2, LogOut, BookOpen, BarChart3 } from 'lucide-react';
import { SkillNestBrand } from './skillnest-brand';

export type WorkspaceView = 'browse' | 'student' | 'sme' | 'courses' | 'insights';

interface HeaderProps {
  currentView: WorkspaceView;
  onNavigate: (view: WorkspaceView) => void;
  onLogout: () => void;
  userType: 'student' | 'sme' | null;
}

export function Header({ currentView, onNavigate, onLogout, userType }: HeaderProps) {
  return (
    <header className="relative z-10 px-3 py-2 sm:sticky sm:top-0 sm:px-5">
      <div className="mx-auto max-w-7xl rounded-[26px] border border-white/95 bg-nest-cream/85 bg-nest-surface px-3 py-2 shadow-nest-lens backdrop-blur-xl backdrop-saturate-150 lg:rounded-full sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <SkillNestBrand />
          </div>

          <nav aria-label="Workspace navigation" className="flex flex-wrap items-center gap-1 [&_button]:min-h-11 [&_button]:rounded-full [&_button]:text-sm [&_button[aria-current=page]]:bg-nest-pill [&_button[aria-current=page]]:shadow-nest-pill">
            {/* Student Navigation */}
            {userType === 'student' && (
              <>
                <button
                  onClick={() => onNavigate('browse')}
                  aria-current={currentView === 'browse' ? 'page' : undefined}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    currentView === 'browse'
                      ? 'bg-nest-plum text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Browse Internships
                </button>
                <button
                  onClick={() => onNavigate('courses')}
                  aria-current={currentView === 'courses' ? 'page' : undefined}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors ${
                    currentView === 'courses'
                      ? 'bg-nest-plum text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  Courses
                </button>
                <button
                  onClick={() => onNavigate('insights')}
                  aria-current={currentView === 'insights' ? 'page' : undefined}
                  className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${currentView === 'insights' ? 'bg-nest-plum text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  <BarChart3 aria-hidden="true" className="size-4" />
                  Career Insights
                </button>
                <button
                  onClick={() => onNavigate('student')}
                  aria-current={currentView === 'student' ? 'page' : undefined}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors ${
                    currentView === 'student'
                      ? 'bg-nest-plum text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <User className="w-4 h-4" />
                  My Profile
                </button>
              </>
            )}

            {/* SME Navigation */}
            {userType === 'sme' && (
              <>
                <button
                  onClick={() => onNavigate('sme')}
                  aria-current={currentView === 'sme' ? 'page' : undefined}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors ${
                    currentView === 'sme'
                      ? 'bg-nest-plum text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  Dashboard
                </button>
              </>
            )}

            <div className="mx-1 hidden h-7 w-px bg-slate-300 sm:block"></div>
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-lg flex items-center gap-2 font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
