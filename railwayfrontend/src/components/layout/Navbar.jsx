import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronRight, Bell, User, Train, Languages } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import clsx from 'clsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [showLangMenu, setShowLangMenu] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const { language, changeLanguage, t, languageNames, languageFlags } = useLanguage()
  const loc = useLocation()
  const nav = useNavigate()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { to: '/', label: t('home') || 'Home' },
    { to: '/features', label: t('features') || 'Features' },
    { to: '/exams', label: t('exams') || 'Exams' },
    { to: '/study-materials', label: t('study') || 'Study' },
    { to: '/mock-tests', label: t('mockTests') || 'Mock Tests' },
  ]

  const languages = [
    { code: 'english', name: languageNames.english, flag: languageFlags.english },
    { code: 'tamil', name: languageNames.tamil, flag: languageFlags.tamil },
  ]

  const currentLanguage = languages.find(l => l.code === language)

  return (
    <nav className={clsx(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-100 dark:bg-navy-950/95 dark:border-gray-800' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-rail-500 flex items-center justify-center shadow-md shadow-orange-200 group-hover:bg-rail-600 transition-colors">
              <Train size={18} className="text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-navy-900 dark:text-white leading-none block">
                TrainYourMind
              </span>
              <span className="text-[10px] font-mono text-rail-500 leading-none tracking-wider">RAILWAY PREP</span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={clsx('nav-link', loc.pathname === l.to && 'nav-link-active text-rail-600')}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-2 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <Languages size={16} className="text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{currentLanguage?.name}</span>
                <ChevronRight size={14} className={`text-gray-400 transition-transform ${showLangMenu ? 'rotate-90' : ''}`} />
              </button>
              
              {showLangMenu && (
                <div className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code)
                        setShowLangMenu(false)
                        setTimeout(() => window.location.reload(), 100)
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                        language === lang.code
                          ? 'bg-rail-50 dark:bg-rail-900/30 text-rail-600 dark:text-rail-400'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.name}</span>
                      {language === lang.code && (
                        <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                <button className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors">
                  <Bell size={18} />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rail-500" />
                </button>
                <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-orange-50 dark:hover:bg-rail-900/30 transition-colors">
                  <div className="w-7 h-7 rounded-lg bg-navy-900 flex items-center justify-center">
                    <span className="text-white font-bold text-xs font-display">{user?.username?.[0]?.toUpperCase() || 'U'}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{user?.username}</span>
                </Link>
                <button onClick={async () => { await logout(); nav('/') }} className="btn-outline py-2 px-4">
                  {t('signOut') || 'Sign Out'}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">{t('signIn') || 'Sign In'}</Link>
                <Link to="/register" className="btn-rail">
                  {t('startFree') || 'Start Free'} <ChevronRight size={14} />
                </Link>
              </>
            )}
          </div>

          {/* Mobile */}
          <button className="md:hidden p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-lg animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={clsx('block nav-link', loc.pathname === l.to && 'nav-link-active')}
                onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            
            {/* Mobile Language Selector */}
            <div className="pt-2 pb-1">
              <p className="text-xs text-gray-500 dark:text-gray-400 px-3 py-1">{t('selectLanguage') || 'Select Language'}</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      changeLanguage(lang.code)
                      setTimeout(() => window.location.reload(), 100)
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      language === lang.code
                        ? 'bg-rail-50 dark:bg-rail-900/30 text-rail-600 dark:text-rail-400'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="btn-navy justify-center" onClick={() => setOpen(false)}>
                    {t('dashboard') || 'Dashboard'}
                  </Link>
                  <button onClick={async () => { await logout(); nav('/'); setOpen(false) }} className="btn-ghost justify-center py-2">
                    {t('signOut') || 'Sign Out'}
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-outline justify-center" onClick={() => setOpen(false)}>
                    {t('signIn') || 'Sign In'}
                  </Link>
                  <Link to="/register" className="btn-rail justify-center" onClick={() => setOpen(false)}>
                    {t('startFree') || 'Register Free'}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}