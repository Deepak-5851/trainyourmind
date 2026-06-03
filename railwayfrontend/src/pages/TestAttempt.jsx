// src/pages/TestAttempt.jsx
import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { mockTestService, progressService } from '../services/api'
import { Clock, ChevronLeft, ChevronRight, Loader, CheckCircle, XCircle, Save, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function TestAttempt() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  
  const [attempt, setAttempt] = useState(null)
  const [test, setTest] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [autoSaveStatus, setAutoSaveStatus] = useState('saved')
  const [lastSaved, setLastSaved] = useState(null)

  // Auto-save answers every 10 seconds
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      if (Object.keys(answers).length > 0 && attempt?.id) {
        saveAllAnswers()
      }
    }, 10000) // Save every 10 seconds

    return () => clearInterval(autoSaveInterval)
  }, [answers, attempt?.id])

  useEffect(() => {
    fetchAttempt()
  }, [id])

  useEffect(() => {
    if (timeLeft > 0 && timeLeft <= 60) {
      if (timeLeft === 60) {
        toast.warning('1 minute remaining!')
      }
    }
    
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            submitTest()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [timeLeft])

  // Warn before leaving page
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (Object.keys(answers).length > 0 && attempt?.status === 'IN_PROGRESS') {
        e.preventDefault()
        e.returnValue = 'You have unsaved answers. Are you sure you want to leave?'
        return e.returnValue
      }
    }
    
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [answers, attempt?.status])

  const fetchAttempt = async () => {
    try {
      setLoading(true)
      
      const attemptResponse = await mockTestService.getAttemptDetails(id)
      const attemptData = attemptResponse.data || attemptResponse
      setAttempt(attemptData)
      
      const testResponse = await mockTestService.getWithQuestions(attemptData.mockTestId)
      const testData = testResponse.data || testResponse
      setTest(testData)
      
      const startTime = new Date(attemptData.startTime)
      const endTime = new Date(startTime.getTime() + testData.durationMinutes * 60000)
      const remaining = Math.max(0, Math.floor((endTime - new Date()) / 1000))
      setTimeLeft(remaining)
      
      let questionsData = []
      if (testData.questions && testData.questions.length > 0) {
        questionsData = testData.questions
      } else if (testData.questionIds && testData.questionIds.length > 0) {
        questionsData = testData.questionIds.map((qid, idx) => ({
          id: qid,
          questionText: `Question ${idx + 1}`,
          options: [
            { id: 1, optionText: 'Option A' },
            { id: 2, optionText: 'Option B' },
            { id: 3, optionText: 'Option C' },
            { id: 4, optionText: 'Option D' }
          ]
        }))
        toast.info('Loading questions...')
      }
      setQuestions(questionsData)
      
      // Load existing answers
      if (attemptData.answers && attemptData.answers.length > 0) {
        const answerMap = {}
        attemptData.answers.forEach(answer => {
          answerMap[answer.questionId] = answer.selectedOptionId
        })
        setAnswers(answerMap)
      }
      
    } catch (error) {
      console.error('Failed to fetch attempt:', error)
      toast.error('Failed to load test')
      navigate('/mock-tests')
    } finally {
      setLoading(false)
    }
  }

  const saveAllAnswers = async () => {
    if (!attempt?.id) return
    
    setAutoSaveStatus('saving')
    
    try {
      // Save all answers in parallel
      const savePromises = Object.entries(answers).map(([questionId, optionId]) => {
        // Only save if not already saved recently
        return mockTestService.submitAnswer(attempt.id, {
          questionId: parseInt(questionId),
          selectedOptionId: optionId,
          timeTakenSeconds: 0
        }).catch(err => console.error(`Failed to save answer for Q${questionId}:`, err))
      })
      
      await Promise.all(savePromises)
      setAutoSaveStatus('saved')
      setLastSaved(new Date())
      
      // Show success message occasionally
      if (Math.random() < 0.3) { // Show 30% of the time to not be annoying
        toast.success('Answers auto-saved', { icon: '💾', duration: 2000 })
      }
    } catch (error) {
      console.error('Failed to auto-save answers:', error)
      setAutoSaveStatus('error')
    }
  }

  const handleAnswer = async (questionId, optionId) => {
    // Update local state immediately
    setAnswers(prev => ({ ...prev, [questionId]: optionId }))
    setAutoSaveStatus('unsaved')
    
    // Save to backend in background
    try {
      await mockTestService.submitAnswer(id, {
        questionId: questionId,
        selectedOptionId: optionId,
        timeTakenSeconds: 0
      })
      setAutoSaveStatus('saved')
    } catch (error) {
      console.error('Failed to save answer:', error)
      setAutoSaveStatus('error')
    }
  }

  const submitTest = async () => {
    if (submitting) return
    
    // Final save before submit
    if (Object.keys(answers).length > 0) {
      await saveAllAnswers()
    }
    
    setSubmitting(true)
    try {
      await mockTestService.completeTest(id)
      
      // Track test completion in progress
      if (user?.id) {
        try {
          await progressService.markTestAsCompleted(user.id, test?.id, {
            score: attempt?.scoreObtained,
            percentage: attempt?.percentage
          })
        } catch (err) {
          console.error('Failed to track test completion:', err)
        }
      }
      
      toast.success('Test submitted successfully!')
      navigate(`/test-result/${id}`)
    } catch (error) {
      console.error('Failed to submit test:', error)
      toast.error('Failed to submit test')
    } finally {
      setSubmitting(false)
    }
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getProgressPercentage = () => {
    const answered = Object.keys(answers).length
    return questions.length > 0 ? (answered / questions.length) * 100 : 0
  }

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'BEGINNER': return 'bg-green-100 text-green-700'
      case 'INTERMEDIATE': return 'bg-yellow-100 text-yellow-700'
      case 'ADVANCED': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getAutoSaveIcon = () => {
    switch(autoSaveStatus) {
      case 'saving': return <Loader size={14} className="animate-spin text-blue-500" />
      case 'saved': return <CheckCircle size={14} className="text-green-500" />
      case 'error': return <AlertCircle size={14} className="text-red-500" />
      default: return null
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-rail-500" />
      </div>
    )
  }

  const currentQ = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h1 className="font-display font-bold text-xl text-navy-900">{test?.title}</h1>
              <p className="text-sm text-gray-500">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Auto-save Status */}
              <div className="flex items-center gap-1 text-xs text-gray-500">
                {getAutoSaveIcon()}
                <span>
                  {autoSaveStatus === 'saving' && 'Saving...'}
                  {autoSaveStatus === 'saved' && 'All changes saved'}
                  {autoSaveStatus === 'unsaved' && 'Unsaved changes'}
                  {autoSaveStatus === 'error' && 'Save failed'}
                </span>
              </div>

              {/* Timer */}
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono font-bold ${
                timeLeft < 300 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-gray-100 text-gray-700'
              }`}>
                <Clock size={18} />
                <span>{formatTime(timeLeft)}</span>
              </div>
              
              {/* Progress */}
              <div className="hidden sm:block">
                <div className="text-sm text-gray-500">
                  Answered: {Object.keys(answers).length}/{questions.length}
                </div>
                <div className="w-32 h-1.5 bg-gray-200 rounded-full mt-1">
                  <div 
                    className="h-full bg-green-500 rounded-full transition-all"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              </div>
              
              <button
                onClick={submitTest}
                disabled={submitting}
                className="btn-rail"
              >
                {submitting ? 'Submitting...' : 'Submit Test'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Question Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm text-gray-400">Question {currentQuestion + 1}</span>
            {currentQ?.difficultyLevel && (
              <span className={`text-xs px-2 py-1 rounded ${getDifficultyColor(currentQ.difficultyLevel)}`}>
                {currentQ.difficultyLevel}
              </span>
            )}
          </div>
          
          <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
            {currentQ?.questionText || 'Loading question...'}
          </h2>

          {/* Options */}
          {currentQ?.options && currentQ.options.length > 0 && (
            <div className="space-y-3">
              {currentQ.options.map((option, idx) => (
                <label
                  key={option.id}
                  className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-all ${
                    answers[currentQ.id] === option.id
                      ? 'border-rail-500 bg-rail-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQ.id}`}
                    value={option.id}
                    checked={answers[currentQ.id] === option.id}
                    onChange={() => handleAnswer(currentQ.id, option.id)}
                    className="mt-0.5"
                  />
                  <div>
                    <span className="font-medium text-gray-700 mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="text-gray-700">{option.optionText}</span>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            className="btn-outline disabled:opacity-50"
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          
          <div className="text-sm text-gray-500">
            {currentQuestion + 1} / {questions.length}
          </div>
          
          <button
            onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
            disabled={currentQuestion === questions.length - 1}
            className="btn-outline disabled:opacity-50"
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Question Palette */}
        <div className="mt-8 bg-white rounded-xl p-4">
          <h3 className="font-medium text-gray-700 mb-3">Question Palette</h3>
          <div className="flex flex-wrap gap-2">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(idx)}
                className={`w-10 h-10 rounded-lg font-medium transition-all ${
                  currentQuestion === idx
                    ? 'bg-rail-500 text-white ring-2 ring-rail-300'
                    : answers[q.id]
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          
          <div className="flex gap-4 mt-4 pt-3 border-t text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-200 rounded"></div>
              <span>Not Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-rail-500 rounded"></div>
              <span>Current</span>
            </div>
          </div>
        </div>

        {/* Warning for unsaved answers */}
        {autoSaveStatus === 'unsaved' && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2">
            <AlertCircle size={16} className="text-yellow-600" />
            <p className="text-xs text-yellow-700">
              You have unsaved answers. They will be saved automatically.
            </p>
            <button 
              onClick={saveAllAnswers}
              className="ml-auto text-xs text-yellow-700 hover:text-yellow-900 flex items-center gap-1"
            >
              <Save size={12} />
              Save Now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}