import { Link } from 'react-router-dom'
import { ArrowRight, Users, BookOpen, Clock, FileText } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const exams = [
  {
    code: 'RRB NTPC', emoji: '🏢',
    fullKey: 'ntpcFull',
    color: 'border-blue-200 bg-blue-50',
    headerColor: 'bg-blue-600',
    vacancy: '35,000+', 
    levelKey: 'graduate12th',
    duration: '90 Minutes', 
    questions: 100,
    subjectsKeys: ['mathematics', 'generalIntelligence', 'generalAwareness', 'currentAffairs'],
    descKey: 'ntpcDesc',
    stagesKeys: ['cbtStage1', 'cbtStage2', 'typingTest', 'documentVerification'],
  },
  {
    code: 'RRB Group D', emoji: '⚙️',
    fullKey: 'groupDFull',
    color: 'border-orange-200 bg-orange-50',
    headerColor: 'bg-rail-500',
    vacancy: '1,03,769+', 
    levelKey: 'tenthPassIti',
    duration: '90 Minutes', 
    questions: 100,
    subjectsKeys: ['mathematics', 'generalIntelligence', 'generalScience', 'generalAwarenessCurrent'],
    descKey: 'groupDDesc',
    stagesKeys: ['cbt', 'pet', 'documentVerification', 'medicalExamination'],
  },
  {
    code: 'RRB ALP', emoji: '🚆',
    fullKey: 'alpFull',
    color: 'border-green-200 bg-green-50',
    headerColor: 'bg-green-600',
    vacancy: '5,696+', 
    levelKey: 'tenthItiDiploma',
    duration: '60 Minutes (each)', 
    questions: 75,
    subjectsKeys: ['mathematics', 'generalIntelligence', 'basicScienceEngineering', 'technicalTradeSubjects'],
    descKey: 'alpDesc',
    stagesKeys: ['cbtStage1', 'cbtStage2PartAB', 'computerAptitudeTest', 'documentVerification'],
  },
  {
    code: 'RRB JE', emoji: '🔧',
    fullKey: 'jeFull',
    color: 'border-purple-200 bg-purple-50',
    headerColor: 'bg-purple-600',
    vacancy: '7,951+', 
    levelKey: 'diplomaBeBtech',
    duration: '90 Minutes', 
    questions: 100,
    subjectsKeys: ['mathematics', 'physicsChemistry', 'computerBasics', 'technicalSubjects'],
    descKey: 'jeDesc',
    stagesKeys: ['cbtStage1', 'cbtStage2', 'documentVerification', 'medicalExamination'],
  },
  {
    code: 'RPF Constable', emoji: '🛡️',
    fullKey: 'rpfFull',
    color: 'border-red-200 bg-red-50',
    headerColor: 'bg-red-600',
    vacancy: '4,660+', 
    levelKey: 'tenthPass',
    duration: '90 Minutes', 
    questions: 120,
    subjectsKeys: ['generalAwareness', 'arithmetic', 'generalIntelligenceReasoning'],
    descKey: 'rpfDesc',
    stagesKeys: ['cbt', 'pet', 'pmt', 'documentVerification'],
  },
  {
    code: 'RRB MI', emoji: '📄',
    fullKey: 'miFull',
    color: 'border-teal-200 bg-teal-50',
    headerColor: 'bg-teal-600',
    vacancy: '1,000+', 
    levelKey: 'graduate',
    duration: '90 Minutes', 
    questions: 100,
    subjectsKeys: ['generalAwareness', 'arithmetic', 'generalIntelligence', 'subjectSpecific'],
    descKey: 'miDesc',
    stagesKeys: ['cbt', 'skillTest', 'documentVerification'],
  },
]

