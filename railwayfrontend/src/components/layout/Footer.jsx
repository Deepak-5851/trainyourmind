import { Link } from 'react-router-dom'
import { Train, Mail, Phone, MapPin } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  const examLinks = [
    { key: 'rrbNtpc', label: 'RRB NTPC' },
    { key: 'rrbGroupD', label: 'RRB Group D' },
    { key: 'rrbAlpTechnician', label: 'RRB ALP & Technician' },
    { key: 'rrbJe', label: 'RRB JE' },
    { key: 'rpfConstable', label: 'RPF Constable' },
    { key: 'rrbMi', label: 'RRB MI' },
  ]

  const platformLinks = [
    { key: 'studyMaterials', label: 'Study Materials' },
    { key: 'videoLectures', label: 'Video Lectures' },
    { key: 'mockTests', label: 'Mock Tests' },
    { key: 'practiceQuestions', label: 'Practice Questions' },
    { key: 'previousYearPapers', label: 'Previous Year Papers' },
    { key: 'currentAffairs', label: 'Current Affairs' },
  ]

  const companyLinks = [
    { key: 'aboutUs', label: 'About Us' },
    { key: 'blog', label: 'Blog' },
    { key: 'careers', label: 'Careers' },
    { key: 'privacyPolicy', label: 'Privacy Policy' },
    { key: 'termsOfService', label: 'Terms of Service' },
    { key: 'contactUs', label: 'Contact Us' },
  ]

  return (
    <footer className="bg-navy-950 text-white" style={{ background: '#0f1638' }}>
      {/* Train track decoration */}
      <div className="track-line opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-rail-500 flex items-center justify-center">
                <Train size={18} className="text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-sm leading-none">TrainYourMind</p>
                <p className="text-[10px] font-mono text-rail-400 tracking-wider mt-0.5">RAILWAY PREP</p>
              </div>
            </Link>
            <p className="text-white/50 text-sm font-body leading-relaxed mb-5">
              {t('footerDescription') || "India's trusted digital platform for Railway Recruitment Examination preparation. Self-paced, affordable, and accessible."}
            </p>
            <div className="space-y-2">
              {[
                { icon: Mail, text: 'support@trainyourmind.in' },
                { icon: Phone, text: '+91 98765 43210' },
                { icon: MapPin, text: t('newDelhi') || 'New Delhi, India' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/40 text-xs font-body">
                  <Icon size={12} className="text-rail-400" />{text}
                </div>
              ))}
            </div>
          </div>

          {/* Exams */}
          <div>
            <h4 className="font-display font-semibold text-sm text-white mb-4">{t('railwayExams') || 'Railway Exams'}</h4>
            <ul className="space-y-2.5">
              {examLinks.map(e => (
                <li key={e.label}><a href="#" className="text-white/50 hover:text-rail-400 text-sm font-body transition-colors">{t(e.key) || e.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-display font-semibold text-sm text-white mb-4">{t('platform') || 'Platform'}</h4>
            <ul className="space-y-2.5">
              {platformLinks.map(p => (
                <li key={p.label}><a href="#" className="text-white/50 hover:text-rail-400 text-sm font-body transition-colors">{t(p.key) || p.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold text-sm text-white mb-4">{t('company') || 'Company'}</h4>
            <ul className="space-y-2.5">
              {companyLinks.map(l => (
                <li key={l.label}><a href="#" className="text-white/50 hover:text-rail-400 text-sm font-body transition-colors">{t(l.key) || l.label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm font-body">
            © 2024 TrainYourMind. {t('allRightsReserved') || 'All rights reserved.'} | {t('madeWithLove') || 'Made with ❤️ for Railway Aspirants'}
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/30 text-xs font-mono">{t('platformOnline') || 'Platform Online'}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}