import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Train, LayoutDashboard, BookOpen, Video, ClipboardList,
  BarChart2, Bookmark, User, LogOut, Trophy, Settings, ChevronRight
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import clsx from 'clsx'

export default function Sidebar() {
  const loc = useLocation()
  const nav = useNavigate()
  const { user, logout } = useAuth()
  const { t } = useLanguage()

  const navItems = [
    { icon: LayoutDashboard, label: t('dashboard') || 'Dashboard', to: '/dashboard' },
    { icon: BookOpen,        label: t('studyMaterials') || 'Study Materials', to: '/study-materials' },
    { icon: Video,           label: t('videoLectures') || 'Video Lectures', to: '/videos' },
    { icon: ClipboardList,   label: t('mockTests') || 'Mock Tests', to: '/mock-tests' },
    { icon: BarChart2,       label: t('myProgress') || 'My Progress', to: '/progress' },
    { icon: Bookmark,        label: t('bookmarks') || 'Bookmarks', to: '/bookmarks' },
    { icon: Trophy,          label: t('achievements') || 'Achievements', to: '/achievements' },
  ]

  const bottomItems = [
    { icon: User,     label: t('myProfile') || 'My Profile', to: '/profile' },
    { icon: Settings, label: t('settings') || 'Settings', to: '/settings' },
  ]

  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-navy-950 flex flex-col z-40 hidden lg:flex" style={{ background: '#0f1638' }}>

      {/* Logo */}
      <div className="p-5 border-b border-white/10">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-rail-500 flex items-center justify-center">
            <Train size={18} className="text-white" />
          </div>
          <div>
            <p className="font-display font-bold text-white text-sm leading-none">TrainYourMind</p>
            <p className="text-[10px] font-mono text-rail-400 tracking-widest mt-0.5">RAILWAY PREP</p>
          </div>
        </Link>
      </div>

      {/* User pill */}
      <div className="px-4 py-3 border-b border-white/10">
        <Link to="/profile" className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
          <div className="w-8 h-8 rounded-lg bg-rail-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm font-display">{user?.username?.[0]?.toUpperCase() || 'U'}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold font-body truncate">{user?.username || (t('aspirant') || 'Aspirant')}</p>
            <p className="text-white/40 text-xs font-body">{t('railwayAspirant') || 'Railway Aspirant'}</p>
          </div>
          <ChevronRight size={13} className="text-white/30 flex-shrink-0" />
        </Link>
      </div>

      {/* Exam categories quick links */}
      <div className="px-4 py-3 border-b border-white/10">
        <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-2">{t('yourExam') || 'Your Exam'}</p>
        <div className="flex flex-wrap gap-1.5">
          {['RRB NTPC', 'Group D', 'ALP'].map(ex => (
            <span key={ex} className="px-2 py-0.5 rounded-md bg-rail-500/20 text-rail-300 text-[10px] font-mono cursor-pointer hover:bg-rail-500/30 transition-colors">{ex}</span>
          ))}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest px-2 py-2">{t('menu') || 'Menu'}</p>
        {navItems.map(({ icon: Icon, label, to }) => (
          <Link key={to} to={to} className={clsx(
            loc.pathname === to
              ? 'flex items-center gap-3 px-3 py-2.5 rounded-xl text-rail-400 bg-rail-500/15 font-semibold font-body text-sm border border-rail-500/20'
              : 'flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-all font-body text-sm font-medium'
          )}>
            <Icon size={16} />
            <span>{label}</span>
            {loc.pathname === to && <div className="ml-auto w-1 h-4 rounded-full bg-rail-400" />}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/10 space-y-0.5">
        {bottomItems.map(({ icon: Icon, label, to }) => (
          <Link key={to} to={to} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all font-body text-sm font-medium">
            <Icon size={16} /><span>{label}</span>
          </Link>
        ))}
        <button onClick={async () => { await logout(); nav('/') }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-all font-body text-sm font-medium">
          <LogOut size={16} /><span>{t('signOut') || 'Sign Out'}</span>
        </button>
      </div>
    </aside>
  )
}