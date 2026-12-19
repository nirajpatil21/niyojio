import { useEffect, useState } from 'react';
import { LandingPage } from './components/landing-page';
import { LoginPage, type UserData } from './components/login-page';
import { Header, type WorkspaceView } from './components/header';
import { BrowseView } from './components/browse-view';
import { datasetInternships } from './internship-dataset';
import { StudentProfile } from './components/student-profile';
import { SmeDashboard } from './components/sme-dashboard';
import { InternshipDetail } from './components/internship-detail';
import { CoursesView } from './components/courses-view';
import { CareerInsights } from './components/career-insights';
import { GlassAtmosphere, glassFields } from './components/glass-ui';
import type { Internship } from './components/browse-view';

type AppState = 'landing' | 'login' | 'app';
type UserType = 'student' | 'sme' | null;

export default function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [userType, setUserType] = useState<UserType>(null);
  const [entryRole, setEntryRole] = useState<UserType>(null);
  const [currentView, setCurrentView] = useState<WorkspaceView>('browse');
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);
  const [appliedInternships, setAppliedInternships] = useState<string[]>([]);
  const [internships, setInternships] = useState<Internship[]>(datasetInternships);
  const [savedCourses, setSavedCourses] = useState<string[]>([]);
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [appState, currentView]);

  const handleGetStarted = () => {
    setEntryRole(null);
    setAppState('login');
  };

  const handleExplore = (role: Exclude<UserType, null>) => {
    setEntryRole(role);
    setAppState('login');
  };

  const handleLogin = (type: 'student' | 'sme', data: UserData) => {
    setUserType(type);
    setUserData(data);
    setAppState('app');
    // Set initial view based on user type
    if (type === 'student') {
      setCurrentView('browse');
    } else {
      setCurrentView('sme'); // SME always starts at dashboard
    }
  };

  const handleBackToLanding = () => {
    setAppState('landing');
    setUserType(null);
  };

  const handleInternshipClick = (internship: Internship) => {
    setSelectedInternship(internship);
  };

  const handleBackToBrowse = () => {
    setSelectedInternship(null);
  };

  const handleApply = (internshipId: string) => {
    setAppliedInternships([...appliedInternships, internshipId]);
    setSelectedInternship(null);
  };

  const handleNavigate = (view: WorkspaceView) => {
    setCurrentView(view);
    setSelectedInternship(null);
  };

  const handleLogout = () => {
    setAppState('landing');
    setUserType(null);
    setUserData(null);
    setCurrentView('browse');
    setSelectedInternship(null);
    setSavedCourses([]);
  };

  const handleAddInternship = (internship: Internship) => {
    setInternships(prev => [internship, ...prev]);
  };

  // Landing Page
  if (appState === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} onExplore={handleExplore} internships={internships} />;
  }

  // Login Page
  if (appState === 'login') {
    return <LoginPage initialRole={entryRole} onLogin={handleLogin} onBack={handleBackToLanding} />;
  }

  // Main App
  return (
    <div className={`relative isolate min-h-screen bg-nest-cream bg-nest-liquid text-nest-ink ${glassFields}`}>
      <GlassAtmosphere />
      <Header currentView={currentView} onNavigate={handleNavigate} onLogout={handleLogout} userType={userType} />
      <p className="mx-auto my-2 w-fit max-w-[calc(100%-2rem)] rounded-full border border-white/90 bg-nest-cream/75 px-4 py-1.5 text-center text-xs font-semibold text-nest-muted shadow-nest-glass backdrop-blur-md">Preview · Changes are not saved after a reload.</p>

      {/* Student Views */}
      {userType === 'student' && (
        <>
          {currentView === 'browse' && !selectedInternship && (
            <BrowseView onInternshipClick={handleInternshipClick} internships={internships} />
          )}

          {currentView === 'browse' && selectedInternship && (
            <InternshipDetail
              internship={selectedInternship}
              onBack={handleBackToBrowse}
              onApply={handleApply}
            />
          )}

          {currentView === 'courses' && (
            <CoursesView
              savedCourses={savedCourses}
              onToggleSaved={id => setSavedCourses(prev => prev.includes(id) ? prev.filter(courseId => courseId !== id) : [...prev, id])}
            />
          )}

          {currentView === 'insights' && <CareerInsights onBrowseCourses={() => handleNavigate('courses')} />}

          {currentView === 'student' && userData && (
            <StudentProfile savedCourses={savedCourses} userData={userData} />
          )}
        </>
      )}

      {/* SME Views */}
      {userType === 'sme' && (
        <>
          {currentView === 'sme' && <SmeDashboard onAddInternship={handleAddInternship} />}
        </>
      )}
    </div>
  );
}
