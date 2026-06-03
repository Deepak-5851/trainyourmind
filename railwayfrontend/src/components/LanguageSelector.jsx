// src/components/LanguageSelector.jsx
import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { Languages, ChevronDown, Check } from 'lucide-react'

export default function LanguageSelector() {
  const { language, changeLanguage, languageNames, languageFlags, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const languages = [
    { code: 'english', name: languageNames.english, flag: languageFlags.english },
    { code: 'hindi', name: languageNames.hindi, flag: languageFlags.hindi },
    { code: 'tamil', name: languageNames.tamil, flag: languageFlags.tamil },
    { code: 'telugu', name: languageNames.telugu, flag: languageFlags.telugu },
    { code: 'bengali', name: languageNames.bengali, flag: languageFlags.bengali },
  ]

  const currentLanguage = languages.find(l => l.code === language)

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <Languages size={18} className="text-gray-600 dark:text-gray-400" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {currentLanguage?.flag} {currentLanguage?.name}
        </span>
        <ChevronDown size={14} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                changeLanguage(lang.code)
                setIsOpen(false)
                // Reload page to apply language everywhere
                setTimeout(() => window.location.reload(), 100)
              }}
              className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                language === lang.code
                  ? 'bg-rail-50 dark:bg-rail-900/30 text-rail-600 dark:text-rail-400'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </span>
              {language === lang.code && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}