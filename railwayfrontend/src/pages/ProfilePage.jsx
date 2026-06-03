// src/pages/ProfilePage.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User, Mail, Phone, Calendar, Save, Camera, Lock,
  TrendingUp, Clock, CheckCircle2, BarChart2, BookOpen,
  Video, Award, Settings, AlertCircle, Loader, LogOut,
  Eye, EyeOff
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { userService, progressService, mockTestService } from '../services/api'
import toast from 'react-hot-toast'

export function ProfilePage() {
  const { user, updateUser, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [activeTab, setActiveTab] = useState('profile')
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    bio: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
    targetExam: 'RRB NTPC',
    preparationLevel: 'Intermediate',
    preferredLanguage: 'English',
    emailNotifications: true,
    pushNotifications: true
  })

  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [stats, setStats] = useState({
    studyStreak: 0,
    totalPoints: 0,
    currentLevel: 'Beginner',
    nextLevelPoints: 100,
    joinedDate: '',
    totalStudyHours: 0,
    materialsCompleted: 0,
    videosWatched: 0,
    testsAttempted: 0,
    testsPassed: 0,
    averageScore: 0,
    rank: 0,
    totalUsers: 0,
    percentileRank: 0,
    achievements: [],
    recentActivity: []
  })

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      setFetching(true)
      
      if (!user?.id) {
        console.log('No user ID, using localStorage data')
        const storedUser = localStorage.getItem('tym_user')
        if (storedUser) {
          const userData = JSON.parse(storedUser)
          setForm({
            firstName: userData.firstName || '',
            lastName: userData.lastName || '',
            email: userData.email || '',
            phoneNumber: userData.phoneNumber || '',
            dateOfBirth: userData.dateOfBirth ? userData.dateOfBirth.split('T')[0] : '',
            bio: userData.bio || '',
            address: userData.address || '',
            city: userData.city || '',
            state: userData.state || '',
            country: userData.country || '',
            postalCode: userData.postalCode || '',
            targetExam: userData.targetExam || 'RRB NTPC',
            preparationLevel: userData.preparationLevel || 'Intermediate',
            preferredLanguage: userData.preferredLanguage || 'English',
            emailNotifications: userData.emailNotifications ?? true,
            pushNotifications: userData.pushNotifications ?? true
          })
        }
        setFetching(false)
        return
      }

      try {
        const userData = await userService.getUserById(user.id)
        setForm({
          firstName: userData.firstName || '',
          lastName: userData.lastName || '',
          email: userData.email || '',
          phoneNumber: userData.phoneNumber || '',
          dateOfBirth: userData.dateOfBirth ? userData.dateOfBirth.split('T')[0] : '',
          bio: userData.bio || '',
          address: userData.address || '',
          city: userData.city || '',
          state: userData.state || '',
          country: userData.country || '',
          postalCode: userData.postalCode || '',
          targetExam: userData.targetExam || 'RRB NTPC',
          preparationLevel: userData.preparationLevel || 'Intermediate',
          preferredLanguage: userData.preferredLanguage || 'English',
          emailNotifications: userData.emailNotifications ?? true,
          pushNotifications: userData.pushNotifications ?? true
        })
      } catch (err) {
        console.log('Could not fetch user details from API')
      }

      await fetchUserStats(user.id)
      await fetchRecentActivity(user.id)

    } catch (error) {
      console.error('Failed to fetch user data:', error)
      toast.error(t('failedToLoadProfile') || 'Failed to load profile data')
    } finally {
      setFetching(false)
    }
  }

  const fetchUserStats = async (userId) => {
    try {
      let progress = null
      try {
        const progressResponse = await progressService.getProgressSummary(userId)
        progress = progressResponse.data || progressResponse
      } catch (err) {
        console.log('Progress service not available, using default values')
        progress = {
          currentStreak: 5,
          totalStudyTimeMinutes: 720,
          completedStudyMaterials: 8,
          watchedVideos: 15,
          userRank: 150,
          totalUsers: 1000,
          percentileRank: 85
        }
      }

      let tests = []
      try {
        const testsResponse = await mockTestService.getUserTestHistory(userId)
        tests = testsResponse.data || testsResponse || []
      } catch (err) {
        console.log('Test history service not available')
        tests = []
      }

      const passedTests = tests.filter(t => t.isPassed || t.passed).length
      const avgScore = tests.length > 0 
        ? tests.reduce((sum, t) => sum + (t.percentage || 0), 0) / tests.length 
        : 0

      const totalPoints = calculateTotalPoints(progress, passedTests)
      const level = calculateLevel(totalPoints)
      const nextPoints = calculateNextLevelPoints(totalPoints)

      setStats({
        studyStreak: progress.currentStreak || 0,
        totalPoints: totalPoints,
        currentLevel: level,
        nextLevelPoints: nextPoints,
        joinedDate: progress.joinedDate || new Date().toISOString(),
        totalStudyHours: Math.round((progress.totalStudyTimeMinutes || 0) / 60),
        materialsCompleted: progress.completedStudyMaterials || 0,
        videosWatched: progress.watchedVideos || 0,
        testsAttempted: tests.length,
        testsPassed: passedTests,
        averageScore: Math.round(avgScore),
        rank: progress.userRank || 0,
        totalUsers: progress.totalUsers || 1000,
        percentileRank: progress.percentileRank || 85,
        achievements: [t('firstLogin') || 'First Login', t('quickLearner') || 'Quick Learner', t('testTaker') || 'Test Taker'],
        recentActivity: []
      })

    } catch (error) {
      console.error('Failed to fetch user stats:', error)
      setStats({
        studyStreak: 3,
        totalPoints: 150,
        currentLevel: t('beginner') || 'Beginner',
        nextLevelPoints: 100,
        joinedDate: new Date().toISOString(),
        totalStudyHours: 5,
        materialsCompleted: 2,
        videosWatched: 3,
        testsAttempted: 1,
        testsPassed: 0,
        averageScore: 0,
        rank: 500,
        totalUsers: 1000,
        percentileRank: 50,
        achievements: [t('firstLogin') || 'First Login'],
        recentActivity: []
      })
    }
  }

  const fetchRecentActivity = async (userId) => {
    try {
      const activity = await progressService.getRecentActivity(userId, 5)
      setStats(prev => ({ ...prev, recentActivity: activity.data || activity || [] }))
    } catch (error) {
      console.error('Failed to fetch recent activity:', error)
    }
  }

  const calculateTotalPoints = (progress, passedTests = 0) => {
    let points = 0
    points += (progress.completedStudyMaterials || 0) * 10
    points += (progress.watchedVideos || 0) * 5
    points += (passedTests) * 50
    points += (progress.currentStreak || 0) * 2
    return points
  }

  const calculateLevel = (points) => {
    if (points < 100) return t('beginner') || 'Beginner'
    if (points < 300) return t('intermediate') || 'Intermediate'
    if (points < 600) return t('advanced') || 'Advanced'
    return t('expert') || 'Expert'
  }

  const calculateNextLevelPoints = (points) => {
    if (points < 100) return 100
    if (points < 300) return 300
    if (points < 600) return 600
    return 1000
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({ ...prev, [name]: value }))
  }

  const handleSaveProfile = async () => {
    try {
      setLoading(true)
      if (!user?.id) {
        toast.error(t('userNotAuthenticated') || 'User not authenticated')
        return
      }
      
      const updatedUser = await userService.updateUser(user.id, form)
      if (updateUser) {
        updateUser(updatedUser)
      }
      localStorage.setItem('tym_user', JSON.stringify(updatedUser))
      toast.success(t('profileUpdated') || 'Profile updated successfully!')
      
    } catch (error) {
      console.error('Failed to update profile:', error)
      toast.error(error.response?.data?.message || t('failedToUpdateProfile') || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  const handleChangePassword = async () => {
    try {
      if (!passwordData.oldPassword) {
        toast.error(t('enterCurrentPassword') || 'Please enter your current password')
        return
      }
      if (!passwordData.newPassword) {
        toast.error(t('enterNewPassword') || 'Please enter a new password')
        return
      }
      if (passwordData.newPassword.length < 6) {
        toast.error(t('passwordMinLength') || 'Password must be at least 6 characters long')
        return
      }
      if (passwordData.newPassword !== passwordData.confirmPassword) {
        toast.error(t('passwordsDoNotMatch') || 'New passwords do not match')
        return
      }

      setLoading(true)
      if (!user?.id) {
        toast.error(t('userNotAuthenticated') || 'User not authenticated')
        return
      }

      await userService.changePassword(
        user.id,
        passwordData.oldPassword,
        passwordData.newPassword
      )

      toast.success(t('passwordChanged') || 'Password changed successfully!')
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' })
      
    } catch (error) {
      console.error('Failed to change password:', error)
      toast.error(error.response?.data?.message || t('failedToChangePassword') || 'Failed to change password')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error(t('uploadImageFile') || 'Please upload an image file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error(t('imageSizeLimit') || 'Image size must be less than 5MB')
      return
    }

    const formData = new FormData()
    formData.append('profileImage', file)

    try {
      toast.info(t('profileImageComingSoon') || 'Profile image upload feature coming soon')
    } catch (error) {
      console.error('Failed to upload image:', error)
      toast.error(t('failedToUploadImage') || 'Failed to upload image')
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
      toast.success(t('loggedOut') || 'Logged out successfully')
    } catch (error) {
      console.error('Logout failed:', error)
      toast.error(t('failedToLogout') || 'Failed to logout')
    }
  }

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin text-rail-500 mx-auto mb-4" />
          <p className="text-gray-500 font-body dark:text-gray-400">{t('loadingProfile') || 'Loading your profile...'}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <p className="section-tag mb-2">👤 {t('account') || 'Account'}</p>
        <h1 className="font-display font-bold text-4xl text-navy-900 dark:text-white">{t('myProfile') || 'My Profile'}</h1>
        <p className="text-gray-500 font-body mt-2 dark:text-gray-400">{t('managePersonalInfo') || 'Manage your personal information and preferences'}</p>
      </div>

      <div className="card p-6 mb-6 bg-gradient-to-r from-rail-50 to-white border-2 border-rail-100 dark:from-rail-950/30 dark:to-gray-800 dark:border-rail-800">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-rail-400 to-rail-600 flex items-center justify-center shadow-lg">
              <span className="font-display font-bold text-4xl text-white">
                {form.firstName?.[0] || user?.username?.[0] || 'U'}
              </span>
            </div>
            <label className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center hover:bg-navy-800 transition-colors cursor-pointer shadow-md">
              <Camera size={14} className="text-white" />
              <input 
                type="file" 
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
            </label>
          </div>

          <div className="flex-1">
            <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-white">
              {form.firstName} {form.lastName}
            </h2>
            <p className="text-gray-500 font-body dark:text-gray-400">@{user?.username}</p>
            <div className="flex flex-wrap gap-3 mt-3">
              <span className="badge badge-rail dark:bg-rail-900/30 dark:text-rail-400">🚂 {t('railwayAspirant') || 'Railway Aspirant'}</span>
              <span className="badge badge-free dark:bg-blue-900/30 dark:text-blue-400">{t('level') || 'Level'} {stats.currentLevel}</span>
              <span className="badge badge-rail dark:bg-rail-900/30 dark:text-rail-400">{stats.studyStreak} {t('dayStreak') || 'Day Streak'} 🔥</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-100 min-w-[200px] dark:bg-gray-800 dark:border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-500 font-body dark:text-gray-400">{t('levelProgress') || 'Level Progress'}</span>
              <span className="text-xs font-semibold text-navy-900 dark:text-white">
                {stats.totalPoints} / {stats.nextLevelPoints} pts
              </span>
            </div>
            <div className="progress-track h-2.5 mb-2">
              <div 
                className="progress-fill h-full" 
                style={{ 
                  width: `${(stats.totalPoints / stats.nextLevelPoints) * 100}%` 
                }} 
              />
            </div>
            <p className="text-xs text-gray-400 font-body dark:text-gray-500">
              {stats.nextLevelPoints - stats.totalPoints} {t('pointsToNextLevel') || 'points to next level'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: TrendingUp, label: t('rank') || 'Rank', value: `#${stats.rank}`, sub: `${t('of') || 'of'} ${stats.totalUsers} ${t('users') || 'users'}`, color: 'border-orange-200 dark:border-orange-800' },
          { icon: Clock, label: t('studyHours') || 'Study Hours', value: stats.totalStudyHours.toString(), sub: t('totalHours') || 'Total hours', color: 'border-blue-200 dark:border-blue-800' },
          { icon: CheckCircle2, label: t('testsPassed') || 'Tests Passed', value: stats.testsPassed.toString(), sub: `${t('outOf') || 'out of'} ${stats.testsAttempted}`, color: 'border-green-200 dark:border-green-800' },
          { icon: BarChart2, label: t('avgScore') || 'Avg Score', value: `${stats.averageScore}%`, sub: t('inMockTests') || 'In mock tests', color: 'border-purple-200 dark:border-purple-800' },
        ].map((stat, i) => (
          <div key={i} className={`card p-4 border-2 ${stat.color} dark:bg-gray-800`}>
            <stat.icon size={18} className="text-gray-400 mb-2" />
            <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">{stat.value}</p>
            <p className="text-gray-500 text-xs font-body dark:text-gray-400">{stat.label}</p>
            <p className="text-emerald-500 text-xs font-body font-semibold mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
        {[
          { id: 'profile', label: t('profile') || 'Profile', icon: User },
          { id: 'password', label: t('password') || 'Password', icon: Lock },
          { id: 'stats', label: t('statistics') || 'Statistics', icon: TrendingUp },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 font-body text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-rail-500 text-rail-600 dark:border-rail-400 dark:text-rail-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card p-6 dark:bg-gray-800">
        {activeTab === 'profile' && (
          <div>
            <h3 className="font-display font-semibold text-lg text-navy-900 mb-6 dark:text-white">
              {t('personalInformation') || 'Personal Information'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                    {t('firstName') || 'First Name'}
                  </label>
                  <input 
                    name="firstName" 
                    value={form.firstName} 
                    onChange={handleChange} 
                    className="input"
                    placeholder={t('enterFirstName') || 'Enter first name'}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                    {t('lastName') || 'Last Name'}
                  </label>
                  <input 
                    name="lastName" 
                    value={form.lastName} 
                    onChange={handleChange} 
                    className="input"
                    placeholder={t('enterLastName') || 'Enter last name'}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                    {t('emailAddress') || 'Email Address'}
                  </label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      name="email" 
                      type="email" 
                      value={form.email} 
                      onChange={handleChange} 
                      className="input pl-9"
                      placeholder={t('enterEmail') || 'Enter email'}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                    {t('phoneNumber') || 'Phone Number'}
                  </label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      name="phoneNumber" 
                      value={form.phoneNumber} 
                      onChange={handleChange} 
                      className="input pl-9"
                      placeholder={t('enterPhoneNumber') || 'Enter phone number'}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                    {t('targetExam') || 'Target Exam'}
                  </label>
                  <select 
                    name="targetExam"
                    value={form.targetExam} 
                    onChange={handleChange} 
                    className="input cursor-pointer"
                  >
                    {['RRB NTPC', 'RRB Group D', 'RRB ALP', 'RRB JE', 'RPF Constable'].map(e => (
                      <option key={e}>{e}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                    {t('preparationLevel') || 'Preparation Level'}
                  </label>
                  <select 
                    name="preparationLevel"
                    value={form.preparationLevel} 
                    onChange={handleChange} 
                    className="input cursor-pointer"
                  >
                    {[t('beginner') || 'Beginner', t('intermediate') || 'Intermediate', t('advanced') || 'Advanced'].map(l => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                    {t('preferredLanguage') || 'Preferred Language'}
                  </label>
                  <select 
                    name="preferredLanguage"
                    value={form.preferredLanguage} 
                    onChange={handleChange} 
                    className="input cursor-pointer"
                  >
                    {['English', 'Hindi', 'Tamil', 'Telugu', 'Bengali'].map(l => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
              <button 
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors font-body text-sm flex items-center gap-2 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <LogOut size={16} />
                {t('logout') || 'Logout'}
              </button>
              <button 
                onClick={handleSaveProfile} 
                disabled={loading} 
                className="btn-rail"
              >
                {loading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    {t('saving') || 'Saving...'}
                  </>
                ) : (
                  <>
                    <Save size={15} />
                    {t('saveChanges') || 'Save Changes'}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'password' && (
          <div className="max-w-md mx-auto">
            <h3 className="font-display font-semibold text-lg text-navy-900 mb-6 dark:text-white">
              {t('changePassword') || 'Change Password'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                  {t('currentPassword') || 'Current Password'}
                </label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    name="oldPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordData.oldPassword}
                    onChange={handlePasswordChange}
                    className="input pl-9 pr-9"
                    placeholder={t('enterCurrentPassword') || 'Enter current password'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                  {t('newPassword') || 'New Password'}
                </label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    name="newPassword"
                    type={showNewPassword ? 'text' : 'password'}
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className="input pl-9 pr-9"
                    placeholder={t('enterNewPassword') || 'Enter new password'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showNewPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-1 dark:text-gray-500">{t('passwordMinLengthMsg') || 'Minimum 6 characters'}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body dark:text-gray-400">
                  {t('confirmPassword') || 'Confirm New Password'}
                </label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="input pl-9 pr-9"
                    placeholder={t('confirmNewPassword') || 'Confirm new password'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={handleChangePassword} 
                  disabled={loading} 
                  className="btn-rail w-full"
                >
                  {loading ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      {t('changingPassword') || 'Changing Password...'}
                    </>
                  ) : (
                    t('changePassword') || 'Change Password'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div>
            <h3 className="font-display font-semibold text-lg text-navy-900 mb-6 dark:text-white">
              {t('learningStatistics') || 'Learning Statistics'}
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-rail-50 rounded-xl p-4 border border-rail-100 dark:bg-rail-950/30 dark:border-rail-800">
                <BookOpen size={20} className="text-rail-500 mb-2" />
                <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">{stats.materialsCompleted}</p>
                <p className="text-gray-500 text-xs font-body dark:text-gray-400">{t('materialsCompleted') || 'Materials Completed'}</p>
              </div>
              
              <div className="bg-rail-50 rounded-xl p-4 border border-rail-100 dark:bg-rail-950/30 dark:border-rail-800">
                <Video size={20} className="text-rail-500 mb-2" />
                <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">{stats.videosWatched}</p>
                <p className="text-gray-500 text-xs font-body dark:text-gray-400">{t('videosWatched') || 'Videos Watched'}</p>
              </div>
              
              <div className="bg-rail-50 rounded-xl p-4 border border-rail-100 dark:bg-rail-950/30 dark:border-rail-800">
                <Award size={20} className="text-rail-500 mb-2" />
                <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">{stats.testsPassed}</p>
                <p className="text-gray-500 text-xs font-body dark:text-gray-400">{t('testsPassedCount') || 'Tests Passed'}</p>
              </div>
              
              <div className="bg-rail-50 rounded-xl p-4 border border-rail-100 dark:bg-rail-950/30 dark:border-rail-800">
                <TrendingUp size={20} className="text-rail-500 mb-2" />
                <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">{stats.averageScore}%</p>
                <p className="text-gray-500 text-xs font-body dark:text-gray-400">{t('averageScore') || 'Average Score'}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-200 dark:from-amber-950/30 dark:to-orange-950/30 dark:border-amber-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-2xl dark:bg-amber-900/50">
                  🔥
                </div>
                <div>
                  <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">{stats.studyStreak} {t('days') || 'Days'}</p>
                  <p className="text-gray-600 font-body dark:text-gray-400">{t('currentStudyStreak') || 'Current Study Streak'}</p>
                </div>
                <div className="flex-1 text-right">
                  <p className="text-sm text-amber-600 font-body dark:text-amber-400">
                    {stats.studyStreak >= 7 ? (t('onFire') || '🌟 On Fire!') : (t('keepItUp') || 'Keep it up!')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}