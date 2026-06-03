// src/pages/VideosPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { videoService, categoryService, bookmarkService } from '../services/api';
import { 
  Video, Play, Clock, Eye, Search, 
  Loader, Youtube, Link2, Lock, X, Plus, Bookmark, ChevronLeft, ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

// Fallback categories
const FALLBACK_CATEGORIES = [
  { id: 1, name: 'Mathematics' },
  { id: 2, name: 'Reasoning' },
  { id: 3, name: 'General Science' },
  { id: 4, name: 'General Awareness' },
  { id: 5, name: 'Railway GK' },
  { id: 6, name: 'Current Affairs' },
];

export function VideosPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'admin';
  const userId = user?.id;
  
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [bookmarkedVideos, setBookmarkedVideos] = useState({});
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    thumbnailUrl: '',
    categoryId: '',
    durationMinutes: '',
    isPremium: false
  });

  useEffect(() => {
    fetchVideos();
    fetchCategories();
  }, [page, selectedCategory, searchTerm]);

  useEffect(() => {
    if (userId && videos.length > 0) {
      fetchBookmarkStatus();
    }
  }, [videos, userId]);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        size: 12,
        ...(selectedCategory !== 'all' && { categoryId: selectedCategory }),
        ...(searchTerm && { keyword: searchTerm })
      };
      const response = await videoService.getAll(params);
      const videosData = response.data?.content || response.data || [];
      setVideos(videosData);
      setTotalPages(response.data?.totalPages || 1);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
      toast.error(t('failedToLoadVideos') || 'Failed to load videos');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryService.getAll({ size: 50 });
      const categoriesData = response.data?.content || response.data || [];
      if (categoriesData.length > 0) {
        setCategories(categoriesData);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const fetchBookmarkStatus = async () => {
    try {
      const statuses = {};
      for (const video of videos) {
        try {
          const response = await bookmarkService.checkVideo(userId, video.id);
          statuses[video.id] = response.data === true || response === true;
        } catch (e) {
          statuses[video.id] = false;
        }
      }
      setBookmarkedVideos(statuses);
    } catch (error) {
      console.error('Failed to fetch bookmark status:', error);
    }
  };

  const handleBookmark = async (videoId) => {
    if (!userId) {
      toast.error(t('pleaseLoginToBookmark') || 'Please login to bookmark');
      return;
    }

    try {
      if (bookmarkedVideos[videoId]) {
        await bookmarkService.removeVideo(userId, videoId);
        toast.success(t('removedFromBookmarks') || 'Removed from bookmarks');
        setBookmarkedVideos(prev => ({ ...prev, [videoId]: false }));
      } else {
        await bookmarkService.addVideo(userId, videoId);
        toast.success(t('addedToBookmarks') || 'Added to bookmarks');
        setBookmarkedVideos(prev => ({ ...prev, [videoId]: true }));
      }
    } catch (error) {
      console.error('Failed to update bookmark:', error);
      toast.error(error.response?.data?.message || t('failedToUpdateBookmark') || 'Failed to update bookmark');
    }
  };

  const handleAddVideo = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error(t('pleaseEnterTitle') || 'Please enter a title');
      return;
    }
    if (!formData.videoUrl.trim()) {
      toast.error(t('pleaseEnterVideoUrl') || 'Please enter a video URL');
      return;
    }
    if (!formData.categoryId) {
      toast.error(t('pleaseSelectCategory') || 'Please select a category');
      return;
    }

    setUploading(true);
    try {
      await videoService.create(formData);
      toast.success(t('videoAddedSuccessfully') || 'Video added successfully!');
      setShowUploadModal(false);
      resetForm();
      fetchVideos();
    } catch (error) {
      console.error('Failed to add video:', error);
      toast.error(error.response?.data?.message || t('failedToAddVideo') || 'Failed to add video');
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      videoUrl: '',
      thumbnailUrl: '',
      categoryId: '',
      durationMinutes: '',
      isPremium: false
    });
  };

  const getEmbedUrl = (video) => {
    if (video.videoProvider === 'YOUTUBE') {
      return `https://www.youtube.com/embed/${video.videoId}`;
    } else if (video.videoProvider === 'VIMEO') {
      return `https://player.vimeo.com/video/${video.videoId}`;
    }
    return video.videoUrl;
  };

  const getProviderIcon = (video) => {
    if (video.videoProvider === 'YOUTUBE') return Youtube;
    if (video.videoProvider === 'VIMEO') return Video;
    return Link2;
  };

  const formatDuration = (minutes) => {
    if (!minutes) return null;
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${minutes} ${t('min') || 'min'}`;
  };

  const formatViews = (views) => {
    if (!views) return `0 ${t('views') || 'views'}`;
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M ${t('views') || 'views'}`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K ${t('views') || 'views'}`;
    return `${views} ${t('views') || 'views'}`;
  };

  if (loading && page === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-rail-500" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <p className="section-tag mb-2">🎥 {t('videoLibrary') || 'Video Library'}</p>
          <h1 className="font-display font-bold text-4xl text-navy-900">{t('videoLectures') || 'Video Lectures'}</h1>
          <p className="text-gray-500 font-body mt-2">{t('expertLedVideos') || 'Expert-led video content for all railway exam subjects'}</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowUploadModal(true)}
            className="btn-rail"
          >
            <Plus size={16} />
            {t('addVideo') || 'Add Video'}
          </button>
        )}
      </div>

      {/* Stats Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card p-4 border-2 border-purple-200 bg-purple-50">
          <div className="flex items-center gap-3">
            <Video size={24} className="text-purple-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900">{videos.length}</p>
              <p className="text-gray-500 text-sm">{t('totalVideos') || 'Total Videos'}</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-2 border-blue-200 bg-blue-50">
          <div className="flex items-center gap-3">
            <Eye size={24} className="text-blue-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900">
                {videos.reduce((sum, v) => sum + (v.viewsCount || 0), 0).toLocaleString()}
              </p>
              <p className="text-gray-500 text-sm">{t('totalViews') || 'Total Views'}</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-2 border-green-200 bg-green-50">
          <div className="flex items-center gap-3">
            <Clock size={24} className="text-green-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900">
                {Math.floor(videos.reduce((sum, v) => sum + (v.durationMinutes || 0), 0) / 60)}h
              </p>
              <p className="text-gray-500 text-sm">{t('totalContent') || 'Total Content'}</p>
            </div>
          </div>
        </div>
        <div className="card p-4 border-2 border-orange-200 bg-orange-50">
          <div className="flex items-center gap-3">
            <Play size={24} className="text-orange-500" />
            <div>
              <p className="font-display font-bold text-2xl text-navy-900">
                {videos.filter(v => v.isActive !== false).length}
              </p>
              <p className="text-gray-500 text-sm">{t('activeVideos') || 'Active Videos'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t('searchVideos') || 'Search videos...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="input w-48"
        >
          <option value="all">{t('allCategories') || 'All Categories'}</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Videos Grid */}
      {videos.length === 0 ? (
        <div className="text-center py-16">
          <Video size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 mb-4">{t('noVideosAvailable') || 'No videos available yet'}</p>
          {isAdmin && (
            <button onClick={() => setShowUploadModal(true)} className="btn-rail">
              {t('addFirstVideo') || 'Add Your First Video'}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => {
            const ProviderIcon = getProviderIcon(video);
            
            return (
              <div key={video.id} className="card overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="aspect-video bg-gray-900 relative">
                  <iframe
                    src={getEmbedUrl(video)}
                    title={video.title}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  {video.isPremium && (
                    <div className="absolute top-2 right-2 bg-amber-500 text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                      <Lock size={12} />
                      {t('premium') || 'Premium'}
                    </div>
                  )}
                  {/* Bookmark Button */}
                  <button
                    onClick={() => handleBookmark(video.id)}
                    className="absolute top-2 left-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-lg transition-colors z-10"
                    title={bookmarkedVideos[video.id] ? (t('removeFromBookmarks') || 'Remove from bookmarks') : (t('addToBookmarks') || 'Add to bookmarks')}
                  >
                    <Bookmark 
                      size={16} 
                      className={bookmarkedVideos[video.id] ? 'fill-rail-500 text-rail-500' : 'text-white'}
                    />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ProviderIcon size={14} className="text-gray-500" />
                    <span className="text-xs text-gray-400">{video.videoProvider || t('video') || 'Video'}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-400">{video.categoryName}</span>
                  </div>
                  
                  <h3 className="font-display font-semibold text-lg text-navy-900 mb-2 line-clamp-2">
                    {video.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">
                    {video.description || (t('noDescription') || 'No description available')}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Eye size={12} />
                        {formatViews(video.viewsCount)}
                      </span>
                      {video.durationMinutes && (
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {formatDuration(video.durationMinutes)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="px-4 py-2 text-sm text-gray-600">
            {t('page') || 'Page'} {page + 1} {t('of') || 'of'} {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Add Video Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="font-display font-bold text-xl text-navy-900">{t('addVideoLecture') || 'Add Video Lecture'}</h2>
              <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddVideo} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('title') || 'Title'} *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">{t('videoUrl') || 'Video URL'} *</label>
                <div className="relative">
                  <Link2 size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="url"
                    value={formData.videoUrl}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
                    className="input pl-10 w-full"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">{t('thumbnailUrl') || 'Thumbnail URL'} ({t('optional') || 'Optional'})</label>
                <input
                  type="url"
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  className="input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">{t('description') || 'Description'}</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input w-full"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t('category') || 'Category'} *</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="input w-full"
                    required
                  >
                    <option value="">{t('selectCategory') || 'Select Category'}</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">{t('durationMinutes') || 'Duration (minutes)'}</label>
                  <input
                    type="number"
                    value={formData.durationMinutes}
                    onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })}
                    className="input w-full"
                    placeholder={t('optional') || 'Optional'}
                  />
                </div>
              </div>

              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPremium}
                    onChange={(e) => setFormData({ ...formData, isPremium: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">{t('premiumContent') || 'Premium Content'}</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" disabled={uploading} className="btn-rail flex-1">
                  {uploading ? (
                    <>
                      <Loader className="animate-spin" size={16} />
                      {t('adding') || 'Adding...'}
                    </>
                  ) : (
                    t('addVideo') || 'Add Video'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="btn-outline flex-1"
                >
                  {t('cancel') || 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}