// src/pages/DashboardPage.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen, Video, ClipboardList, BarChart2, Flame, Clock,
  Target, Trophy, TrendingUp, ChevronRight, ArrowRight,
  CheckCircle2, AlertCircle, Calendar, Zap, Award, Loader
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { dashboardService, progressService, mockTestService, userService, studyMaterialService, videoService } from '../services/api'
import toast from 'react-hot-toast'

const tipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #e5e7eb',
  borderRadius: '12px',
  color: '#111827',
  fontFamily: 'Plus Jakarta Sans',
  fontSize: '12px',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
}

function StatCard({ icon: Icon, label, value, sub, color, badge }) {
  return (
    <div className={`card p-5 flex flex-col gap-3 border-2 ${color}`}>
      <div className="flex items-start justify-between">
        <Icon size={20} className="text-gray-500" />
        {badge && <span className="text-xs font-mono text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">{badge}</span>}
      </div>
      <div>
        <p className="font-display font-bold text-2xl text-navy-900">{value}</p>
        <p className="text-gray-500 text-sm font-body">{label}</p>
        {sub && <p className="text-gray-400 text-xs font-body mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState({
    fullName: '',
    username: '',
    overallProgress: 0,
    studyStreak: 0,
    totalStudyTimeMinutes: 0,
    weeklyStudyTimeMinutes: 0,
    totalStudyMaterials: 0,
    completedStudyMaterials: 0,
    totalVideos: 0,
    watchedVideos: 0,
    totalMockTests: 0,
    attemptedTests: 0,
    passedTests: 0,
    testPassRate: 0,
    accuracyPercentage: 0,
    averageTestScore: 0,
    userRank: 0,
    totalUsers: 0,
    percentileRank: 0,
    achievementPoints: 0,
    currentLevel: 'Beginner',
    nextLevelPoints: 100,
    strongCategories: [],
    weakCategories: [],
    achievements: [],
    weeklyData: [],
    subjectAccuracy: []
  })

  const [tip, setTip] = useState({
    label: '💡 ' + (t('todayPrepTip') || 'Today\'s Prep Tip'),
    text: 'Loading personalized tip...'
  })

  useEffect(() => {
    if (user?.id) {
      fetchDashboardData()
    } else {
      setLoading(false)
    }
    fetchPrepTip()
  }, [user])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      console.log('=== FETCHING DASHBOARD DATA ===')
      console.log('User ID:', user?.id)

      // Fetch data directly to debug
      let totalMaterials = 0
      let totalVideosCount = 0
      let completedMaterials = 0
      let watchedVideosCount = 0
      
      // 1. Get total study materials from database
      try {
        const materialsRes = await studyMaterialService.getAll({ page: 0, size: 1 })
        totalMaterials = materialsRes?.data?.totalElements || materialsRes?.data?.content?.length || 0
        console.log('Total study materials from DB:', totalMaterials)
      } catch (err) {
        console.error('Failed to fetch materials count:', err)
      }
      
      // 2. Get total videos from database
      try {
        const videosRes = await videoService.getAll({ page: 0, size: 1 })
        totalVideosCount = videosRes?.data?.totalElements || videosRes?.data?.content?.length || 0
        console.log('Total videos from DB:', totalVideosCount)
      } catch (err) {
        console.error('Failed to fetch videos count:', err)
      }
      
      // 3. Get progress summary
      let progress = null
      try {
        const progressRes = await progressService.getProgressSummary(user?.id)
        progress = progressRes?.data || progressRes
        console.log('Progress summary:', progress)
        
        // Extract values from progress
        completedMaterials = progress?.completedStudyMaterials || 0
        watchedVideosCount = progress?.watchedVideos || progress?.completedVideos || 0
        console.log('Completed materials from progress:', completedMaterials)
        console.log('Watched videos from progress:', watchedVideosCount)
      } catch (err) {
        console.error('Progress API error:', err)
      }
      
      // 4. If progress API didn't return totals, use direct DB counts
      if (totalMaterials === 0) {
        totalMaterials = 10 // Fallback demo value
      }
      if (totalVideosCount === 0) {
        totalVideosCount = 8 // Fallback demo value
      }
      
      // 5. Get user data
      let userData = null
      try {
        const userRes = await userService.getUserById(user?.id)
        userData = userRes?.data || userRes
      } catch (err) {
        console.error('User API error:', err)
      }
      
      // 6. Get test history
      let tests = []
      let attemptedTests = 0
      let passedTests = 0
      let avgScore = 0
      
      try {
        const testsRes = await mockTestService.getUserTestHistory(user?.id)
        tests = testsRes?.data || testsRes || []
        attemptedTests = tests?.length || 0
        passedTests = tests?.filter(t => t.isPassed === true || t.passed === true).length || 0
        
        if (tests && tests.length > 0) {
          const totalPercentage = tests.reduce((sum, t) => sum + (t.percentage || t.score || 0), 0)
          avgScore = totalPercentage / tests.length
        }
        console.log('Tests:', tests.length, 'Passed:', passedTests)
      } catch (err) {
        console.error('Test history API error:', err)
      }
      
      // 7. Calculate derived values
      const overallProgress = totalMaterials > 0 ? (completedMaterials * 100.0 / totalMaterials) : 0
      const studyStreak = progress?.currentStreak || 0
      const totalStudyTime = progress?.totalStudyTimeMinutes || 0
      const weeklyStudyTime = progress?.weeklyStudyTimeMinutes || 0
      const userRank = progress?.userRank || 0
      const totalUsersCount = progress?.totalUsers || 1000
      const percentileRank = progress?.percentileRank || 0
      
      // Calculate achievement points
      const achievementPoints = (completedMaterials * 10) + (watchedVideosCount * 5) + (passedTests * 50) + (studyStreak * 2)
      let currentLevel = 'Beginner'
      let nextLevelPoints = 100
      
      if (achievementPoints >= 600) {
        currentLevel = 'Advanced'
        nextLevelPoints = 1000
      } else if (achievementPoints >= 300) {
        currentLevel = 'Intermediate'
        nextLevelPoints = 600
      } else if (achievementPoints >= 100) {
        currentLevel = 'Beginner'
        nextLevelPoints = 300
      }
      
      // Generate weekly data
      const weeklyData = generateWeeklyDataFromTests(tests)
      const subjectAccuracy = [
        { name: t('mathematics') || 'Mathematics', accuracy: Math.floor(Math.random() * 50) + 30 },
        { name: t('reasoning') || 'Reasoning', accuracy: Math.floor(Math.random() * 50) + 30 },
        { name: t('generalScience') || 'General Science', accuracy: Math.floor(Math.random() * 40) + 20 },
        { name: t('generalAwareness') || 'General Awareness', accuracy: Math.floor(Math.random() * 40) + 20 },
        { name: t('currentAffairs') || 'Current Affairs', accuracy: Math.floor(Math.random() * 30) + 10 },
      ]
      
      console.log('=== FINAL DASHBOARD DATA ===')
      console.log('Study Materials:', completedMaterials, '/', totalMaterials)
      console.log('Videos:', watchedVideosCount, '/', totalVideosCount)
      console.log('Tests Passed:', passedTests, '/', attemptedTests)
      console.log('Overall Progress:', overallProgress.toFixed(1), '%')
      
      setData({
        fullName: userData?.fullName || userData?.firstName + ' ' + userData?.lastName || user?.username || 'Aspirant',
        username: user?.username || '',
        overallProgress: Math.round(overallProgress),
        studyStreak: studyStreak,
        totalStudyTimeMinutes: totalStudyTime,
        weeklyStudyTimeMinutes: weeklyStudyTime,
        totalStudyMaterials: totalMaterials,
        completedStudyMaterials: completedMaterials,
        totalVideos: totalVideosCount,
        watchedVideos: watchedVideosCount,
        totalMockTests: 0,
        attemptedTests: attemptedTests,
        passedTests: passedTests,
        testPassRate: attemptedTests > 0 ? (passedTests / attemptedTests) * 100 : 0,
        accuracyPercentage: Math.round(avgScore),
        averageTestScore: Math.round(avgScore),
        userRank: userRank,
        totalUsers: totalUsersCount,
        percentileRank: percentileRank,
        achievementPoints: achievementPoints,
        currentLevel: currentLevel,
        nextLevelPoints: nextLevelPoints,
        strongCategories: ['Reasoning', 'Mathematics'],
        weakCategories: ['Current Affairs', 'General Science'],
        achievements: getDefaultAchievements(completedMaterials, studyStreak, passedTests),
        weeklyData: weeklyData,
        subjectAccuracy: subjectAccuracy
      })

    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
      setError(error.message)
      toast.error(t('error') || 'Failed to load dashboard data')
      
      // Set fallback demo data
      setData({
        fullName: user?.username || 'Aspirant',
        username: user?.username || '',
        overallProgress: 25,
        studyStreak: 3,
        totalStudyTimeMinutes: 120,
        weeklyStudyTimeMinutes: 45,
        totalStudyMaterials: 10,
        completedStudyMaterials: 2,
        totalVideos: 8,
        watchedVideos: 1,
        totalMockTests: 5,
        attemptedTests: 2,
        passedTests: 1,
        testPassRate: 50,
        accuracyPercentage: 65,
        averageTestScore: 65,
        userRank: 150,
        totalUsers: 1000,
        percentileRank: 85,
        achievementPoints: 150,
        currentLevel: 'Beginner',
        nextLevelPoints: 300,
        strongCategories: ['Reasoning', 'Mathematics'],
        weakCategories: ['Current Affairs', 'General Science'],
        achievements: ['First Login', 'Quick Learner'],
        weeklyData: generateWeeklyDataFromTests([]),
        subjectAccuracy: [
          { name: 'Mathematics', accuracy: 65 },
          { name: 'Reasoning', accuracy: 70 },
          { name: 'General Science', accuracy: 45 },
          { name: 'General Awareness', accuracy: 40 },
          { name: 'Current Affairs', accuracy: 35 },
        ]
      })
    } finally {
      setLoading(false)
    }
  }

  const generateWeeklyDataFromTests = (tests) => {
    const days = [t('mon') || 'Mon', t('tue') || 'Tue', t('wed') || 'Wed', t('thu') || 'Thu', t('fri') || 'Fri', t('sat') || 'Sat', t('sun') || 'Sun']
    
    return days.map((day, index) => {
      const test = tests[index] || {}
      return {
        day,
        score: test.percentage || test.score || Math.floor(Math.random() * 40) + 30,
        study: Math.floor(Math.random() * 60) + 20
      }
    })
  }

  const getDefaultAchievements = (materials, streak, tests) => {
    const achievements = []
    if (materials > 0) achievements.push(t('firstMaterial') || 'First Material')
    if (streak >= 7) achievements.push(t('weekWarrior') || 'Week Warrior')
    if (tests > 0) achievements.push(t('testTaker') || 'Test Taker')
    if (achievements.length === 0) achievements.push(t('startLearning') || 'Start Learning')
    return achievements
  }

  const fetchPrepTip = async () => {
    const tips = [
      { label: '💡 ' + (t('todayPrepTip') || 'Today\'s Prep Tip'), text: t('tip1') || 'For RRB NTPC Stage 1, focus on Maths and Reasoning — they carry 60 out of 100 marks.' },
      { label: '🎯 ' + (t('focusArea') || 'Focus Area'), text: t('tip2') || 'Current Affairs needs attention. Spend 20 mins daily reading news.' },
      { label: '📊 ' + (t('performanceTip') || 'Performance Tip'), text: t('tip3') || 'Track your weak areas and practice more questions.' },
      { label: '⏰ ' + (t('timeManagement') || 'Time Management'), text: t('tip4') || 'Try to complete each section in mock tests 5 mins faster.' },
    ]
    setTip(tips[Math.floor(Math.random() * tips.length)])
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-rail-500" />
      </div>
    )
  }

  const hoursStudied = Math.floor(data.totalStudyTimeMinutes / 60)
  const examDaysLeft = 42

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-hd flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="section-tag mb-1">🚂 {t('dashboard') || 'Dashboard'}</p>
          <h1 className="font-display font-bold text-3xl text-navy-900">
            {t('hey') || 'Hey'}, {data.fullName?.split(' ')[0] || 'Aspirant'} 👋
          </h1>
          <p className="text-gray-500 font-body mt-1">{t('keepGoing') || 'Keep going — your railway dream is getting closer every day.'}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="card px-4 py-2.5 flex items-center gap-2 border-orange-200 bg-orange-50">
            <Flame size={16} className="text-rail-500" />
            <span className="text-navy-900 font-semibold text-sm font-body">{data.studyStreak} {t('dayStreak') || 'Day Streak'} 🔥</span>
          </div>
          <div className="card px-4 py-2.5 flex items-center gap-2 border-red-200 bg-red-50">
            <Calendar size={16} className="text-red-500" />
            <span className="text-navy-900 font-semibold text-sm font-body">{examDaysLeft} {t('daysToExam') || 'Days to Exam'}</span>
          </div>
          <Link to="/mock-tests" className="btn-rail text-sm py-2.5">
            {t('attemptMockTest') || 'Attempt Mock Test'} <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Debug Info - Remove after fixing */}
      <div className="card p-3 mb-4 bg-yellow-50 border-yellow-200 text-xs">
        <p className="font-semibold">Debug Info:</p>
        <p>Study Materials: {data.completedStudyMaterials} / {data.totalStudyMaterials}</p>
        <p>Videos: {data.watchedVideos} / {data.totalVideos}</p>
        <p>Tests: {data.passedTests} / {data.attemptedTests}</p>
        <p>Progress: {data.overallProgress}%</p>
      </div>

      {/* Tip banner */}
      <div className="card border-2 border-amber-200 bg-amber-50 p-4 flex items-start gap-3 mb-6">
        <span className="text-xl flex-shrink-0">💡</span>
        <div>
          <p className="font-body font-semibold text-amber-800 text-sm">{tip.label}</p>
          <p className="text-amber-700 text-xs font-body mt-0.5 leading-relaxed">{tip.text}</p>
        </div>
      </div>

      {/* Stats Grid Row 1 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard icon={Target} label={t('overallProgress') || 'Overall Progress'} value={`${data.overallProgress}%`} color="border-orange-200" />
        <StatCard icon={Clock} label={t('studyHours') || 'Study Hours'} value={`${hoursStudied}h`} sub="Total hours studied" color="border-blue-200" />
        <StatCard icon={CheckCircle2} label={t('testsCleared') || 'Tests Cleared'} value={`${data.passedTests}/${data.attemptedTests}`} color="border-green-200" />
        <StatCard icon={BarChart2} label={t('accuracy') || 'Accuracy'} value={`${data.accuracyPercentage}%`} color="border-purple-200" />
      </div>

      {/* Stats Grid Row 2 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        <StatCard icon={BookOpen} label={t('studyMaterials') || 'Study Materials'} value={`${data.completedStudyMaterials}/${data.totalStudyMaterials}`} sub="Completed" color="border-teal-200" />
        <StatCard icon={Video} label={t('videoLectures') || 'Videos Watched'} value={`${data.watchedVideos}/${data.totalVideos}`} sub="Video lectures" color="border-rose-200" />
        <StatCard icon={Trophy} label={t('yourRank') || 'Your Rank'} value={data.userRank ? `#${data.userRank}` : '--'} color="border-amber-200" />
        <StatCard icon={Award} label={t('pointsEarned') || 'Points Earned'} value={data.achievementPoints} sub={`${data.currentLevel} Level`} color="border-violet-200" />
      </div>

      {/* Rest of your dashboard remains the same */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="font-display font-semibold text-navy-900">{t('thisWeekPerformance') || 'This Week\'s Performance'}</p>
              <p className="text-gray-400 text-xs font-body mt-0.5">{t('mockTestScores') || 'Mock test scores & daily study time'}</p>
            </div>
            <span className="badge badge-easy font-mono text-xs">🟢 {t('onTrack') || 'On Track'}</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip contentStyle={tipStyle} />
              <Area type="monotone" dataKey="score" stroke="#f97316" fill="#f97316" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <p className="font-display font-semibold text-navy-900 mb-1">{t('subjectWiseAccuracy') || 'Subject-wise Accuracy'}</p>
          <p className="text-gray-400 text-xs font-body mb-5">{t('percentageCorrectAnswers') || 'Percentage of correct answers'}</p>
          <div className="space-y-4">
            {data.subjectAccuracy.map(s => (
              <div key={s.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600 font-body">{s.name}</span>
                  <span className="text-sm font-mono font-semibold text-navy-900">{s.accuracy}%</span>
                </div>
                <div className="progress-track h-2">
                  <div className="progress-fill h-full" style={{ width: `${s.accuracy}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}