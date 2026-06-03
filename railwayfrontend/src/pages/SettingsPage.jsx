// src/pages/SettingsPage.jsx
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { userService } from '../services/api'
import { 
  Settings, Bell, Moon, Sun, Globe, Volume2, 
  Monitor, Save, Loader, ChevronRight, Shield, 
  Eye, Trash2, CheckCircle, AlertCircle, 
  VolumeX, Volume1, Volume2 as VolumeIcon, Languages, Smartphone
} from 'lucide-react'
import toast from 'react-hot-toast'

export function SettingsPage() {
  const { user, logout, updateUser } = useAuth()
  const { language, changeLanguage, t, languageNames } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeSection, setActiveSection] = useState('preferences')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
  const [settings, setSettings] = useState({
    // Appearance
    theme: 'light',
    fontSize: 'medium',
    compactMode: false,
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    testReminders: true,
    studyReminders: true,
    achievementAlerts: true,
    
    // Language & Region
    language: 'english',
    timezone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY',
    
    // Privacy
    profileVisibility: 'public',
    showProgress: true,
    shareAchievements: true,
    
    // Accessibility
    highContrast: false,
    reduceMotion: false,
    
    // Audio
    soundEffects: true,
    voiceGuidance: false,
    volumeLevel: 80,
    
    // General
    defaultView: 'dashboard',
    itemsPerPage: 20,
    autoSave: true
  })

  useEffect(() => {
    loadSettings()
  }, [])

  // Apply settings to DOM when they change
  useEffect(() => {
    applyTheme(settings.theme)
    applyFontSize(settings.fontSize)
    applyCompactMode(settings.compactMode)
    applyHighContrast(settings.highContrast)
    applyReduceMotion(settings.reduceMotion)
  }, [settings.theme, settings.fontSize, settings.compactMode, settings.highContrast, settings.reduceMotion])

  const loadSettings = async () => {
    try {
      setLoading(true)
      
      // Load from localStorage first
      const savedSettings = localStorage.getItem('app_settings')
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings)
        setSettings(prev => ({ ...prev, ...parsed }))
      }
      
      // Load language from language context
      if (language) {
        setSettings(prev => ({ ...prev, language: language }))
      }
      
      // Then try to load from backend
      if (user?.id) {
        try {
          const userData = await userService.getUserById(user.id)
          const backendSettings = userData.settings || {}
          setSettings(prev => ({ ...prev, ...backendSettings }))
        } catch (err) {
          console.log('Could not fetch settings from backend')
        }
      }
    } catch (error) {
      console.error('Failed to load settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const saveSettings = async () => {
    try {
      setSaving(true)
      
      // Save to localStorage
      localStorage.setItem('app_settings', JSON.stringify(settings))
      
      // Save language separately
      if (settings.language !== language) {
        changeLanguage(settings.language)
      }
      
      // Save to backend if user is logged in
      if (user?.id) {
        try {
          await userService.updateUser(user.id, {
            settings: settings,
            theme: settings.theme,
            preferredLanguage: settings.language
          })
          
          // Update auth context if needed
          if (updateUser) {
            const updatedUser = { ...user, settings: settings }
            updateUser(updatedUser)
          }
        } catch (err) {
          console.log('Could not save settings to backend')
        }
      }
      
      toast.success(t('success') || 'Settings saved successfully!')
      
      // Reload page to apply language changes
      if (settings.language !== language) {
        setTimeout(() => window.location.reload(), 1000)
      }
    } catch (error) {
      console.error('Failed to save settings:', error)
      toast.error(t('error') || 'Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  // Apply Theme
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
      document.body.classList.add('dark')
      document.body.style.backgroundColor = '#1a1a2e'
      document.body.style.color = '#ffffff'
    } else {
      document.documentElement.classList.remove('dark')
      document.body.classList.remove('dark')
      document.body.style.backgroundColor = ''
      document.body.style.color = ''
    }
  }

  // Apply Font Size
  const applyFontSize = (size) => {
    const root = document.documentElement
    if (size === 'small') {
      root.style.fontSize = '14px'
    } else if (size === 'medium') {
      root.style.fontSize = '16px'
    } else if (size === 'large') {
      root.style.fontSize = '18px'
    }
  }

  // Apply Compact Mode
  const applyCompactMode = (compact) => {
    if (compact) {
      document.body.classList.add('compact-mode')
      const style = document.createElement('style')
      style.id = 'compact-mode-styles'
      if (!document.getElementById('compact-mode-styles')) {
        style.textContent = `
          .compact-mode .card { padding: 0.75rem !important; }
          .compact-mode .p-4 { padding: 0.5rem !important; }
          .compact-mode .gap-4 { gap: 0.5rem !important; }
          .compact-mode .mb-6 { margin-bottom: 0.75rem !important; }
        `
        document.head.appendChild(style)
      }
    } else {
      document.body.classList.remove('compact-mode')
      const style = document.getElementById('compact-mode-styles')
      if (style) style.remove()
    }
  }

  // Apply High Contrast
  const applyHighContrast = (highContrast) => {
    if (highContrast) {
      const style = document.createElement('style')
      style.id = 'high-contrast-styles'
      if (!document.getElementById('high-contrast-styles')) {
        style.textContent = `
          .high-contrast body { filter: contrast(150%); }
          .high-contrast .card { border-width: 2px !important; }
          .high-contrast .text-gray-500 { color: #666666 !important; }
        `
        document.head.appendChild(style)
        document.body.classList.add('high-contrast')
      }
    } else {
      document.body.classList.remove('high-contrast')
      const style = document.getElementById('high-contrast-styles')
      if (style) style.remove()
    }
  }

  // Apply Reduce Motion
  const applyReduceMotion = (reduce) => {
    if (reduce) {
      const style = document.createElement('style')
      style.id = 'reduce-motion-styles'
      if (!document.getElementById('reduce-motion-styles')) {
        style.textContent = `
          .reduce-motion * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        `
        document.head.appendChild(style)
        document.body.classList.add('reduce-motion')
      }
    } else {
      document.body.classList.remove('reduce-motion')
      const style = document.getElementById('reduce-motion-styles')
      if (style) style.remove()
    }
  }

  // Handle setting changes
  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const sections = [
    { id: 'preferences', label: t('preferences') || 'Preferences', icon: Settings },
    { id: 'appearance', label: t('appearance') || 'Appearance', icon: Monitor },
    { id: 'notifications', label: t('notifications') || 'Notifications', icon: Bell },
    { id: 'language', label: t('languageRegion') || 'Language & Region', icon: Languages },
    { id: 'privacy', label: t('privacy') || 'Privacy', icon: Shield },
    { id: 'accessibility', label: t('accessibility') || 'Accessibility', icon: Eye },
    { id: 'audio', label: t('audio') || 'Audio', icon: Volume2 },
  ]

  const handleDeleteAccount = async () => {
    try {
      setLoading(true)
      if (user?.id) {
        try {
          await userService.deleteUser(user.id)
        } catch (err) {
          console.log('Could not delete account from backend')
        }
      }
      // Clear all localStorage
      localStorage.clear()
      toast.success('Account deleted successfully')
      await logout()
      window.location.href = '/login'
    } catch (error) {
      console.error('Failed to delete account:', error)
      toast.error('Failed to delete account')
    } finally {
      setLoading(false)
      setShowDeleteConfirm(false)
    }
  }

  const VolumeSlider = () => {
    const Icon = settings.volumeLevel === 0 ? VolumeX : settings.volumeLevel < 50 ? Volume1 : VolumeIcon
    return <Icon size={16} className="text-gray-400" />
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
        <p className="section-tag mb-2">⚙️ {t('preferences') || 'Preferences'}</p>
        <h1 className="font-display font-bold text-4xl text-navy-900">{t('settings') || 'Settings'}</h1>
        <p className="text-gray-500 font-body mt-2">Customize your learning experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-4 sticky top-24">
            <nav className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-rail-50 text-rail-600'
                      : 'hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <section.icon size={18} />
                  <span className="flex-1 text-left text-sm font-body">{section.label}</span>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="card p-6">
            {/* Preferences Section */}
            {activeSection === 'preferences' && (
              <div>
                <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
                  {t('preferences') || 'General Preferences'}
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default View
                    </label>
                    <select 
                      className="input max-w-xs"
                      value={settings.defaultView}
                      onChange={(e) => updateSetting('defaultView', e.target.value)}
                    >
                      <option value="dashboard">Dashboard</option>
                      <option value="study-materials">Study Materials</option>
                      <option value="videos">Videos</option>
                      <option value="mock-tests">Mock Tests</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Items Per Page
                    </label>
                    <select 
                      className="input max-w-xs"
                      value={settings.itemsPerPage}
                      onChange={(e) => updateSetting('itemsPerPage', parseInt(e.target.value))}
                    >
                      <option value="10">10</option>
                      <option value="20">20</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-700">Compact Mode</p>
                      <p className="text-xs text-gray-400">Show more content in less space</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={settings.compactMode}
                        onChange={(e) => updateSetting('compactMode', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-700">Auto-save Progress</p>
                      <p className="text-xs text-gray-400">Automatically save your learning progress</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={settings.autoSave}
                        onChange={(e) => updateSetting('autoSave', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Section */}
            {activeSection === 'appearance' && (
              <div>
                <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
                  {t('appearance') || 'Appearance'}
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      {t('theme') || 'Theme'}
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { name: t('light') || 'Light', value: 'light', icon: Sun },
                        { name: t('dark') || 'Dark', value: 'dark', icon: Moon },
                        { name: t('system') || 'System', value: 'system', icon: Monitor }
                      ].map((theme) => (
                        <button
                          key={theme.value}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            settings.theme === theme.value
                              ? 'border-rail-500 bg-rail-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => updateSetting('theme', theme.value)}
                        >
                          <div className="flex items-center justify-center mb-2">
                            <theme.icon size={20} className={settings.theme === theme.value ? 'text-rail-500' : 'text-gray-500'} />
                          </div>
                          <span className="text-xs font-body">{theme.name}</span>
                          {settings.theme === theme.value && (
                            <CheckCircle size={12} className="text-rail-500 mx-auto mt-1" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('fontSize') || 'Font Size'}
                    </label>
                    <div className="flex gap-2">
                      {[
                        { name: t('small') || 'Small', value: 'small', sample: 'Aa' },
                        { name: t('medium') || 'Medium', value: 'medium', sample: 'Aa' },
                        { name: t('large') || 'Large', value: 'large', sample: 'Aa' }
                      ].map((size) => (
                        <button
                          key={size.value}
                          className={`px-4 py-2 rounded-lg border transition-colors ${
                            settings.fontSize === size.value
                              ? 'bg-rail-500 text-white border-rail-500'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => updateSetting('fontSize', size.value)}
                        >
                          <span className={size.value === 'small' ? 'text-sm' : size.value === 'large' ? 'text-lg' : 'text-base'}>
                            {size.sample}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Section */}
            {activeSection === 'notifications' && (
              <div>
                <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
                  {t('notifications') || 'Notifications'}
                </h2>
                
                <div className="space-y-4">
                  {[
                    { id: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email' },
                    { id: 'pushNotifications', label: 'Push Notifications', desc: 'Receive browser notifications' },
                    { id: 'testReminders', label: 'Test Reminders', desc: 'Get reminded about upcoming tests' },
                    { id: 'studyReminders', label: 'Study Reminders', desc: 'Daily study goal reminders' },
                    { id: 'achievementAlerts', label: 'Achievement Alerts', desc: 'Get notified when you earn achievements' },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                      <div>
                        <p className="font-medium text-gray-700">{item.label}</p>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={settings[item.id]}
                          onChange={(e) => updateSetting(item.id, e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                      </label>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-600 flex items-center gap-2">
                    <AlertCircle size={14} />
                    Changes will take effect after saving
                  </p>
                </div>
              </div>
            )}

            {/* Language Section - ONLY ENGLISH AND TAMIL */}
            {activeSection === 'language' && (
              <div>
                <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
                  {t('languageRegion') || 'Language & Region'}
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Display Language
                    </label>
                    <div className="grid grid-cols-2 gap-3 max-w-md">
                      {/* English Option */}
                      <button
                        onClick={() => {
                          updateSetting('language', 'english')
                          toast.success('English selected. Page will reload.')
                        }}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          settings.language === 'english'
                            ? 'border-rail-500 bg-rail-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-3xl block mb-2">🇬🇧</span>
                          <span className={`text-base font-medium ${
                            settings.language === 'english' ? 'text-rail-600' : 'text-gray-700'
                          }`}>
                            English
                          </span>
                          {settings.language === 'english' && (
                            <CheckCircle size={14} className="text-rail-500 mx-auto mt-2" />
                          )}
                        </div>
                      </button>

                      {/* Tamil Option */}
                      <button
                        onClick={() => {
                          updateSetting('language', 'tamil')
                          toast.success('தமிழ் தேர்வு செய்யப்பட்டது. பக்கம் மீண்டும் ஏற்றப்படும்.')
                        }}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          settings.language === 'tamil'
                            ? 'border-rail-500 bg-rail-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-center">
                          <span className="text-3xl block mb-2">🇮🇳</span>
                          <span className={`text-base font-medium ${
                            settings.language === 'tamil' ? 'text-rail-600' : 'text-gray-700'
                          }`}>
                            தமிழ்
                          </span>
                          {settings.language === 'tamil' && (
                            <CheckCircle size={14} className="text-rail-500 mx-auto mt-2" />
                          )}
                        </div>
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-3">
                      {settings.language === 'english' ? 'Current language: English' : 'தற்போதைய மொழி: தமிழ்'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Timezone
                    </label>
                    <select 
                      className="input max-w-xs"
                      value={settings.timezone}
                      onChange={(e) => updateSetting('timezone', e.target.value)}
                    >
                      <option value="Asia/Kolkata">India (IST)</option>
                      <option value="Asia/Dubai">UAE (GST)</option>
                      <option value="Asia/Singapore">Singapore (SGT)</option>
                      <option value="America/New_York">New York (EST)</option>
                      <option value="Europe/London">London (GMT)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date Format
                    </label>
                    <select 
                      className="input max-w-xs"
                      value={settings.dateFormat}
                      onChange={(e) => updateSetting('dateFormat', e.target.value)}
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Privacy Section */}
            {activeSection === 'privacy' && (
              <div>
                <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
                  {t('privacy') || 'Privacy Settings'}
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Visibility
                    </label>
                    <div className="flex gap-2">
                      {[
                        { value: 'public', label: 'Public', desc: 'Anyone can see your profile' },
                        { value: 'private', label: 'Private', desc: 'Only you can see your profile' },
                        { value: 'friends', label: 'Friends', desc: 'Only friends can see your profile' }
                      ].map((visibility) => (
                        <button
                          key={visibility.value}
                          className={`flex-1 px-4 py-2 rounded-lg border transition-colors ${
                            settings.profileVisibility === visibility.value
                              ? 'bg-rail-500 text-white border-rail-500'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => updateSetting('profileVisibility', visibility.value)}
                        >
                          <div className="text-sm font-medium">{visibility.label}</div>
                          <div className="text-xs opacity-75">{visibility.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-700">Show Progress</p>
                      <p className="text-xs text-gray-400">Display your learning progress publicly</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={settings.showProgress}
                        onChange={(e) => updateSetting('showProgress', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-700">Share Achievements</p>
                      <p className="text-xs text-gray-400">Allow others to see your achievements</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={settings.shareAchievements}
                        onChange={(e) => updateSetting('shareAchievements', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="mt-8 pt-6 border-t border-red-200">
                  <h3 className="font-display font-semibold text-lg text-red-600 mb-4">
                    Danger Zone
                  </h3>
                  
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete Account
                  </button>
                  <p className="text-xs text-gray-400 mt-2">
                    This action cannot be undone. All your data will be permanently deleted.
                  </p>
                </div>
              </div>
            )}

            {/* Accessibility Section */}
            {activeSection === 'accessibility' && (
              <div>
                <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
                  {t('accessibility') || 'Accessibility'}
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-700">High Contrast</p>
                      <p className="text-xs text-gray-400">Increase contrast for better visibility</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={settings.highContrast}
                        onChange={(e) => updateSetting('highContrast', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-700">Reduce Motion</p>
                      <p className="text-xs text-gray-400">Minimize animations and transitions</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={settings.reduceMotion}
                        onChange={(e) => updateSetting('reduceMotion', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Audio Section */}
            {activeSection === 'audio' && (
              <div>
                <h2 className="font-display font-semibold text-xl text-navy-900 mb-6">
                  {t('audio') || 'Audio Settings'}
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-700">Sound Effects</p>
                      <p className="text-xs text-gray-400">Play sounds for notifications and actions</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={settings.soundEffects}
                        onChange={(e) => updateSetting('soundEffects', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-700">Voice Guidance</p>
                      <p className="text-xs text-gray-400">Enable voice assistance for navigation</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={settings.voiceGuidance}
                        onChange={(e) => updateSetting('voiceGuidance', e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rail-500"></div>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Volume Level
                    </label>
                    <div className="flex items-center gap-4">
                      <VolumeSlider />
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={settings.volumeLevel}
                        onChange={(e) => updateSetting('volumeLevel', parseInt(e.target.value))}
                        className="flex-1"
                      />
                      <span className="text-sm font-medium text-gray-600 min-w-[40px]">
                        {settings.volumeLevel}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
              <button
                onClick={loadSettings}
                disabled={saving}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
              <button
                onClick={saveSettings}
                disabled={saving}
                className="btn-rail"
              >
                {saving ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={15} />
                    Save Settings
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md mx-4">
            <h3 className="font-display font-bold text-xl text-red-600 mb-2">
              Delete Account
            </h3>
            <p className="text-gray-500 font-body mb-4">
              Are you absolutely sure? This action cannot be undone. All your data, including progress, achievements, and bookmarks, will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                {loading ? 'Deleting...' : 'Delete Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}