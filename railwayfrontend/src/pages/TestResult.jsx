// src/pages/TestResult.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { mockTestService } from '../services/api'
import { Trophy, Target, Clock, CheckCircle, XCircle, Loader, RotateCcw, Home, ChevronDown, ChevronUp } from 'lucide-react'
import toast from 'react-hot-toast'

export default function TestResult() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [attempt, setAttempt] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showAnswers, setShowAnswers] = useState(false)
  const [expandedQuestions, setExpandedQuestions] = useState({})

  useEffect(() => {
    fetchResult()
  }, [id])

  const fetchResult = async () => {
    try {
      setLoading(true)
      const response = await mockTestService.getAttemptDetails(id)
      const attemptData = response.data || response
      setAttempt(attemptData)
    } catch (error) {
      console.error('Failed to fetch result:', error)
      toast.error(t('failedToLoadResults') || 'Failed to load results')
      navigate('/mock-tests')
    } finally {
      setLoading(false)
    }
  }

  const retakeTest = () => {
    if (attempt?.mockTestId) {
      navigate(`/test-attempt/${id}`)
    } else {
      navigate('/mock-tests')
    }
  }

  const toggleQuestionExpand = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-rail-500" />
      </div>
    )
  }

  if (!attempt) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">{t('noResultFound') || 'No result found'}</p>
          <button onClick={() => navigate('/mock-tests')} className="btn-rail">
            {t('backToTests') || 'Back to Tests'}
          </button>
        </div>
      </div>
    )
  }

  const isPassed = attempt?.isPassed
  const percentage = attempt?.percentage || 0

  return (
    <div className="min-h-screen bg-gray-50 py-8 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        {/* Result Card */}
        <div className={`card p-8 text-center mb-6 ${
          isPassed ? 'border-green-200 bg-green-50 dark:bg-green-950/30 dark:border-green-800' : 'border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-800'
        }`}>
          <div className="mb-4">
            {isPassed ? (
              <Trophy size={64} className="mx-auto text-green-500" />
            ) : (
              <Target size={64} className="mx-auto text-red-500" />
            )}
          </div>
          <h1 className="font-display font-bold text-3xl mb-2 dark:text-white">
            {isPassed ? (t('congratulations') || 'Congratulations!') : (t('betterLuckNextTime') || 'Better Luck Next Time!')}
          </h1>
          <p className="text-gray-600 mb-6 dark:text-gray-400">
            {isPassed 
              ? (t('youPassed') || 'You have successfully passed the test!') 
              : (t('keepPracticing') || 'Keep practicing and try again!')}
          </p>
          
          {/* Score Circle - FIXED ALIGNMENT */}
          <div className="flex justify-center items-center mb-6">
            <div className="relative w-32 h-32">
              {/* Background Circle */}
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke={isPassed ? "#22c55e" : "#ef4444"}
                  strokeWidth="3"
                  strokeDasharray={`${percentage}, 100`}
                />
              </svg>
              {/* Centered Percentage Text - FIXED ALIGNMENT */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="font-display font-bold text-3xl text-navy-900 dark:text-white block leading-tight">
                  {Math.round(percentage)}
                </span>
                <span className="font-body text-sm text-gray-500 dark:text-gray-400 block -mt-1">%</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-navy-900 dark:text-white">{attempt?.scoreObtained?.toFixed(1) || 0}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('scoreObtained') || 'Score Obtained'}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-navy-900 dark:text-white">{attempt?.totalMarks?.toFixed(1) || 0}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('totalMarks') || 'Total Marks'}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-navy-900 dark:text-white">{attempt?.mockTest?.passingPercentage || 40}%</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('passingScore') || 'Passing %'}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-navy-900 dark:text-white">
                {attempt?.endTime ? new Date(attempt.endTime).toLocaleDateString() : new Date().toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('dateTaken') || 'Date Taken'}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mb-8 flex-wrap">
          <button onClick={retakeTest} className="btn-rail">
            <RotateCcw size={16} />
            {t('retakeTest') || 'Retake Test'}
          </button>
          <button onClick={() => navigate('/mock-tests')} className="btn-outline">
            <Home size={16} />
            {t('backToTests') || 'Back to Tests'}
          </button>
          <button 
            onClick={() => setShowAnswers(!showAnswers)} 
            className="btn-outline"
          >
            {showAnswers ? (t('hideAnswers') || 'Hide Answers') : (t('reviewAnswers') || 'Review Answers')}
            {showAnswers ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Answers Review */}
        {showAnswers && attempt?.answers && attempt.answers.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-white">{t('answerReview') || 'Answer Review'}</h2>
            {attempt.answers.map((answer, idx) => (
              <div key={idx} className="card p-4 hover:shadow-md transition-shadow dark:bg-gray-800">
                <div 
                  className="flex items-start gap-3 cursor-pointer"
                  onClick={() => toggleQuestionExpand(answer.questionId)}
                >
                  <div className="flex-shrink-0">
                    {answer.isCorrect ? (
                      <CheckCircle size={20} className="text-green-500" />
                    ) : (
                      <XCircle size={20} className="text-red-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-navy-900 mb-2 dark:text-white">
                      Q{idx + 1}. {answer.questionText || 'Question'}
                    </p>
                    <div className="text-sm">
                      <p className="text-green-600 dark:text-green-400">
                        ✓ {t('correctAnswer') || 'Correct Answer'}: {answer.correctOptionText || 'Not available'}
                      </p>
                      {!answer.isCorrect && (
                        <p className="text-red-600 dark:text-red-400 mt-1">
                          ✗ {t('yourAnswer') || 'Your Answer'}: {answer.selectedOptionText || 'Not answered'}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className={`text-sm font-bold ${answer.isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {answer.marksObtained || 0} / {answer.questionMarks || 1}
                    </span>
                  </div>
                </div>
                
                {/* Expanded Explanation */}
                {expandedQuestions[answer.questionId] && answer.explanation && (
                  <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      <span className="font-semibold">{t('explanation') || 'Explanation'}:</span> {answer.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
} 