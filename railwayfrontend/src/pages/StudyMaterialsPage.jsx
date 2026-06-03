// src/pages/StudyMaterialsPage.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, X, BookOpen, Clock, Eye, Bookmark, ChevronRight,
  Star, Lock, FileText, Video, FileImage, Upload, Loader
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { studyMaterialService, categoryService, bookmarkService, progressService } from '../services/api'
import clsx from 'clsx'
import PDFUploader from '../components/PDFUploader/PDFUploader'
import PDFViewer from '../components/PDFViewer/PDFViewer'
import toast from 'react-hot-toast'
import { useLanguage } from '../context/LanguageContext'

// Constants for difficulties (these can remain hardcoded)
const difficulties = ['All', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED']

const typeIcon = { PDF: FileText, TEXT: FileImage, VIDEO: Video }
const typeStyle = {
  PDF:   'bg-red-50 text-red-600 border-red-200',
  TEXT:  'bg-blue-50 text-blue-600 border-blue-200',
  VIDEO: 'bg-purple-50 text-purple-600 border-purple-200',
}

// Material Card Component
function MaterialCard({ m, onViewPDF, userId, onProgressUpdate }) {
  const { t } = useLanguage()
  const TIcon = typeIcon[m.contentType] || FileText
  const [bookmarked, setBookmarked] = useState(m.isBookmarked)
  const [isLoading, setIsLoading] = useState(false)
  const [localProgress, setLocalProgress] = useState(m.userProgress || 0)

  const handleBookmark = async () => {
    if (!userId) {
      toast.error('Please login to bookmark')
      return
    }

    setIsLoading(true)
    try {
      if (bookmarked) {
        await bookmarkService.removeStudyMaterial(userId, m.id)
        toast.success(t('removedFromBookmarks') || 'Removed from bookmarks')
      } else {
        await bookmarkService.addStudyMaterial(userId, m.id)
        toast.success(t('addedToBookmarks') || 'Added to bookmarks')
      }
      setBookmarked(!bookmarked)
    } catch (error) {
      console.error('Failed to update bookmark:', error)
      toast.error(error.response?.data?.message || 'Failed to update bookmark')
    } finally {
      setIsLoading(false)
    }
  }

  const handleView = () => {
    if (m.contentType === 'PDF') {
      onViewPDF(m)
      trackProgress()
    } else {
      window.open(`/study-materials/${m.id}`, '_blank')
    }
  }

  const trackProgress = async () => {
    if (!userId) return;
    
    try {
      const existingProgress = await progressService.getStudyMaterialProgress(userId, m.id);
      let currentProgress = existingProgress?.data?.progressPercentage || 0;
      
      if (currentProgress === 0) {
        const response = await progressService.updateStudyMaterialProgress(userId, m.id, 10);
        const newProgress = response?.data?.progressPercentage || 10;
        setLocalProgress(newProgress);
        if (onProgressUpdate) onProgressUpdate(m.id, newProgress);
      }
    } catch (error) {
      console.error('Failed to track progress:', error);
    }
  };

  const getDifficultyText = () => {
    if (m.difficultyLevel === 'BEGINNER') return t('easy') || 'Easy';
    if (m.difficultyLevel === 'INTERMEDIATE') return t('medium') || 'Medium';
    return t('hard') || 'Hard';
  }

  return (
    <div className="card-hover p-5 flex flex-col gap-3 group">
      <div className="flex items-start gap-2">
        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${typeStyle[m.contentType]}`}>
          <TIcon size={15} />
        </div>
        <div className="flex items-center gap-2 ml-auto">
          {m.isPremium && <span className="badge badge-pro text-[10px]">🔒 {t('premium') || 'Pro'}</span>}
          <button 
            onClick={handleBookmark}
            disabled={isLoading}
            className={clsx('p-1.5 rounded-lg transition-colors', 
              bookmarked ? 'text-rail-500 bg-orange-50' : 'text-gray-300 hover:text-gray-500',
              isLoading && 'opacity-50 cursor-not-allowed'
            )}
          >
            {isLoading ? (
              <Loader size={14} className="animate-spin" />
            ) : (
              <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
            )}
          </button>
        </div>
      </div>

      <div className="flex-1">
        <p className="text-xs text-gray-400 font-body">{m.categoryName}</p>
        <h3 className="font-display font-bold text-navy-900 text-sm mt-0.5 mb-2 leading-snug group-hover:text-rail-600 transition-colors">
          {m.title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-gray-400 font-body">
          <span className="flex items-center gap-1"><Clock size={11} />{m.durationMinutes}{t('minutes') || 'm'}</span>
          <span className="flex items-center gap-1"><Eye size={11} />{(m.viewsCount || 0).toLocaleString()} {t('views') || 'views'}</span>
          <span className="flex items-center gap-1"><Star size={11} className="text-amber-400" />{m.averageRating || 4.5}</span>
        </div>
      </div>

      {(localProgress > 0 || m.userProgress > 0) && (
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-xs text-gray-400 font-body">
              {localProgress === 100 || m.userProgress === 100 ? `✅ ${t('completed') || 'Completed'}` : `${localProgress || m.userProgress}% ${t('done') || 'done'}`}
            </span>
          </div>
          <div className="progress-track h-1.5">
            <div className="progress-fill h-full" style={{ width: `${localProgress || m.userProgress}%` }} />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className={clsx(
          m.difficultyLevel === 'BEGINNER' ? 'badge badge-easy' :
          m.difficultyLevel === 'INTERMEDIATE' ? 'badge badge-medium' : 'badge badge-hard'
        )}>
          {getDifficultyText()}
        </span>
        <button 
          onClick={handleView}
          className="text-xs text-rail-500 hover:text-rail-600 font-body font-semibold flex items-center gap-1 transition-colors"
        >
          {m.isPremium ? (t('preview') || 'Preview') : (t('open') || 'Open')} <ChevronRight size={12} />
        </button>
      </div>
    </div>
  )
}

// Main Component
export default function StudyMaterialsPage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const userId = user?.id
  const isAdmin = user?.role === 'ADMIN'
  
  const [materials, setMaterials] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [diff, setDiff] = useState('All')
  const [loading, setLoading] = useState(true)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [selectedMaterial, setSelectedMaterial] = useState(null)
  const [startTime, setStartTime] = useState(null)

  useEffect(() => {
    fetchMaterials()
    fetchCategories()
  }, [])

  const fetchMaterials = async () => {
    try {
      setLoading(true)
      const response = await studyMaterialService.getAll({ page: 0, size: 50 })
      const data = response.data?.content || response.data || []
      
      if (userId && data.length > 0) {
        const materialsWithProgress = await Promise.all(
          data.map(async (material) => {
            try {
              const progressRes = await progressService.getStudyMaterialProgress(userId, material.id);
              const progress = progressRes?.data?.progressPercentage || 0;
              return { ...material, userProgress: progress };
            } catch (err) {
              return { ...material, userProgress: 0 };
            }
          })
        );
        setMaterials(materialsWithProgress);
      } else {
        setMaterials(data);
      }
    } catch (error) {
      console.error('Failed to fetch study materials:', error)
      setMaterials([
        { id: 1, title: 'Number System Basics', categoryName: 'Mathematics', contentType: 'PDF', durationMinutes: 45, difficultyLevel: 'BEGINNER', viewsCount: 1200, isPremium: false, userProgress: 0 },
        { id: 2, title: 'Percentage & Profit Loss', categoryName: 'Mathematics', contentType: 'PDF', durationMinutes: 40, difficultyLevel: 'BEGINNER', viewsCount: 980, isPremium: false, userProgress: 0 },
        { id: 3, title: 'Analogy & Classification', categoryName: 'Reasoning', contentType: 'PDF', durationMinutes: 35, difficultyLevel: 'BEGINNER', viewsCount: 1500, isPremium: false, userProgress: 0 }
      ])
      toast.error('Using demo data. Backend connection failed.')
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await categoryService.getAll({ page: 0, size: 50 })
      const data = response.data?.content || response.data || []
      setCategories(data)
    } catch (error) {
      console.error('Failed to fetch categories:', error)
      setCategories([
        { id: 1, name: 'Mathematics' },
        { id: 2, name: 'Reasoning' },
        { id: 3, name: 'General Science' },
        { id: 4, name: 'General Awareness' },
        { id: 5, name: 'Railway GK' }
      ])
    }
  }

  const handleViewPDF = (material) => {
    setSelectedMaterial(material);
    setStartTime(Date.now());
    
    if (userId) {
      trackMaterialView(material.id);
    }
  };

  const trackMaterialView = async (materialId) => {
    try {
      const existingProgress = await progressService.getStudyMaterialProgress(userId, materialId);
      let currentProgress = existingProgress?.data?.progressPercentage || 0;
      
      if (currentProgress === 0) {
        await progressService.updateStudyMaterialProgress(userId, materialId, 10);
        setMaterials(prev => prev.map(m => 
          m.id === materialId ? { ...m, userProgress: 10 } : m
        ));
      }
    } catch (error) {
      console.error('Failed to track view:', error);
    }
  };

  const handleClosePDF = async () => {
    if (selectedMaterial && userId && startTime) {
      const timeSpent = Math.floor((Date.now() - startTime) / 60000);
      if (timeSpent > 0) {
        try {
          const existingProgress = await progressService.getStudyMaterialProgress(userId, selectedMaterial.id);
          let currentProgress = existingProgress?.data?.progressPercentage || 10;
          
          const duration = selectedMaterial.durationMinutes || 60;
          let newProgress = Math.min(currentProgress + (timeSpent * 100 / duration), 100);
          newProgress = Math.min(Math.max(newProgress, currentProgress), 100);
          
          await progressService.updateStudyMaterialProgress(userId, selectedMaterial.id, newProgress);
          
          setMaterials(prev => prev.map(m => 
            m.id === selectedMaterial.id ? { ...m, userProgress: newProgress } : m
          ));
          
          if (newProgress >= 100) {
            toast.success(`🎉 ${t('completed') || 'Completed'} "${selectedMaterial.title}"!`);
          }
        } catch (error) {
          console.error('Failed to save study time:', error);
        }
      }
    }
    setSelectedMaterial(null);
    setStartTime(null);
  };

  const updateMaterialProgress = (materialId, progress) => {
    setMaterials(prev => prev.map(m => 
      m.id === materialId ? { ...m, userProgress: progress } : m
    ));
  };

  const categoryList = ['All', ...categories.map(cat => cat.name)]

  const filtered = materials.filter(m => {
    const q = search.toLowerCase()
    const ms = !q || m.title?.toLowerCase().includes(q) || m.categoryName?.toLowerCase().includes(q)
    const mc = category === 'All' || m.categoryName === category
    const md = diff === 'All' || m.difficultyLevel === diff
    return ms && mc && md
  })

  const handleUploadComplete = () => {
    setShowUploadModal(false)
    fetchMaterials()
    toast.success('PDF uploaded successfully!')
  }

  if (loading && materials.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader className="w-8 h-8 animate-spin text-rail-500" />
      </div>
    )
  }

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 py-8">
      {/* Header with Upload Button for Admin */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="section-tag mb-1">📚 {t('studyLibrary') || 'Study Library'}</p>
          <h1 className="font-display font-bold text-3xl text-navy-900">{t('studyMaterials') || 'Study Materials'}</h1>
          <p className="text-gray-500 font-body mt-1">{t('syllabusMappedNotes') || 'Syllabus-mapped notes, PDFs, and articles for all railway exams'}</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowUploadModal(true)}
            className="btn-rail"
          >
            <Upload size={16} />
            {t('uploadPDF') || 'Upload PDF'}
          </button>
        )}
      </div>

      {/* Quick info strip */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { emoji: '📄', label: t('freePDFs') || 'Free PDFs', val: materials.filter(m => !m.isPremium && m.contentType === 'PDF').length + '+' },
          { emoji: '🎥', label: t('videoLectures') || 'Video Lectures', val: materials.filter(m => m.contentType === 'VIDEO').length + '+' },
          { emoji: '📝', label: t('textArticles') || 'Text Articles', val: materials.filter(m => m.contentType === 'TEXT').length + '+' },
        ].map(s => (
          <div key={s.label} className="card p-3 flex items-center gap-2.5">
            <span className="text-xl">{s.emoji}</span>
            <div>
              <p className="font-display font-bold text-navy-900 text-lg leading-none">{s.val}</p>
              <p className="text-gray-400 text-xs font-body">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder={t('searchTopics') || 'Search topics, subjects...'} 
            value={search}
            onChange={e => setSearch(e.target.value)} 
            className="input pl-10" 
          />
          {search && (
            <button 
              onClick={() => setSearch('')} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <select 
          value={diff} 
          onChange={e => setDiff(e.target.value)} 
          className="input w-auto min-w-36 cursor-pointer"
        >
          {difficulties.map(d => (
            <option key={d} value={d}>
              {d === 'All' ? (t('allLevels') || 'All Levels') : d === 'BEGINNER' ? `🟢 ${t('easy') || 'Easy'}` : d === 'INTERMEDIATE' ? `🟡 ${t('medium') || 'Medium'}` : `🔴 ${t('hard') || 'Hard'}`}
            </option>
          ))}
        </select>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {categoryList.map(cat => (
          <button 
            key={cat} 
            onClick={() => setCategory(cat)}
            className={clsx(
              'px-4 py-2 rounded-xl text-sm font-body font-semibold whitespace-nowrap transition-all border',
              category === cat
                ? 'bg-rail-500 text-white border-rail-500 shadow-md shadow-orange-200'
                : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:text-rail-600'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="text-gray-400 text-sm font-body mb-5">
        {t('showing') || 'Showing'} <span className="text-navy-900 font-semibold">{filtered.length}</span> {t('materials') || 'materials'}
        {category !== 'All' && <> {t('in') || 'in'} <span className="text-rail-500 font-semibold">{category}</span></>}
      </p>

      {/* Materials Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(m => (
            <MaterialCard 
              key={m.id} 
              m={m} 
              userId={userId}
              onViewPDF={handleViewPDF}
              onProgressUpdate={updateMaterialProgress}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <BookOpen size={40} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-body">{t('noMaterials') || 'No materials match your search'}</p>
          <button 
            onClick={() => { setSearch(''); setCategory('All'); setDiff('All') }}
            className="btn-ghost text-rail-500 mt-3"
          >
            {t('clearFilters') || 'Clear filters'}
          </button>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-xl">
            <PDFUploader 
              onUploadComplete={handleUploadComplete}
              categories={categories}
            />
          </div>
        </div>
      )}

      {/* PDF Viewer with time tracking */}
      {selectedMaterial && selectedMaterial.contentType === 'PDF' && (
        <PDFViewer
          materialId={selectedMaterial.id}
          title={selectedMaterial.title}
          onClose={handleClosePDF}
        />
      )}
    </div>
  )
}