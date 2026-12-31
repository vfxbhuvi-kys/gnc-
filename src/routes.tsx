import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { RequireAuth } from './components/RequireAuth';
import { AttendancePage } from './pages/family/AttendancePage';
import { BacklogsPage } from './pages/family/BacklogsPage';
import { ComplaintPage } from './pages/family/ComplaintPage';
import { DashboardPage } from './pages/family/DashboardPage';
import { MarksPage } from './pages/family/MarksPage';
import { MeetingPage } from './pages/family/MeetingPage';
import { MessagesPage } from './pages/family/MessagesPage';
import { ProfilePage } from './pages/family/ProfilePage';
import { TimetablePage } from './pages/family/TimetablePage';
import { AchievementsPage } from './pages/public/AchievementsPage';
import { AdmissionsPage } from './pages/public/AdmissionsPage';
import { AssistantPage } from './pages/public/AssistantPage';
import { ContactPage } from './pages/public/ContactPage';
import { DepartmentsPage } from './pages/public/DepartmentsPage';
import { EventsPage } from './pages/public/EventsPage';
import { GalleryPage } from './pages/public/GalleryPage';
import { HomePage } from './pages/public/HomePage';
import { ResultsPage } from './pages/public/ResultsPage';
import { SignInPage } from './pages/public/SignInPage';
import { WelcomePage } from './pages/public/WelcomePage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/:language">
        <Route index element={<WelcomePage />} />
        <Route path="sign-in" element={<SignInPage />} />
        <Route path="assistant" element={<AssistantPage />} />
        <Route element={<Layout />}>
          <Route path="home" element={<HomePage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="admissions" element={<AdmissionsPage />} />
          <Route path="departments" element={<DepartmentsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="results" element={<ResultsPage />} />

          <Route element={<RequireAuth />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="marks" element={<MarksPage />} />
            <Route path="backlogs" element={<BacklogsPage />} />
            <Route path="timetable" element={<TimetablePage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="complaint" element={<ComplaintPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="meeting" element={<MeetingPage />} />
          </Route>

          <Route path="*" element={<Navigate to=".." relative="path" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
