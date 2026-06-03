// src/components/admin/VideoManagement.jsx
import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff, Youtube, Video, Link2, X, Loader } from 'lucide-react';
import { videoService, categoryService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';  // Add this import
import toast from 'react-hot-toast';

export default function VideoManagement() {
  const { user } = useAuth(); // Get user from auth context
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'admin';
  
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    thumbnailUrl: '',
    categoryId: '',
    durationMinutes: '',
    isPremium: false
  });

  // Debug log to check user role
  useEffect(() => {
    console.log('Current user in VideoManagement:', user);
    console.log('Is Admin:', isAdmin);
  }, [user]);

  useEffect(() => {
    fetchVideos();
    fetchCategories();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const response = await videoService.getAll({ page: 0, size: 50 });
      setVideos(response.data.content || []);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
      toast.error('Failed to load videos');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryService.getAll({ page: 0, size: 50 });
      setCategories(response.data.content || []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    if (!formData.videoUrl.trim()) {
      toast.error('Please enter a video URL');
      return;
    }
    if (!formData.categoryId) {
      toast.error('Please select a category');
      return;
    }

    try {
      if (editingVideo) {
        await videoService.update(editingVideo.id, formData);
        toast.success('Video updated successfully!');
      } else {
        await videoService.add(formData);
        toast.success('Video added successfully!');
      }
      setShowModal(false);
      resetForm();
      fetchVideos();
    } catch (error) {
      console.error('Failed to save video:', error);
      toast.error(error.response?.data?.message || 'Failed to save video');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      try {
        await videoService.delete(id);
        toast.success('Video deleted successfully');
        fetchVideos();
      } catch (error) {
        toast.error('Failed to delete video');
      }
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await videoService.toggleStatus(id);
      toast.success('Video status updated');
      fetchVideos();
    } catch (error) {
      toast.error('Failed to update status');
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
    setEditingVideo(null);
  };

  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (video) => {
    setEditingVideo(video);
    setFormData({
      title: video.title,
      description: video.description || '',
      videoUrl: video.videoUrl,
      thumbnailUrl: video.thumbnailUrl || '',
      categoryId: video.categoryId,
      durationMinutes: video.durationMinutes || '',
      isPremium: video.isPremium || false
    });
    setShowModal(true);
  };

  const detectVideoProvider = (url) => {
    if (!url) return null;
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return { name: 'YouTube', icon: Youtube, color: 'text-red-500' };
    } else if (url.includes('vimeo.com')) {
      return { name: 'Vimeo', icon: Video, color: 'text-blue-500' };
    }
    return { name: 'Other', icon: Link2, color: 'text-gray-500' };
  };

  const extractYouTubeId = (url) => {
    if (url.includes('youtu.be/')) {
      return url.substring(url.lastIndexOf('/') + 1);
    } else if (url.includes('v=')) {
      const id = url.substring(url.indexOf('v=') + 2);
      return id.includes('&') ? id.substring(0, id.indexOf('&')) : id;
    }
    return null;
  };

  // If not admin, show access denied message
  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Access Denied</h2>
          <p className="text-gray-500">You don't have permission to access this page.</p>
          <p className="text-sm text-gray-400 mt-2">Your role: {user?.role || 'Not logged in'}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader className="w-8 h-8 animate-spin text-rail-500" />
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-navy-900">Video Lectures</h1>
          <p className="text-gray-500 mt-1">Manage your video lecture library</p>
        </div>
        <button onClick={openAddModal} className="btn-rail">
          <Plus size={16} />
          Add Video
        </button>
      </div>

      {/* Videos Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Provider</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Views</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {videos.map((video) => {
              const provider = detectVideoProvider(video.videoUrl);
              const ProviderIcon = provider?.icon || Link2;
              
              return (
                <tr key={video.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-navy-900">{video.title}</p>
                      <p className="text-xs text-gray-400 truncate max-w-xs">{video.description}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <ProviderIcon size={16} className={provider?.color} />
                      <span className="text-sm">{provider?.name || 'Other'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{video.categoryName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{video.viewsCount || 0}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      video.isActive 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {video.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEditModal(video)}
                        className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(video.id)}
                        className="p-1.5 rounded-lg hover:bg-yellow-50 text-yellow-500 transition-colors"
                        title={video.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {video.isActive ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <button
                        onClick={() => handleDelete(video.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {videos.length === 0 && (
          <div className="text-center py-12">
            <Video size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No videos added yet</p>
            <button onClick={openAddModal} className="btn-rail mt-4">
              Add Your First Video
            </button>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="font-display font-bold text-xl text-navy-900">
                {editingVideo ? 'Edit Video' : 'Add New Video'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium mb-1">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input w-full"
                  required
                />
              </div>

              {/* Video URL */}
              <div>
                <label className="block text-sm font-medium mb-1">Video URL *</label>
                <input
                  type="url"
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
                  className="input w-full"
                  required
                />
                <p className="text-xs text-gray-400 mt-1">
                  Supports YouTube and Vimeo links
                </p>
              </div>

              {/* Preview */}
              {formData.videoUrl && (
                <div className="bg-gray-100 rounded-lg p-4">
                  <p className="text-sm font-medium mb-2">Preview:</p>
                  <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                    {detectVideoProvider(formData.videoUrl)?.name === 'YouTube' && (
                      <Youtube size={40} className="text-red-500" />
                    )}
                    {detectVideoProvider(formData.videoUrl)?.name === 'Vimeo' && (
                      <Video size={40} className="text-blue-500" />
                    )}
                    <span className="ml-2 text-gray-500">
                      {detectVideoProvider(formData.videoUrl)?.name || 'Other'} Video
                    </span>
                  </div>
                </div>
              )}

              {/* Thumbnail URL */}
              <div>
                <label className="block text-sm font-medium mb-1">Thumbnail URL (Optional)</label>
                <input
                  type="url"
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  placeholder="https://example.com/thumbnail.jpg"
                  className="input w-full"
                />
                <p className="text-xs text-gray-400 mt-1">
                  If not provided, thumbnail will be auto-fetched from YouTube/Vimeo
                </p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input w-full"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-sm font-medium mb-1">Category *</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="input w-full"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium mb-1">Duration (minutes)</label>
                  <input
                    type="number"
                    value={formData.durationMinutes}
                    onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })}
                    className="input w-full"
                    placeholder="Optional"
                  />
                </div>
              </div>

              {/* Premium Checkbox */}
              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPremium}
                    onChange={(e) => setFormData({ ...formData, isPremium: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">Premium Content (requires subscription)</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-rail flex-1">
                  {editingVideo ? 'Update Video' : 'Add Video'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-outline flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}