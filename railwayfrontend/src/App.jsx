// App.jsx (clean version with index.js)
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { PublicLayout, DashboardLayout } from './components/layout/Layouts'
import VideoManagement from './components/admin/VideoManagement';

// IMPORT THE MISSING PAGES FOR MOCK TEST
import TestAttempt from './pages/TestAttempt'
import TestResult from './pages/TestResult'

import {
  // Public pages
  HomePage,
  FeaturesPage,
  ExamsPage,
  LoginPage,
  RegisterPage,
  // Protected pages
  DashboardPage,
  StudyMaterialsPage,
  MockTestsPage,
  ProgressPage,
  ProfilePage,
  AchievementsPage,
  NotFoundPage,
  BookmarksPage,
  VideosPage,
  SettingsPage
} from './pages'

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/exams" element={<ExamsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* Protected Routes */}
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/study-materials" element={<StudyMaterialsPage />} />
              <Route path="/mock-tests" element={<MockTestsPage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/bookmarks" element={<BookmarksPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/admin/videos" element={<VideoManagement />} />

              {/* Mock Test Routes - FIXES THE 404 ERROR */}
              <Route path="/test-attempt/:id" element={<TestAttempt />} />
              <Route path="/test-result/:id" element={<TestResult />} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </AuthProvider>
  )
}