export default function ExamsPage() {
  const { t } = useLanguage()

  // Subject name mappings
  const getSubjectName = (key) => {
    const subjects = {
      mathematics: t('mathematics') || 'Mathematics',
      generalIntelligence: t('generalIntelligence') || 'General Intelligence & Reasoning',
      generalAwareness: t('generalAwareness') || 'General Awareness',
      currentAffairs: t('currentAffairs') || 'Current Affairs',
      generalScience: t('generalScience') || 'General Science',
      generalAwarenessCurrent: t('generalAwarenessCurrent') || 'General Awareness & Current Affairs',
      basicScienceEngineering: t('basicScienceEngineering') || 'Basic Science & Engineering',
      technicalTradeSubjects: t('technicalTradeSubjects') || 'Technical Trade Subjects',
      physicsChemistry: t('physicsChemistry') || 'Physics & Chemistry',
      computerBasics: t('computerBasics') || 'Computer Basics',
      technicalSubjects: t('technicalSubjects') || 'Technical Subjects (Branch-wise)',
      arithmetic: t('arithmetic') || 'Arithmetic',
      generalIntelligenceReasoning: t('generalIntelligenceReasoning') || 'General Intelligence & Reasoning',
      subjectSpecific: t('subjectSpecific') || 'Subject-specific',
    }
    return subjects[key] || key
  }

  // Stage name mappings
  const getStageName = (key) => {
    const stages = {
      cbtStage1: t('cbtStage1') || 'CBT Stage 1',
      cbtStage2: t('cbtStage2') || 'CBT Stage 2',
      typingTest: t('typingTest') || 'Typing Test / Skill Test',
      documentVerification: t('documentVerification') || 'Document Verification',
      cbt: t('cbt') || 'CBT',
      pet: t('pet') || 'Physical Efficiency Test (PET)',
      medicalExamination: t('medicalExamination') || 'Medical Examination',
      cbtStage2PartAB: t('cbtStage2PartAB') || 'CBT Stage 2 (Part A + Part B)',
      computerAptitudeTest: t('computerAptitudeTest') || 'Computer Based Aptitude Test',
      pmt: t('pmt') || 'Physical Measurement Test (PMT)',
      skillTest: t('skillTest') || 'Skill Test / Typing Test',
    }
    return stages[key] || key
  }

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-tag mb-4 block">🚂 {t('railwayRecruitmentBoard') || 'Railway Recruitment Board'}</span>
          <h1 className="font-display font-bold text-5xl sm:text-6xl text-navy-900 mb-5 leading-tight">
            {t('allRailwayExams') || 'All Railway Exams,'}<br /><span className="text-rail-grad">{t('onePlatform') || 'One Platform'}</span>
          </h1>
          <p className="text-gray-600 text-xl font-body max-w-2xl mx-auto">
            {t('examInfo') || 'Detailed exam info, syllabus, selection process, and targeted preparation resources for every RRB recruitment.'}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {exams.map((ex, i) => (
              <div key={i} className={`card border-2 ${ex.color} overflow-hidden`}>
                {/* Header bar */}
                <div className={`${ex.headerColor} px-6 py-4 flex flex-wrap items-center justify-between gap-3`}>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{ex.emoji}</span>
                    <div>
                      <p className="font-display font-bold text-xl text-white">{ex.code}</p>
                      <p className="text-white/70 text-sm font-body">{t(ex.fullKey) || ex.fullKey}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white/80 text-sm font-body">
                    <span className="flex items-center gap-1.5"><Users size={14} />{ex.vacancy} {t('vacancies') || 'vacancies'}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} />{ex.duration}</span>
                    <span className="flex items-center gap-1.5"><FileText size={14} />{ex.questions} {t('questions') || 'Questions'}</span>
                  </div>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Info */}
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <p className="font-body font-semibold text-navy-900 text-sm mb-1">{t('aboutThisExam') || 'About this Exam'}</p>
                      <p className="text-gray-600 text-sm font-body leading-relaxed">{t(ex.descKey) || ex.descKey}</p>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-navy-900 text-sm mb-2">{t('subjectsCovered') || 'Subjects Covered'}</p>
                      <div className="flex flex-wrap gap-2">
                        {ex.subjectsKeys.map(s => (
                          <span key={s} className="px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 font-body">{getSubjectName(s)}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-navy-900 text-sm mb-2">{t('eligibility') || 'Eligibility'}</p>
                      <span className="badge badge-free">{t(ex.levelKey) || ex.levelKey}</span>
                    </div>
                  </div>

                  {/* Selection Process */}
                  <div>
                    <p className="font-body font-semibold text-navy-900 text-sm mb-3">{t('selectionProcess') || 'Selection Process'}</p>
                    <div className="space-y-2">
                      {ex.stagesKeys.map((stage, j) => (
                        <div key={j} className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center flex-shrink-0">
                            <span className="text-[10px] font-mono font-bold text-gray-500">{j+1}</span>
                          </div>
                          <span className="text-sm text-gray-700 font-body">{getStageName(stage)}</span>
                        </div>
                      ))}
                    </div>
                    <Link to="/study-materials" className="btn-rail mt-5 w-full justify-center py-2.5">
                      {t('startPreparing') || 'Start Preparing'} <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}