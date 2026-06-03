// src/pages/AchievementsPage.jsx
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { userService, progressService, mockTestService } from '../services/api'
import { Loader, Award, Trophy, Star, Zap, BookOpen, Target, Flame } from 'lucide-react'
import toast from 'react-hot-toast'

export function AchievementsPage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [achievements, setAchievements] = useState([])
  const [stats, setStats] = useState({ 
    earned: 0, 
    total: 0, 
    points: 0,
    level: 'Beginner',
    nextLevel: 'Intermediate',
    progress: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAchievements()
  }, [])

  const fetchAchievements = async () => {
    try {
      setLoading(true)
      
      let userProgress = null
      let testHistory = []
      
      if (user?.id) {
        try {
          const progressResponse = await progressService.getProgressSummary(user.id)
          userProgress = progressResponse.data || progressResponse
        } catch (err) {
          console.log('Progress service not available, using default data')
        }
        
        try {
          const testsResponse = await mockTestService.getUserTestHistory(user.id)
          testHistory = testsResponse.data || testsResponse || []
        } catch (err) {
          console.log('Test history service not available')
        }
      }
      
      const completedMaterials = userProgress?.completedStudyMaterials || 0
      const watchedVideos = userProgress?.watchedVideos || 0
      const studyStreak = userProgress?.currentStreak || 0
      const passedTests = testHistory.filter(t => t.isPassed || t.passed).length
      const highScore = testHistory.some(t => (t.percentage || 0) >= 80)
      const perfectScore = testHistory.some(t => (t.percentage || 0) === 100)
      
      const defaultAchievements = [
        { 
          id: 1, 
          emoji: '🏅', 
          name: t('firstStep') || 'First Step', 
          desc: t('firstStepDesc') || 'Completed your first study material', 
          earned: completedMaterials >= 1, 
          points: 10, 
          icon: BookOpen,
          condition: t('firstStepCondition') || 'Complete 1 study material'
        },
        { 
          id: 2, 
          emoji: '🔥', 
          name: t('weekWarrior') || 'Week Warrior', 
          desc: t('weekWarriorDesc') || 'Studied 7 days in a row', 
          earned: studyStreak >= 7, 
          points: 50, 
          icon: Flame,
          condition: t('weekWarriorCondition') || '7 day study streak'
        },
        { 
          id: 3, 
          emoji: '🏆', 
          name: t('testTopper') || 'Test Topper', 
          desc: t('testTopperDesc') || 'Scored above 80% in a mock test', 
          earned: highScore, 
          points: 100, 
          icon: Trophy,
          condition: t('testTopperCondition') || 'Score 80%+ in any test'
        },
        { 
          id: 4, 
          emoji: '📚', 
          name: t('bookworm') || 'Bookworm', 
          desc: t('bookwormDesc') || 'Read 10+ study materials', 
          earned: completedMaterials >= 10, 
          points: 150, 
          icon: BookOpen,
          condition: t('bookwormCondition') || 'Complete 10 study materials'
        },
        { 
          id: 5, 
          emoji: '⚡', 
          name: t('speedRunner') || 'Speed Runner', 
          desc: t('speedRunnerDesc') || 'Finished a test 15 mins early', 
          earned: false, 
          points: 75, 
          icon: Zap,
          condition: t('speedRunnerCondition') || 'Complete test 15 minutes early'
        },
        { 
          id: 6, 
          emoji: '💎', 
          name: t('diamondStreak') || 'Diamond Streak', 
          desc: t('diamondStreakDesc') || 'Studied 30 days in a row', 
          earned: studyStreak >= 30, 
          points: 200, 
          icon: Star,
          condition: t('diamondStreakCondition') || '30 day study streak'
        },
        { 
          id: 7, 
          emoji: '🧠', 
          name: t('subjectMaster') || 'Subject Master', 
          desc: t('subjectMasterDesc') || 'Score 90%+ in any subject section', 
          earned: false, 
          points: 125, 
          icon: Target,
          condition: t('subjectMasterCondition') || 'Score 90%+ in any subject'
        },
        { 
          id: 8, 
          emoji: '🚀', 
          name: t('quickStarter') || 'Quick Starter', 
          desc: t('quickStarterDesc') || 'Complete 5 tests in first week', 
          earned: passedTests >= 5, 
          points: 50, 
          icon: Zap,
          condition: t('quickStarterCondition') || 'Take 5 tests'
        },
        { 
          id: 9, 
          emoji: '🎯', 
          name: t('bullseye') || 'Bullseye', 
          desc: t('bullseyeDesc') || 'Get 100% in any mock test', 
          earned: perfectScore, 
          points: 150, 
          icon: Target,
          condition: t('bullseyeCondition') || 'Score 100% in any test'
        },
        { 
          id: 10, 
          emoji: '👑', 
          name: t('railwayChampion') || 'Railway Champion', 
          desc: t('railwayChampionDesc') || 'Rank #1 on leaderboard', 
          earned: false, 
          points: 300, 
          icon: Trophy,
          condition: t('railwayChampionCondition') || 'Achieve rank 1'
        },
        { 
          id: 11, 
          emoji: '🌟', 
          name: t('allRounder') || 'All Rounder', 
          desc: t('allRounderDesc') || 'Score 70%+ in all 5 subjects', 
          earned: false, 
          points: 200, 
          icon: Star,
          condition: t('allRounderCondition') || '70%+ in all subjects'
        },
        { 
          id: 12, 
          emoji: '📰', 
          name: t('currentAware') || 'Current Aware', 
          desc: t('currentAwareDesc') || 'Read 30 days of current affairs', 
          earned: false, 
          points: 100, 
          icon: BookOpen,
          condition: t('currentAwareCondition') || 'Study current affairs for 30 days'
        },
        { 
          id: 13, 
          emoji: '🎥', 
          name: t('videoBuff') || 'Video Buff', 
          desc: t('videoBuffDesc') || 'Watched 20+ video lectures', 
          earned: watchedVideos >= 20, 
          points: 80, 
          icon: Zap,
          condition: t('videoBuffCondition') || 'Watch 20 videos'
        },
        { 
          id: 14, 
          emoji: '📝', 
          name: t('practiceGuru') || 'Practice Guru', 
          desc: t('practiceGuruDesc') || 'Solved 500+ practice questions', 
          earned: false, 
          points: 120, 
          icon: Target,
          condition: t('practiceGuruCondition') || 'Solve 500 questions'
        },
        { 
          id: 15, 
          emoji: '🎓', 
          name: t('masterAchiever') || 'Master Achiever', 
          desc: t('masterAchieverDesc') || 'Earn all achievements', 
          earned: false, 
          points: 500, 
          icon: Trophy,
          condition: t('masterAchieverCondition') || 'Unlock all achievements'
        }
      ]

      const earnedCount = defaultAchievements.filter(a => a.earned).length
      const totalPoints = defaultAchievements
        .filter(a => a.earned)
        .reduce((sum, a) => sum + a.points, 0)
      
      let level = 'Beginner'
      let nextLevel = 'Intermediate'
      let levelPoints = 200
      
      if (totalPoints < 200) {
        level = t('beginner') || 'Beginner'
        nextLevel = t('intermediate') || 'Intermediate'
        levelPoints = 200
      } else if (totalPoints < 500) {
        level = t('intermediate') || 'Intermediate'
        nextLevel = t('advanced') || 'Advanced'
        levelPoints = 500
      } else if (totalPoints < 1000) {
        level = t('advanced') || 'Advanced'
        nextLevel = t('expert') || 'Expert'
        levelPoints = 1000
      } else {
        level = t('expert') || 'Expert'
        nextLevel = t('master') || 'Master'
        levelPoints = 2000
      }
      
      const progress = Math.min((totalPoints / levelPoints) * 100, 100)

      setAchievements(defaultAchievements)
      setStats({
        earned: earnedCount,
        total: defaultAchievements.length,
        points: totalPoints,
        level: level,
        nextLevel: nextLevel,
        progress: progress
      })
    } catch (error) {
      console.error('Failed to fetch achievements:', error)
      toast.error(t('failedToLoadAchievements') || 'Failed to load achievements')
      
      setAchievements([
        { id: 1, emoji: '🏅', name: t('firstStep') || 'First Step', desc: t('firstStepDesc') || 'Completed your first study material', earned: false, points: 10, icon: BookOpen },
        { id: 2, emoji: '🔥', name: t('weekWarrior') || 'Week Warrior', desc: t('weekWarriorDesc') || 'Studied 7 days in a row', earned: false, points: 50, icon: Flame },
        { id: 3, emoji: '🏆', name: t('testTopper') || 'Test Topper', desc: t('testTopperDesc') || 'Scored above 80% in a mock test', earned: false, points: 100, icon: Trophy },
      ])
      setStats({
        earned: 0,
        total: 15,
        points: 0,
        level: t('beginner') || 'Beginner',
        nextLevel: t('intermediate') || 'Intermediate',
        progress: 0
      })
    } finally {
      setLoading(false)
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
        <p className="section-tag mb-2">🏆 {t('rewards') || 'Rewards'}</p>
        <h1 className="font-display font-bold text-4xl text-navy-900 dark:text-white">{t('achievements') || 'Achievements'}</h1>
        <p className="text-gray-500 font-body mt-2 dark:text-gray-400">{t('earnBadges') || 'Earn badges by completing learning milestones'}</p>
      </div>

      {/* Stats Card */}
      <div className="card border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-6 mb-8 dark:from-amber-950/30 dark:to-orange-950/30 dark:border-amber-800">
        <div className="flex flex-wrap items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-4xl dark:bg-amber-900/50 dark:border-amber-700">
            🏆
          </div>

          <div>
            <p className="font-display font-bold text-4xl text-navy-900 dark:text-white">
              {stats.earned}<span className="text-gray-400 text-2xl ml-1 dark:text-gray-500">/{stats.total}</span>
            </p>
            <p className="text-gray-500 font-body dark:text-gray-400">{t('badgesEarned') || 'Badges Earned'}</p>
          </div>

          <div className="flex-1 min-w-[200px]">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-navy-900 dark:text-white">{t('level') || 'Level'}: {stats.level}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">{t('next') || 'Next'}: {stats.nextLevel}</span>
            </div>
            <div className="progress-track h-3">
              <div 
                className="progress-fill h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500" 
                style={{ width: `${stats.progress}%` }} 
              />
            </div>
            <p className="text-xs text-gray-400 mt-2 dark:text-gray-500">{stats.points} {t('totalPoints') || 'total points earned'}</p>
          </div>

          <div className="text-right">
            <p className="font-display font-bold text-3xl text-navy-900 dark:text-white">
              {stats.points.toLocaleString()}
            </p>
            <p className="text-gray-500 font-body dark:text-gray-400">{t('totalPoints') || 'Total Points'}</p>
          </div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement) => {
          const IconComponent = achievement.icon || Award
          return (
            <div 
              key={achievement.id} 
              className={`card p-5 transition-all duration-300 hover:shadow-lg dark:bg-gray-800 ${
                achievement.earned 
                  ? 'border-2 border-amber-200 bg-gradient-to-br from-amber-50/50 to-white dark:from-amber-950/30 dark:to-gray-800 dark:border-amber-700' 
                  : 'opacity-60 grayscale'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${
                  achievement.earned 
                    ? 'bg-amber-100 border-2 border-amber-200 dark:bg-amber-900/50 dark:border-amber-700' 
                    : 'bg-gray-100 border-2 border-gray-200 dark:bg-gray-700 dark:border-gray-600'
                }`}>
                  {achievement.emoji}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-semibold text-navy-900 dark:text-white">
                      {achievement.name}
                    </h3>
                    {achievement.earned && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    )}
                  </div>
                  <p className="text-gray-500 text-sm font-body mb-2 dark:text-gray-400">
                    {achievement.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-amber-600 font-semibold dark:text-amber-400">
                      +{achievement.points} {t('points') || 'pts'}
                    </span>
                    {achievement.earned ? (
                      <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-lg dark:bg-green-900/30 dark:text-green-400">
                        ✓ {t('earned') || 'Earned'}
                      </span>
                    ) : (
                      <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-lg dark:bg-gray-700 dark:text-gray-400" title={achievement.condition}>
                        🔒 {t('locked') || 'Locked'}
                      </span>
                    )}
                  </div>
                  {!achievement.earned && achievement.condition && (
                    <p className="text-xs text-gray-400 mt-2 dark:text-gray-500">
                      {t('need') || 'Need'}: {achievement.condition}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Motivational Message */}
      <div className="mt-8 text-center">
        <p className="text-gray-400 font-body dark:text-gray-500">
          {stats.earned === stats.total 
            ? (t('allAchievementsUnlocked') || '🎉 Congratulations! You\'ve earned all achievements!')
            : `✨ ${stats.total - stats.earned} ${t('moreAchievements') || 'more achievements to unlock. Keep learning!'}`}
        </p>
      </div>
    </div>
  )
}