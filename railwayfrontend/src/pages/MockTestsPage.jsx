// src/pages/MockTestsPage.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { mockTestService } from '../services/api'
import { Clock, Trophy, Target, Loader, Play, Eye, CheckCircle, BarChart3 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function MockTestsPage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [tests, setTests] = useState([])
  const [loading, setLoading] = useState(true)
  const [userAttempts, setUserAttempts] = useState({})

  useEffect(() => {
    fetchTests()
    if (user?.id) {
      fetchUserAttempts()
    }
  }, [user])

  const fetchTests = async () => {
    try {
      setLoading(true)
      const response = await mockTestService.getAll({ page: 0, size: 50 })
      const testsData = response.data?.content || response.data || []
      setTests(testsData)
    } catch (error) {
      console.error('Failed to fetch tests:', error)
      toast.error(t('failedToLoadMockTests') || 'Failed to load mock tests')
      // Demo data for testing
      setTests([
        {
          id: 1,
          title: 'RRB NTPC Mock Test 1',
          description: 'Full-length mock test covering Mathematics, Reasoning, and General Awareness as per latest pattern',
          durationMinutes: 90,
          totalQuestions: 100,
          totalMarks: 100,
          passingPercentage: 40,
          difficultyLevel: 'INTERMEDIATE',
          isPremium: false,
          isActive: true
        },
        {
          id: 2,
          title: 'RRB Group D Practice Test',
          description: 'Practice test designed as per Group D exam pattern with focus on General Science',
          durationMinutes: 90,
          totalQuestions: 100,
          totalMarks: 100,
          passingPercentage: 40,
          difficultyLevel: 'BEGINNER',
          isPremium: false,
          isActive: true
        },
        {
          id: 3,
          title: 'RRB ALP Technician Test',
          description: 'Technical aptitude test for Assistant Loco Pilot and Technician posts',
          durationMinutes: 60,
          totalQuestions: 75,
          totalMarks: 75,
          passingPercentage: 40,
          difficultyLevel: 'ADVANCED',
          isPremium: true,
          isActive: true
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const fetchUserAttempts = async () => {
    try {
      const response = await mockTestService.getUserTestHistory(user?.id)
      const attempts = response.data || response || []
      
      const attemptsMap = {}
      attempts.forEach(attempt => {
        if (!attemptsMap[attempt.mockTestId] || 
            new Date(attempt.startTime) > new Date(attemptsMap[attempt.mockTestId].startTime)) {
          attemptsMap[attempt.mockTestId] = attempt
        }
      })
      setUserAttempts(attemptsMap)
    } catch (error) {
      console.error('Failed to fetch user attempts:', error)
    }
  }

  const startTest = async (testId) => {
    try {
      const response = await mockTestService.startAttempt(testId, user?.id)
      const attempt = response.data || response
      toast.success(t('testStarted') || 'Test started! Good luck!')
      navigate(`/test-attempt/${attempt.id}`)
    } catch (error) {
      console.error('Failed to start test:', error)
      toast.error(error.response?.data?.message || t('failedToStartTest') || 'Failed to start test')
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'BEGINNER': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      case 'INTERMEDIATE': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'ADVANCED': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
    }
  }

  const getDifficultyText = (difficulty) => {
    switch(difficulty) {
      case 'BEGINNER': return t('easy') || 'Easy'
      case 'INTERMEDIATE': return t('medium') || 'Medium'
      case 'ADVANCED': return t('hard') || 'Hard'
      default: return difficulty
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-rail-500" />
      </div>
    )
  }

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <p className="section-tag mb-2">📝 {t('practice') || 'Practice'}</p>
        <h1 className="font-display font-bold text-4xl text-navy-900 dark:text-white">{t('mockTests') || 'Mock Tests'}</h1>
        <p className="text-gray-500 font-body mt-2 dark:text-gray-400">{t('realExamPattern') || 'Practice with real exam pattern tests and track your progress'}</p>
      </div>

      {/* Stats Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card p-4 border-2 border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-800">
          <div className="flex items-center gap-3">
            <Trophy size={24} className="text-blue-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">{tests.length}</p>
              <p className="text-gray-500 text-sm dark:text-gray-400">{t('totalTests') || 'Total Tests'}</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-2 border-green-200 bg-green-50 dark:bg-green-950/30 dark:border-green-800">
          <div className="flex items-center gap-3">
            <CheckCircle size={24} className="text-green-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">
                {Object.values(userAttempts).filter(a => a.isPassed).length}
              </p>
              <p className="text-gray-500 text-sm dark:text-gray-400">{t('testsPassed') || 'Tests Passed'}</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-2 border-purple-200 bg-purple-50 dark:bg-purple-950/30 dark:border-purple-800">
          <div className="flex items-center gap-3">
            <BarChart3 size={24} className="text-purple-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">
                {Object.values(userAttempts).length}
              </p>
              <p className="text-gray-500 text-sm dark:text-gray-400">{t('testsTaken') || 'Tests Taken'}</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-2 border-orange-200 bg-orange-50 dark:bg-orange-950/30 dark:border-orange-800">
          <div className="flex items-center gap-3">
            <Target size={24} className="text-orange-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900 dark:text-white">
                {Object.values(userAttempts).length > 0 
                  ? Math.round(Object.values(userAttempts).reduce((sum, a) => sum + (a.percentage || 0), 0) / Object.values(userAttempts).length)
                  : 0}%
              </p>
              <p className="text-gray-500 text-sm dark:text-gray-400">{t('avgScore') || 'Avg Score'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tests Grid */}
      {tests.length === 0 ? (
        <div className="text-center py-16">
          <Trophy size={48} className="mx-auto text-gray-300 mb-4 dark:text-gray-600" />
          <p className="text-gray-500 mb-4 dark:text-gray-400">{t('noMockTests') || 'No mock tests available yet'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map((test) => {
            const userAttempt = userAttempts[test.id]
            const isCompleted = userAttempt?.status === 'COMPLETED'
            const isPassed = userAttempt?.isPassed
            
            return (
              <div key={test.id} className="card overflow-hidden hover:shadow-xl transition-all duration-300 dark:bg-gray-800">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getDifficultyColor(test.difficultyLevel)}`}>
                      {getDifficultyText(test.difficultyLevel)}
                    </span>
                    {test.isPremium && (
                      <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-lg dark:bg-amber-900/30 dark:text-amber-400">
                        {t('premium') || 'Premium'}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-xl text-navy-900 mb-2 line-clamp-2 dark:text-white">
                    {test.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2 dark:text-gray-400">
                    {test.description || (t('practiceTest') || 'Practice test to assess your knowledge')}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Clock size={16} />
                      <span>{test.durationMinutes} {t('minutes') || 'minutes'}</span>
                      <span className="mx-1">•</span>
                      <span>{test.totalQuestions} {t('questions') || 'questions'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Target size={16} />
                      <span>{t('passing') || 'Passing'}: {test.passingPercentage}%</span>
                      <span className="mx-1">•</span>
                      <span>{t('marks') || 'Marks'}: {test.totalMarks || test.totalQuestions}</span>
                    </div>
                  </div>

                  {isCompleted && userAttempt && (
                    <div className={`mb-4 p-3 rounded-lg ${isPassed ? 'bg-green-50 dark:bg-green-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium dark:text-gray-300">{t('yourScore') || 'Your Score'}</span>
                        <span className={`text-sm font-bold ${isPassed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {userAttempt.percentage?.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="dark:text-gray-400">{userAttempt.scoreObtained?.toFixed(1)} / {userAttempt.totalMarks?.toFixed(1)}</span>
                        <span className={isPassed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                          {isPassed ? '✓ ' + (t('passed') || 'Passed') : '✗ ' + (t('failed') || 'Failed')}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {isCompleted ? (
                      <>
                        <button
                          onClick={() => navigate(`/test-result/${userAttempt.id}`)}
                          className="flex-1 btn-outline"
                        >
                          <Eye size={16} />
                          {t('review') || 'Review'}
                        </button>
                        <button
                          onClick={() => startTest(test.id)}
                          className="flex-1 btn-rail"
                        >
                          <Play size={16} />
                          {t('retake') || 'Retake'}
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => startTest(test.id)}
                        className="flex-1 btn-rail"
                      >
                        <Play size={16} />
                        {t('startTest') || 'Start Test'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}