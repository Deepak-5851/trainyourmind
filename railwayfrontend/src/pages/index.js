// pages/index.js

// ==================== PROFILE & PROGRESS PAGES ====================
export { ProgressPage } from './ProgressPage'
export { ProfilePage } from './ProfilePage'
export { AchievementsPage } from './AchievementsPage'
export { BookmarksPage } from './BookmarksPage'
export { SettingsPage } from './SettingsPage'

// ==================== VIDEO & STUDY PAGES ====================
export { VideosPage } from './VideosPage'

// ==================== PUBLIC PAGES ====================
export { default as HomePage } from './HomePage'
export { default as FeaturesPage } from './FeaturesPage'
export { default as ExamsPage } from './ExamsPage'
export { LoginPage, RegisterPage } from './AuthPages'

// ==================== PROTECTED PAGES ====================
export { default as DashboardPage } from './DashboardPage'
export { default as StudyMaterialsPage } from './StudyMaterialsPage'
export { default as MockTestsPage } from './MockTestsPage'

// ==================== MOCK TEST PAGES (FIXES 404 ERROR) ====================
export { default as TestAttempt } from './TestAttempt'
export { default as TestResult } from './TestResult'

// ==================== ERROR PAGES ====================
export { NotFoundPage } from './NotFoundPage'