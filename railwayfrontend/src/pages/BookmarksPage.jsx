// src/pages/BookmarksPage.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { bookmarkService } from '../services/api'
import PDFViewer from '../components/PDFViewer/PDFViewer'
import VideoPlayer from '../components/VideoPlayer/VideoPlayer'
import { 
  Bookmark, BookOpen, Video, HelpCircle, Trash2, 
  Search, Filter, Grid, List, Loader, ExternalLink, Clock, Eye, Play, X, Youtube
} from 'lucide-react'
import toast from 'react-hot-toast'

export function BookmarksPage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [bookmarks, setBookmarks] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('grid')
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBookmark, setSelectedBookmark] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [selectedPDF, setSelectedPDF] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)

  useEffect(() => {
    if (user?.id) {
      fetchBookmarks()
    } else {
      setLoading(false)
    }
  }, [user])

  const fetchBookmarks = async () => {
    try {
      setLoading(true)
      const response = await bookmarkService.getUserBookmarks(user?.id, { page: 0, size: 50 })
      
      let bookmarksData = []
      if (response.data?.content) {
        bookmarksData = response.data.content
      } else if (response.data) {
        bookmarksData = Array.isArray(response.data) ? response.data : [response.data]
      } else if (response.content) {
        bookmarksData = response.content
      } else if (Array.isArray(response)) {
        bookmarksData = response
      }
      
      setBookmarks(bookmarksData)
      console.log('Fetched bookmarks:', bookmarksData)
    } catch (error) {
      console.error('Failed to fetch bookmarks:', error)
      toast.error(t('failedToLoadBookmarks') || 'Failed to load bookmarks')
      setBookmarks([])
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveBookmark = async (bookmarkId) => {
    try {
      await bookmarkService.removeById(bookmarkId)
      setBookmarks(prev => prev.filter(b => b.id !== bookmarkId))
      toast.success(t('bookmarkRemoved') || 'Bookmark removed successfully')
      setShowDeleteConfirm(false)
      setSelectedBookmark(null)
    } catch (error) {
      console.error('Failed to remove bookmark:', error)
      toast.error(t('failedToRemoveBookmark') || 'Failed to remove bookmark')
    }
  }

  const handleViewPDF = (bookmark) => {
    setSelectedPDF({
      id: bookmark.itemId,
      title: bookmark.itemTitle
    })
  }

  const handleViewVideo = (bookmark) => {
    console.log('Opening video bookmark:', bookmark)
    
    const videoData = {
      id: bookmark.itemId,
      title: bookmark.itemTitle,
      description: bookmark.itemDescription,
      videoUrl: bookmark.videoUrl || bookmark.url,
      videoProvider: bookmark.videoProvider,
      videoId: bookmark.videoId,
      duration: bookmark.duration,
      categoryName: bookmark.categoryName
    }
    
    setSelectedVideo(videoData)
  }

  const getTypeIcon = (type) => {
    switch(type) {
      case 'STUDY_MATERIAL': return <BookOpen size={18} className="text-orange-500" />
      case 'VIDEO': return <Video size={18} className="text-purple-500" />
      case 'QUESTION': return <HelpCircle size={18} className="text-green-500" />
      default: return <Bookmark size={18} className="text-gray-500" />
    }
  }

  const getTypeColor = (type) => {
    switch(type) {
      case 'STUDY_MATERIAL': return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-400 dark:border-orange-800'
      case 'VIDEO': return 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-400 dark:border-purple-800'
      case 'QUESTION': return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800'
      default: return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700'
    }
  }

  const getTypeName = (type) => {
    switch(type) {
      case 'STUDY_MATERIAL': return t('studyMaterial') || 'Study Material'
      case 'VIDEO': return t('videoLecture') || 'Video Lecture'
      case 'QUESTION': return t('practiceQuestion') || 'Practice Question'
      default: return t('bookmark') || 'Bookmark'
    }
  }

  const filteredBookmarks = bookmarks
    .filter(b => {
      if (filter === 'study') return b.bookmarkType === 'STUDY_MATERIAL'
      if (filter === 'video') return b.bookmarkType === 'VIDEO'
      if (filter === 'question') return b.bookmarkType === 'QUESTION'
      return true
    })
    .filter(b => 
      b.itemTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.categoryName?.toLowerCase().includes(searchTerm.toLowerCase())
    )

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
        <p className="section-tag mb-2">🔖 {t('saved') || 'Saved'}</p>
        <h1 className="font-display font-bold text-4xl text-navy-900 dark:text-white">{t('myBookmarks') || 'My Bookmarks'}</h1>
        <p className="text-gray-500 font-body mt-2 dark:text-gray-400">{t('savedStudyMaterials') || 'Your saved study materials, videos, and questions'}</p>
      </div>

      {/* Stats Card */}
      <div className="card bg-gradient-to-r from-rail-50 to-white border-2 border-rail-100 p-6 mb-6 dark:from-rail-950/30 dark:to-gray-800 dark:border-rail-800">
        <div className="flex flex-wrap items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-rail-100 flex items-center justify-center dark:bg-rail-900/50">
            <Bookmark size={32} className="text-rail-600 dark:text-rail-400" />
          </div>
          <div>
            <p className="font-display font-bold text-3xl text-navy-900 dark:text-white">{bookmarks.length}</p>
            <p className="text-gray-500 font-body dark:text-gray-400">{t('totalBookmarks') || 'Total Bookmarks'}</p>
          </div>
          <div className="flex gap-4 ml-auto">
            <div className="text-center">
              <p className="font-display font-semibold text-xl text-navy-900 dark:text-white">
                {bookmarks.filter(b => b.bookmarkType === 'STUDY_MATERIAL').length}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('materials') || 'Materials'}</p>
            </div>
            <div className="text-center">
              <p className="font-display font-semibold text-xl text-navy-900 dark:text-white">
                {bookmarks.filter(b => b.bookmarkType === 'VIDEO').length}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('videos') || 'Videos'}</p>
            </div>
            <div className="text-center">
              <p className="font-display font-semibold text-xl text-navy-900 dark:text-white">
                {bookmarks.filter(b => b.bookmarkType === 'QUESTION').length}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('questions') || 'Questions'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[200px] relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t('searchBookmarks') || 'Search bookmarks...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-9"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-body text-sm transition-colors ${
              filter === 'all' 
                ? 'bg-rail-500 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
            }`}
          >
            {t('all') || 'All'}
          </button>
          <button
            onClick={() => setFilter('study')}
            className={`px-4 py-2 rounded-lg font-body text-sm transition-colors ${
              filter === 'study' 
                ? 'bg-orange-500 text-white' 
                : 'bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-950/30 dark:text-orange-400 dark:hover:bg-orange-900/50'
            }`}
          >
            {t('studyMaterials') || 'Study Materials'}
          </button>
          <button
            onClick={() => setFilter('video')}
            className={`px-4 py-2 rounded-lg font-body text-sm transition-colors ${
              filter === 'video' 
                ? 'bg-purple-500 text-white' 
                : 'bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-950/30 dark:text-purple-400 dark:hover:bg-purple-900/50'
            }`}
          >
            {t('videos') || 'Videos'}
          </button>
          <button
            onClick={() => setFilter('question')}
            className={`px-4 py-2 rounded-lg font-body text-sm transition-colors ${
              filter === 'question' 
                ? 'bg-green-500 text-white' 
                : 'bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-950/30 dark:text-green-400 dark:hover:bg-green-900/50'
            }`}
          >
            {t('questions') || 'Questions'}
          </button>
        </div>

        <div className="flex gap-2 ml-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' ? 'bg-gray-200 dark:bg-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <Grid size={18} className="text-gray-600 dark:text-gray-400" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list' ? 'bg-gray-200 dark:bg-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <List size={18} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Bookmarks Display */}
      {filteredBookmarks.length === 0 ? (
        <div className="card p-12 text-center dark:bg-gray-800">
          <Bookmark size={48} className="text-gray-300 mx-auto mb-4 dark:text-gray-600" />
          <p className="text-gray-400 font-body text-lg mb-2">{t('noBookmarksFound') || 'No bookmarks found'}</p>
          <p className="text-gray-400 font-body mb-6 dark:text-gray-500">
            {searchTerm || filter !== 'all' 
              ? (t('tryAdjustingFilters') || 'Try adjusting your filters')
              : (t('startBookmarking') || 'Start bookmarking study materials to see them here')}
          </p>
          <Link to="/study-materials" className="btn-rail inline-flex">
            {t('browseStudyMaterials') || 'Browse Study Materials'}
          </Link>
        </div>
      ) : (
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' 
          : 'space-y-3'
        }>
          {filteredBookmarks.map((bookmark) => (
            <div
              key={bookmark.id}
              className={`card p-4 hover:shadow-md transition-all group dark:bg-gray-800 ${
                viewMode === 'list' ? 'flex items-center gap-4' : ''
              }`}
            >
              {/* Icon */}
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                bookmark.bookmarkType === 'STUDY_MATERIAL' ? 'bg-orange-100 dark:bg-orange-900/30' :
                bookmark.bookmarkType === 'VIDEO' ? 'bg-purple-100 dark:bg-purple-900/30' : 'bg-green-100 dark:bg-green-900/30'
              }`}>
                {getTypeIcon(bookmark.bookmarkType)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-body font-medium text-navy-900 truncate dark:text-white">
                      {bookmark.itemTitle}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-lg ${getTypeColor(bookmark.bookmarkType)}`}>
                        {getTypeName(bookmark.bookmarkType)}
                      </span>
                      {bookmark.categoryName && (
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                          {bookmark.categoryName}
                        </span>
                      )}
                    </div>
                    {/* Video Provider Badge */}
                    {bookmark.bookmarkType === 'VIDEO' && bookmark.videoProvider && (
                      <div className="mt-1">
                        <span className="text-xs text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full dark:text-purple-400 dark:bg-purple-900/30">
                          {bookmark.videoProvider}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {bookmark.bookmarkType === 'STUDY_MATERIAL' ? (
                      <button
                        onClick={() => handleViewPDF(bookmark)}
                        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors dark:bg-blue-950/30 dark:hover:bg-blue-900/50"
                        title={t('viewPDF') || 'View PDF'}
                      >
                        <Eye size={16} className="text-blue-600 dark:text-blue-400" />
                      </button>
                    ) : bookmark.bookmarkType === 'VIDEO' ? (
                      <button
                        onClick={() => handleViewVideo(bookmark)}
                        className="p-2 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors dark:bg-purple-950/30 dark:hover:bg-purple-900/50"
                        title={t('watchVideo') || 'Watch Video'}
                      >
                        <Play size={16} className="text-purple-600 dark:text-purple-400" />
                      </button>
                    ) : (
                      <button
                        onClick={() => window.open(`/questions/${bookmark.itemId}`, '_blank')}
                        className="p-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors dark:bg-green-950/30 dark:hover:bg-green-900/50"
                        title={t('viewQuestion') || 'View Question'}
                      >
                        <ExternalLink size={16} className="text-green-600 dark:text-green-400" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setSelectedBookmark(bookmark)
                        setShowDeleteConfirm(true)
                      }}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 transition-colors dark:bg-red-950/30 dark:hover:bg-red-900/50"
                      title={t('removeBookmark') || 'Remove Bookmark'}
                    >
                      <Trash2 size={16} className="text-red-500 dark:text-red-400" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                {bookmark.itemDescription && (
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2 dark:text-gray-400">
                    {bookmark.itemDescription}
                  </p>
                )}

                {/* Duration */}
                {bookmark.duration && (
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-2 dark:text-gray-500">
                    <Clock size={12} />
                    <span>{bookmark.duration} {t('min') || 'min'}</span>
                  </div>
                )}

                {/* Date */}
                <p className="text-[10px] text-gray-400 mt-2 dark:text-gray-500">
                  {t('savedOn') || 'Saved on'} {new Date(bookmark.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
          <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSelectedVideo(null)} 
                className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
              <div>
                <h2 className="font-medium text-lg">{selectedVideo.title}</h2>
                {selectedVideo.videoProvider && (
                  <p className="text-sm text-gray-400">{selectedVideo.videoProvider} {t('video') || 'Video'}</p>
                )}
              </div>
            </div>
            <a
              href={selectedVideo.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-2"
              title={t('openInNewTab') || 'Open in new tab'}
            >
              <ExternalLink size={18} />
              <span className="text-sm">{t('openInNewTab') || 'Open in new tab'}</span>
            </a>
          </div>
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-6xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
              <VideoPlayer video={selectedVideo} />
            </div>
          </div>
        </div>
      )}

      {/* PDF Viewer Modal */}
      {selectedPDF && (
        <PDFViewer
          materialId={selectedPDF.id}
          title={selectedPDF.title}
          onClose={() => setSelectedPDF(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedBookmark && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md mx-4 dark:bg-gray-800">
            <h3 className="font-display font-bold text-lg text-navy-900 mb-2 dark:text-white">
              {t('removeBookmark') || 'Remove Bookmark'}
            </h3>
            <p className="text-gray-500 font-body mb-4 dark:text-gray-400">
              {t('confirmRemoveBookmark') || 'Are you sure you want to remove "'}{selectedBookmark.itemTitle}{t('fromBookmarks') || '" from your bookmarks?'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false)
                  setSelectedBookmark(null)
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                {t('cancel') || 'Cancel'}
              </button>
              <button
                onClick={() => handleRemoveBookmark(selectedBookmark.id)}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                {t('remove') || 'Remove'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}