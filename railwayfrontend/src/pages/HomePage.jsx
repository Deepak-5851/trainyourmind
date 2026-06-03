import { Link } from 'react-router-dom'
import {
  Train, ArrowRight, CheckCircle2, Star, BookOpen, Video,
  ClipboardList, BarChart2, Trophy, Target, Shield, Users,
  Clock, Zap, ChevronRight, TrendingUp, Award, Play
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

/* ── Data ───────────────────────────────────── */
const examBadges = [
  { label: 'RRB NTPC', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { label: 'Group D',  color: 'bg-orange-100 text-orange-800 border-orange-200' },
  { label: 'ALP',     color: 'bg-green-100 text-green-800 border-green-200' },
  { label: 'RRB JE',  color: 'bg-purple-100 text-purple-800 border-purple-200' },
  { label: 'RPF',     color: 'bg-red-100 text-red-800 border-red-200' },
  { label: 'RRB MI',  color: 'bg-teal-100 text-teal-800 border-teal-200' },
]

const stats = [
  { value: '50,000+', labelKey: 'activeAspirants' },
  { value: '5,000+',  labelKey: 'studyMaterials' },
  { value: '1,200+',  labelKey: 'mockTests' },
  { value: '95%',     labelKey: 'selectionRate' },
]

const features = [
  { icon: BookOpen, titleKey: 'syllabusOrientedTitle', descKey: 'syllabusOrientedDesc', color: 'bg-orange-50 border-orange-200 text-rail-500' },
  { icon: ClipboardList, titleKey: 'railwayMockTestsTitle', descKey: 'railwayMockTestsDesc', color: 'bg-blue-50 border-blue-200 text-blue-600' },
  { icon: Video, titleKey: 'videoBasedTitle', descKey: 'videoBasedDesc', color: 'bg-green-50 border-green-200 text-green-600' },
  { icon: BarChart2, titleKey: 'scoreAnalysisTitle', descKey: 'scoreAnalysisDesc', color: 'bg-purple-50 border-purple-200 text-purple-600' },
  { icon: Target, titleKey: 'practiceBankTitle', descKey: 'practiceBankDesc', color: 'bg-teal-50 border-teal-200 text-teal-600' },
  { icon: Zap, titleKey: 'selfPacedTitle', descKey: 'selfPacedDesc', color: 'bg-rose-50 border-rose-200 text-rose-600' },
]

const subjects = [
  { nameKey: 'mathematics', topicsKey: 'mathTopics', icon: '🧮' },
  { nameKey: 'reasoning', topicsKey: 'reasoningTopics', icon: '🧠' },
  { nameKey: 'generalScience', topicsKey: 'scienceTopics', icon: '🔬' },
  { nameKey: 'generalAwareness', topicsKey: 'gaTopics', icon: '🌏' },
  { nameKey: 'railwayGK', topicsKey: 'railwayGkTopics', icon: '🚂' },
  { nameKey: 'computerTechnical', topicsKey: 'computerTopics', icon: '💻' },
]

const testimonials = [
  { name: 'Ramesh Kumar', roleKey: 'selectedNtpc', stars: 5, textKey: 'testimonial1', location: 'Lucknow, UP' },
  { name: 'Priya Sharma', roleKey: 'selectedGroupD', stars: 5, textKey: 'testimonial2', location: 'Patna, Bihar' },
  { name: 'Arjun Reddy', roleKey: 'qualifiedAlp', stars: 5, textKey: 'testimonial3', location: 'Hyderabad, TS' },
]

const howItWorks = [
  { step: '01', titleKey: 'step1Title', descKey: 'step1Desc', icon: '📋' },
  { step: '02', titleKey: 'step2Title', descKey: 'step2Desc', icon: '📚' },
  { step: '03', titleKey: 'step3Title', descKey: 'step3Desc', icon: '✍️' },
  { step: '04', titleKey: 'step4Title', descKey: 'step4Desc', icon: '📈' },
]

function StarRow({ n }) {
  return <div className="flex gap-0.5">{Array(n).fill(0).map((_, i) => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}</div>
}

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-hero">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="absolute bottom-24 left-0 right-0 h-0.5 bg-gray-200" />
        <div className="absolute bottom-[94px] left-0 right-0 track-line opacity-60" />
        <div className="absolute bottom-20 text-2xl animate-train pointer-events-none select-none">🚂</div>

        <div className="hidden xl:block absolute top-36 right-12 card p-4 shadow-lg animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">✅</div>
            <div>
              <p className="text-xs text-gray-500 font-body">{t('resultDeclared') || 'Result Declared'}</p>
              <p className="text-sm font-bold text-navy-900 font-body">RRB NTPC 2024</p>
            </div>
          </div>
        </div>

        <div className="hidden xl:block absolute top-64 left-10 card p-4 shadow-lg animate-fade-up" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">🔥</div>
            <div>
              <p className="text-xs text-gray-500 font-body">{t('studyStreak') || 'Study Streak'}</p>
              <p className="text-sm font-bold text-navy-900 font-body">22 Days 🎯</p>
            </div>
          </div>
        </div>

        <div className="hidden xl:block absolute bottom-44 right-16 card p-4 shadow-lg animate-fade-up" style={{ animationDelay: '1s' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">📊</div>
            <div>
              <p className="text-xs text-gray-500 font-body">{t('mockTestScore') || 'Mock Test Score'}</p>
              <p className="text-sm font-bold text-navy-900 font-body">89/100 🏆</p>
            </div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 animate-fade-up">
            {examBadges.map(b => (
              <span key={b.label} className={`px-3 py-1.5 rounded-full text-xs font-semibold border font-body ${b.color}`}>{b.label}</span>
            ))}
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-navy-900 mb-6 animate-fade-up leading-tight" style={{ animationDelay: '0.1s' }}>
            {t('heroTitle') || 'Your Railway Dream'}<br />
            <span className="shimmer-text">{t('startsHere') || 'Starts Here'}</span>
          </h1>

          <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-body leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            {t('heroSubtitle') || "India's most comprehensive online preparation platform for"} <strong className="text-navy-900">RRB NTPC, Group D, ALP, JE & RPF</strong> {t('examinations') || 'examinations. Study smart. Score high. Get selected.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/register" className="btn-rail text-base py-3.5 px-8">
              {t('startPreparingFree') || 'Start Preparing Free'}
              <ArrowRight size={16} />
            </Link>
            <Link to="/features" className="btn-navy text-base py-3.5 px-8">
              <Play size={15} />
              {t('exploreFeatures') || 'Explore Features'}
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16 text-xs text-gray-500 font-body animate-fade-up" style={{ animationDelay: '0.35s' }}>
            {[t('noCreditCard') || '✅ No Credit Card Required', t('freeStudyMaterials') || '✅ Free Study Materials', t('worksOnMobile') || '✅ Works on Mobile & Desktop', t('available247') || '✅ Available 24/7'].map(txt => (
              <span key={txt}>{txt}</span>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {stats.map(s => (
              <div key={s.value} className="card p-4 text-center">
                <p className="font-display font-bold text-2xl text-rail-grad">{s.value}</p>
                <p className="text-gray-500 text-sm font-body mt-0.5">{t(s.labelKey) || s.labelKey}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXAMS COVERED ── */}
      <section className="py-16 bg-navy-950" style={{ background: '#0f1638' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white/40 text-center font-mono text-xs uppercase tracking-widest mb-8">{t('examsCovered') || 'Exams Covered on TrainYourMind'}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { code: 'RRB NTPC', full: t('ntpcFull') || 'Non-Technical Popular Categories', vacancies: '35,000+', icon: '🏢' },
              { code: 'Group D', full: t('groupDFull') || 'Level 1 Posts', vacancies: '1,03,769+', icon: '⚙️' },
              { code: 'RRB ALP', full: t('alpFull') || 'Assistant Loco Pilot', vacancies: '5,696+', icon: '🚆' },
              { code: 'RRB JE', full: t('jeFull') || 'Junior Engineer', vacancies: '7,951+', icon: '🔧' },
              { code: 'RPF', full: t('rpfFull') || 'Railway Protection Force', vacancies: '4,660+', icon: '🛡️' },
              { code: 'RRB MI', full: t('miFull') || 'Ministerial & Isolated', vacancies: '1,000+', icon: '📄' },
            ].map(ex => (
              <div key={ex.code} className="rounded-xl p-3.5 text-center cursor-pointer hover:bg-white/10 transition-colors border border-white/10" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="text-2xl mb-2">{ex.icon}</div>
                <p className="text-white font-display font-bold text-sm">{ex.code}</p>
                <p className="text-white/40 text-[10px] font-body mt-0.5 leading-snug">{ex.full}</p>
                <p className="text-rail-400 text-[10px] font-mono mt-1">{ex.vacancies} {t('posts') || 'posts'}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-tag mb-3 block">📦 {t('whatWeOffer') || 'What We Offer'}</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-navy-900 mb-5">
              {t('everythingYouNeed') || 'Everything You Need to'}<br /><span className="text-rail-grad">{t('crackRailwayExam') || 'Crack the Railway Exam'}</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto font-body">
              {t('platformDesc') || 'From syllabus-mapped notes to AI-analysed mock tests — one platform for complete railway exam preparation.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className="card-hover p-6 group">
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${f.color} group-hover:scale-110 transition-transform`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-navy-900 mb-2">{t(f.titleKey) || f.titleKey}</h3>
                <p className="text-gray-500 text-sm font-body leading-relaxed">{t(f.descKey) || f.descKey}</p>
                <div className="mt-4 flex items-center gap-1 text-rail-500 text-sm font-body font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('explore') || 'Explore'} <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUBJECTS COVERED ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag mb-3 block">📚 {t('completeSyllabus') || 'Complete Syllabus Coverage'}</span>
            <h2 className="font-display font-bold text-4xl text-navy-900 mb-4">
              {t('allSubjects') || 'All Subjects'}, <span className="text-rail-grad">{t('allTopics') || 'All Topics'}</span>
            </h2>
            <p className="text-gray-500 font-body">{t('syllabusAligned') || 'Aligned with the latest RRB exam patterns and official syllabus.'}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map((s, i) => (
              <div key={i} className="card p-5 flex items-start gap-4 hover:border-orange-200 hover:shadow-md transition-all">
                <span className="text-3xl flex-shrink-0">{s.icon}</span>
                <div>
                  <h4 className="font-display font-bold text-navy-900 text-sm mb-1">{t(s.nameKey) || s.nameKey}</h4>
                  <p className="text-gray-500 text-xs font-body leading-relaxed">{t(s.topicsKey) || s.topicsKey}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-tag mb-3 block">🛤️ {t('simpleProcess') || 'Simple 4-Step Process'}</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-navy-900 mb-5">
              {t('howItWorks') || 'How'} <span className="text-rail-grad">TrainYourMind</span> {t('works') || 'Works'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={i} className="relative text-center group">
                {i < 3 && (
                  <div className="hidden md:block absolute top-10 left-[55%] w-full h-0.5 bg-gradient-to-r from-orange-200 to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-2xl bg-white border-2 border-orange-100 flex items-center justify-center mx-auto mb-5 shadow-md group-hover:border-rail-400 group-hover:shadow-lg transition-all text-4xl">
                    {step.icon}
                  </div>
                  <span className="font-mono text-xs text-rail-400 font-bold">{step.step}</span>
                  <h3 className="font-display font-bold text-lg text-navy-900 mb-2 mt-1">{t(step.titleKey) || step.titleKey}</h3>
                  <p className="text-gray-500 text-sm font-body leading-relaxed">{t(step.descKey) || step.descKey}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-tag mb-3 block">🏆 {t('successStories') || 'Success Stories'}</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-navy-900 mb-4">
              {t('theyGotSelected') || 'They Got Selected.'}<br /><span className="text-rail-grad">{t('youCanToo') || 'You Can Too.'}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((tItem, i) => (
              <div key={i} className="card p-6 flex flex-col gap-4 hover:border-orange-200 hover:shadow-md transition-all">
                <StarRow n={tItem.stars} />
                <p className="text-gray-700 font-body text-sm leading-relaxed flex-1">"{t(tItem.textKey) || tItem.textKey}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-rail-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold font-display">{tItem.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-navy-900 font-semibold text-sm font-body">{tItem.name}</p>
                    <p className="text-rail-500 text-xs font-body font-semibold">{t(tItem.roleKey) || tItem.roleKey}</p>
                    <p className="text-gray-400 text-xs font-body">{tItem.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 bg-rail-grad">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-5xl mb-6">🚂</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-5">
            {t('yourJourneyBegins') || 'Your Railway Journey Begins Today'}
          </h2>
          <p className="text-orange-100 text-lg font-body mb-8 max-w-xl mx-auto">
            {t('joinMessage') || 'Join 50,000+ aspirants who trust TrainYourMind for structured, affordable, and flexible railway exam preparation.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="bg-white text-rail-600 font-bold py-3.5 px-8 rounded-xl hover:bg-orange-50 transition-colors inline-flex items-center gap-2 font-body shadow-lg">
              {t('registerFreeNow') || 'Register Free Now'} <ArrowRight size={16} />
            </Link>
            <Link to="/exams" className="border-2 border-white/40 text-white font-semibold py-3.5 px-8 rounded-xl hover:bg-white/10 transition-colors inline-flex items-center gap-2 font-body">
              {t('viewAllExams') || 'View All Exams'}
            </Link>
          </div>
          <p className="text-orange-200 text-xs font-body mt-6">{t('noCreditCardRequired') || 'No credit card required. Start learning in 2 minutes.'}</p>
        </div>
      </section>
    </div>
  )
}