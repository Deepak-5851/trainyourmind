import { Link } from 'react-router-dom'
import {
  BookOpen, Video, ClipboardList, BarChart2, Trophy,
  Target, Clock, Wifi, Smartphone, Shield, CheckCircle2, ArrowRight
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const features = [
  {
    icon: BookOpen, emoji: '📚',
    titleKey: 'syllabusOrientedTitle',
    descKey: 'syllabusOrientedDesc',
    pointsKeys: ['pdfNotes', 'chapterwiseArticles', 'formulaSheets', 'previousYearPapers'],
    color: 'border-orange-200 bg-orange-50',
    iconColor: 'bg-orange-100 text-rail-500',
  },
  {
    icon: Video, emoji: '🎥',
    titleKey: 'videoBasedTitle',
    descKey: 'videoBasedDesc',
    pointsKeys: ['hdVideoLectures', 'topicWiseVideos', 'progressAutoSaved', 'subtitlesAvailable'],
    color: 'border-blue-200 bg-blue-50',
    iconColor: 'bg-blue-100 text-blue-600',
  },
  {
    icon: ClipboardList, emoji: '✍️',
    titleKey: 'realisticMockTestTitle',
    descKey: 'realisticMockTestDesc',
    pointsKeys: ['cbtStyleInterface', 'autoTimer', 'instantScore', 'topicWiseFullMock'],
    color: 'border-green-200 bg-green-50',
    iconColor: 'bg-green-100 text-green-600',
  },
  {
    icon: BarChart2, emoji: '📊',
    titleKey: 'scoreAnalysisTitle',
    descKey: 'scoreAnalysisDesc',
    pointsKeys: ['topicWiseBreakdown', 'timePerQuestion', 'accuracyBySubject', 'improvementCharts'],
    color: 'border-purple-200 bg-purple-50',
    iconColor: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Target, emoji: '🎯',
    titleKey: 'practiceBankTitle',
    descKey: 'practiceBankDesc',
    pointsKeys: ['thousandsQuestions', 'chapterWisePractice', 'difficultyLevels', 'instantAnswerCheck'],
    color: 'border-teal-200 bg-teal-50',
    iconColor: 'bg-teal-100 text-teal-600',
  },
  {
    icon: Trophy, emoji: '🏆',
    titleKey: 'achievementsTitle',
    descKey: 'achievementsDesc',
    pointsKeys: ['dailyStreak', 'achievementBadges', 'communityLeaderboard', 'levelUpRewards'],
    color: 'border-amber-200 bg-amber-50',
    iconColor: 'bg-amber-100 text-amber-600',
  },
]

const extras = [
  { icon: Clock, labelKey: 'currentAffairsDaily', descKey: 'currentAffairsDesc' },
  { icon: Shield, labelKey: 'secureReliable', descKey: 'secureReliableDesc' },
  { icon: Smartphone, labelKey: 'mobileFriendly', descKey: 'mobileFriendlyDesc' },
  { icon: Wifi, labelKey: 'selfPaced', descKey: 'selfPacedDesc' },
]

const plans = [
  {
    nameKey: 'freePlan', price: '₹0', periodKey: 'forever', highlight: false,
    tagKey: 'getStarted',
    featuresKeys: ['freeFeatures1', 'freeFeatures2', 'freeFeatures3', 'freeFeatures4', 'freeFeatures5', 'freeFeatures6'],
  },
  {
    nameKey: 'proPlan', price: '₹299', periodKey: 'perMonth', highlight: true,
    tagKey: 'mostPopular',
    featuresKeys: ['proFeatures1', 'proFeatures2', 'proFeatures3', 'proFeatures4', 'proFeatures5', 'proFeatures6', 'proFeatures7', 'proFeatures8'],
  },
  {
    nameKey: 'elitePlan', price: '₹599', periodKey: 'perMonth', highlight: false,
    tagKey: 'bestValue',
    featuresKeys: ['eliteFeatures1', 'eliteFeatures2', 'eliteFeatures3', 'eliteFeatures4', 'eliteFeatures5', 'eliteFeatures6', 'eliteFeatures7'],
  },
]

export default function FeaturesPage() {
  const { t } = useLanguage()

  const featurePoints = {
    pdfNotes: 'PDF notes for all subjects',
    chapterwiseArticles: 'Chapter-wise articles',
    formulaSheets: 'Formula sheets & quick revision notes',
    previousYearPapers: 'Previous Year Papers (PYPs)',
    hdVideoLectures: 'HD video lectures',
    topicWiseVideos: 'Topic-wise short videos',
    progressAutoSaved: 'Progress auto-saved',
    subtitlesAvailable: 'Subtitles available',
    cbtStyleInterface: 'CBT-style interface',
    autoTimer: 'Auto-timer & auto-submit',
    instantScore: 'Instant score + solutions',
    topicWiseFullMock: 'Topic-wise & full mock',
    topicWiseBreakdown: 'Topic-wise breakdown',
    timePerQuestion: 'Time spent per question',
    accuracyBySubject: 'Accuracy % by subject',
    improvementCharts: 'Improvement trend charts',
    thousandsQuestions: '10,000+ questions',
    chapterWisePractice: 'Chapter-wise practice',
    difficultyLevels: 'Easy / Medium / Hard levels',
    instantAnswerCheck: 'Instant answer check',
    dailyStreak: 'Daily study streak tracking',
    achievementBadges: 'Achievement badges',
    communityLeaderboard: 'Community leaderboard',
    levelUpRewards: 'Level-up rewards',
  }

  const planFeatures = {
    freeFeatures1: '50 Study Materials',
    freeFeatures2: '5 Mock Tests per month',
    freeFeatures3: 'Basic Progress Tracking',
    freeFeatures4: 'Video Lectures (limited)',
    freeFeatures5: 'Practice Questions (100/month)',
    freeFeatures6: 'Community Access',
    proFeatures1: 'Unlimited Study Materials',
    proFeatures2: 'Unlimited Mock Tests',
    proFeatures3: 'Full Score Analytics',
    proFeatures4: 'All Video Lectures',
    proFeatures5: 'Unlimited Practice Questions',
    proFeatures6: 'Previous Year Papers',
    proFeatures7: 'Bookmark & Notes',
    proFeatures8: 'Priority Support',
    eliteFeatures1: 'Everything in Pro',
    eliteFeatures2: 'Live Doubt Sessions',
    eliteFeatures3: 'Personal Mentor Guidance',
    eliteFeatures4: 'Exclusive Live Mock Tests',
    eliteFeatures5: 'Performance Certificate',
    eliteFeatures6: 'Custom Study Plan',
    eliteFeatures7: 'Exam Notification Alerts',
  }

  return (
    <div className="min-h-screen pt-16">

      {/* Hero */}
      <section className="py-24 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-tag mb-4 block">⚡ {t('platformFeatures') || 'Platform Features'}</span>
          <h1 className="font-display font-bold text-5xl sm:text-6xl text-navy-900 mb-6 leading-tight">
            {t('builtFor') || 'Built for Serious'}<br /><span className="text-rail-grad">{t('railwayAspirants') || 'Railway Aspirants'}</span>
          </h1>
          <p className="text-gray-600 text-xl font-body max-w-2xl mx-auto mb-8">
            {t('featureDescription') || 'Every feature is designed to simulate real exam conditions, maximise practice efficiency, and improve your score systematically.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-body text-gray-500">
            {[t('alignedSyllabus') || '✅ Aligned with official RRB syllabus', t('cbtStyleTests') || '✅ CBT-style mock tests', t('freeToStart') || '✅ Free to start', t('aspirantsTrust') || '✅ 50,000+ aspirants trust us'].map(text => (
              <span key={text}>{text}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {features.map((f, i) => (
              <div key={i} className={`card border-2 ${f.color} p-7 hover:shadow-md transition-shadow group`}>
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${f.iconColor} text-3xl group-hover:scale-110 transition-transform`}>
                    {f.emoji}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-2xl text-navy-900 mb-2">{t(f.titleKey) || f.titleKey}</h3>
                    <p className="text-gray-600 font-body mb-4">{t(f.descKey) || f.descKey}</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {f.pointsKeys.map((pointKey, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-gray-600 font-body">
                          <CheckCircle2 size={14} className="text-rail-500 flex-shrink-0" />{t(pointKey) || featurePoints[pointKey] || pointKey}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra features strip */}
      <section className="py-14 bg-section-alt border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {extras.map(({ icon: Icon, labelKey, descKey }) => (
              <div key={labelKey} className="card p-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-rail-500" />
                </div>
                <div>
                  <p className="font-body font-semibold text-navy-900 text-sm">{t(labelKey) || labelKey}</p>
                  <p className="text-gray-500 text-xs font-body">{t(descKey) || descKey}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-tag mb-3 block">💰 {t('pricing') || 'Pricing'}</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-navy-900 mb-4">
              {t('affordablePrep') || 'Affordable Prep for'}<br /><span className="text-rail-grad">{t('everyAspirant') || 'Every Aspirant'}</span>
            </h2>
            <p className="text-gray-500 font-body">{t('noHiddenFees') || 'No hidden fees. Cancel anytime. Start free forever.'}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((p, i) => (
              <div key={i} className={`relative rounded-2xl p-7 flex flex-col ${p.highlight ? 'border-2 border-rail-500 bg-orange-50 shadow-xl shadow-orange-100' : 'card'}`}>
                {p.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-rail-500 text-white text-xs font-bold px-4 py-1.5 rounded-full font-mono tracking-wide shadow-md">🔥 {t('mostPopular') || 'MOST POPULAR'}</span>
                  </div>
                )}
                <div className="mb-6">
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-2">{t(p.nameKey) || p.nameKey}</p>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="font-display font-bold text-4xl text-navy-900">{p.price}</span>
                    <span className="text-gray-400 font-body mb-1">{t(p.periodKey) || p.periodKey}</span>
                  </div>
                  <p className="text-xs text-gray-400 font-body">{t('allTaxesIncluded') || 'All taxes included'}</p>
                </div>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {p.featuresKeys.map((featKey, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-700 font-body">
                      <CheckCircle2 size={14} className={p.highlight ? 'text-rail-500' : 'text-green-500'} />{t(featKey) || planFeatures[featKey] || featKey}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className={p.highlight ? 'btn-rail justify-center py-3' : 'btn-outline justify-center py-3'}>
                  {t(p.tagKey) || p.tagKey} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-section-alt">
        <div className="max-w-3xl mx-auto text-center px-4">
          <div className="text-5xl mb-5">🚂</div>
          <h2 className="font-display font-bold text-4xl text-navy-900 mb-4">{t('readyToGetOnTrack') || 'Ready to Get on Track?'}</h2>
          <p className="text-gray-500 font-body mb-8">{t('joinThousands') || 'Join thousands of aspirants who started with zero and cracked their railway exams.'}</p>
          <Link to="/register" className="btn-rail text-base py-3.5 px-8 mx-auto">
            {t('createFreeAccount') || 'Create Free Account'} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}