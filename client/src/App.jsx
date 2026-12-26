import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import DashboardPage from './pages/DashboardPage';
import LearnPage from './pages/LearnPage';
import CourseDetailPage from './pages/CourseDetailPage';
import AssessmentsPage from './pages/AssessmentsPage';
import TakeAssessmentPage from './pages/TakeAssessmentPage';
import AptitudePage from './pages/AptitudePage';
import CareersPage from './pages/CareersPage';
import RoadmapPage from './pages/RoadmapPage';
import MentorPage from './pages/MentorPage';
import SkillGapPage from './pages/SkillGapPage';
import ProjectsPage from './pages/ProjectsPage';
import ResourcesPage from './pages/ResourcesPage';
import InterviewPrepPage from './pages/InterviewPrepPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import WeeklyReportPage from './pages/WeeklyReportPage';

function WithLayout({ children }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/dashboard" element={<WithLayout><DashboardPage /></WithLayout>} />
          <Route path="/profile" element={<WithLayout><ProfilePage /></WithLayout>} />
          <Route path="/learn" element={<WithLayout><LearnPage /></WithLayout>} />
          <Route path="/learn/:slug" element={<WithLayout><CourseDetailPage /></WithLayout>} />
          <Route path="/assessments" element={<WithLayout><AssessmentsPage /></WithLayout>} />
          <Route path="/assessments/:slug" element={<WithLayout><TakeAssessmentPage /></WithLayout>} />
          <Route path="/aptitude" element={<WithLayout><AptitudePage /></WithLayout>} />
          <Route path="/careers" element={<WithLayout><CareersPage /></WithLayout>} />
          <Route path="/roadmap" element={<WithLayout><RoadmapPage /></WithLayout>} />
          <Route path="/mentor" element={<WithLayout><MentorPage /></WithLayout>} />
          <Route path="/skill-gap" element={<WithLayout><SkillGapPage /></WithLayout>} />
          <Route path="/projects" element={<WithLayout><ProjectsPage /></WithLayout>} />
          <Route path="/resources" element={<WithLayout><ResourcesPage /></WithLayout>} />
          <Route path="/interview-prep" element={<WithLayout><InterviewPrepPage /></WithLayout>} />
          <Route path="/resume" element={<WithLayout><ResumeBuilderPage /></WithLayout>} />
          <Route path="/weekly-report" element={<WithLayout><WeeklyReportPage /></WithLayout>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
