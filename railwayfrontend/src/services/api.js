// src/services/api.js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
})

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tym_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    // Log requests in development
    if (import.meta.env.DEV) {
      console.log(`🚀 ${config.method.toUpperCase()} ${config.url}`, config.params || config.data)
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Log responses in development
    if (import.meta.env.DEV) {
      console.log(`✅ ${response.status} ${response.config.url}`, response.data)
    }
    return response
  },
  (error) => {
    // Log errors
    if (error.response) {
      console.error(`❌ ${error.response.status} ${error.config?.url}`, error.response.data)
      
      // Handle 401 Unauthorized
      if (error.response.status === 401) {
        localStorage.removeItem('tym_token')
        localStorage.removeItem('tym_user')
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login'
        }
      }
      
      // Handle 403 Forbidden
      if (error.response.status === 403) {
        console.error('Access forbidden - you do not have permission')
      }
      
      // Handle 404 Not Found
      if (error.response.status === 404) {
        console.error('Resource not found')
      }
      
      // Handle validation errors (400)
      if (error.response.status === 400) {
        console.error('Validation error:', error.response.data)
      }
      
      // Handle server errors (500)
      if (error.response.status >= 500) {
        console.error('Server error:', error.response.data)
      }
    } else if (error.request) {
      console.error('No response received from server:', error.request)
    } else {
      console.error('Request error:', error.message)
    }
    
    return Promise.reject(error)
  }
)

// ==================== AUTH SERVICE ====================
export const authService = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (userData) => api.post('/api/auth/register', userData),
  logout: () => api.post('/api/auth/logout'),
  getCurrentUser: () => api.get('/api/auth/me'),
}

// ==================== USER SERVICE ====================
export const userService = {
  // Profile endpoints
  getProfile: () => api.get('/api/users/profile'),
  updateProfile: (userData) => api.put('/api/users/profile', userData),
  changePassword: (oldPassword, newPassword) => 
    api.post('/api/users/change-password', null, { params: { oldPassword, newPassword } }),
  
  // User management
  getUserById: (id) => api.get(`/api/users/${id}`),
  getUserByUsername: (username) => api.get(`/api/users/username/${username}`),
  getAllUsers: (params) => api.get('/api/users', { params }),
  updateUser: (id, userData) => api.put(`/api/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/api/users/${id}`),
  toggleUserStatus: (id) => api.patch(`/api/users/${id}/toggle-status`),
  
  // Search and filters
  searchUsers: (params) => api.get('/api/users/search', { params }),
  getUsersByRole: (role) => api.get(`/api/users/role/${role}`),
  
  // Statistics
  getUserStatistics: () => api.get('/api/users/statistics'),
}

// ==================== STUDY MATERIAL SERVICE ====================
export const studyMaterialService = {
  getAll: (params) => api.get('/api/study-materials', { params }),
  getById: (id) => api.get(`/api/study-materials/${id}`),
  getByCategory: (categoryId, params) => 
    api.get(`/api/study-materials/category/${categoryId}`, { params }),
  getFreeByCategory: (categoryId, params) => 
    api.get(`/api/study-materials/category/${categoryId}/free`, { params }),
  getPremiumByCategory: (categoryId, params) => 
    api.get(`/api/study-materials/category/${categoryId}/premium`, { params }),
  search: (params) => 
    api.get('/api/study-materials/search', { params }),
  getPopular: (params) => 
    api.get('/api/study-materials/popular', { params }),
  getRecent: (params) => 
    api.get('/api/study-materials/recent', { params }),
  create: (data) => api.post('/api/study-materials', data),
  update: (id, data) => api.put(`/api/study-materials/${id}`, data),
  delete: (id) => api.delete(`/api/study-materials/${id}`),
  toggleStatus: (id) => api.patch(`/api/study-materials/${id}/toggle-status`),
  togglePremium: (id) => api.patch(`/api/study-materials/${id}/toggle-premium`),
  uploadPDF: (formData) => api.post('/api/study-materials/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  downloadPDF: (id) => api.get(`/api/study-materials/${id}/download`, { responseType: 'blob' })
}

// ==================== VIDEO SERVICE ====================
export const videoService = {
  getAll: (params) => api.get('/api/videos', { params }),
  getById: (id) => api.get(`/api/videos/${id}`),
  getByIdForUser: (userId, videoId) => api.get(`/api/videos/user/${userId}/${videoId}`),
  getByCategory: (categoryId, params) => 
    api.get(`/api/videos/category/${categoryId}`, { params }),
  search: (params) => 
    api.get('/api/videos/search', { params }),
  getPopular: (params) => 
    api.get('/api/videos/popular', { params }),
  getRecent: (params) => 
    api.get('/api/videos/recent', { params }),
  
  create: (data) => api.post('/api/videos', data),
  
  upload: (formData) => api.post('/api/videos/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  update: (id, data) => api.put(`/api/videos/${id}`, data),
  delete: (id) => api.delete(`/api/videos/${id}`),
  toggleStatus: (id) => api.patch(`/api/videos/${id}/toggle-status`),
  togglePremium: (id) => api.patch(`/api/videos/${id}/toggle-premium`),
}

// ==================== MOCK TEST SERVICE ====================
export const mockTestService = {
  // Basic CRUD
  getAll: (params) => api.get('/api/mock-tests', { params }),
  getActive: (params) => api.get('/api/mock-tests/active', { params }),
  getById: (id) => api.get(`/api/mock-tests/${id}`),
  getWithQuestions: (id) => api.get(`/api/mock-tests/${id}/questions`),
  
  // Filters
  getByCategory: (categoryId, params) => 
    api.get(`/api/mock-tests/category/${categoryId}`, { params }),
  getByDifficulty: (difficulty, params) => 
    api.get(`/api/mock-tests/difficulty/${difficulty}`, { params }),
  getPopular: (params) => 
    api.get('/api/mock-tests/popular', { params }),
  search: (params) => 
    api.get('/api/mock-tests/search', { params }),
  
  // Admin operations
  create: (data) => api.post('/api/mock-tests', data),
  update: (id, data) => api.put(`/api/mock-tests/${id}`, data),
  delete: (id) => api.delete(`/api/mock-tests/${id}`),
  toggleStatus: (id) => api.patch(`/api/mock-tests/${id}/toggle-status`),
  
  // Test attempts
  startAttempt: (testId, userId) => 
    api.post(`/api/mock-tests/${testId}/start`, null, { params: { userId } }),
  submitAnswer: (attemptId, answerData) => 
    api.post(`/api/mock-tests/attempts/${attemptId}/submit`, answerData),
  completeTest: (attemptId) => 
    api.post(`/api/mock-tests/attempts/${attemptId}/complete`),
  getAttemptDetails: (attemptId) => 
    api.get(`/api/mock-tests/attempts/${attemptId}`),
  getUserTestHistory: (userId) => 
    api.get(`/api/mock-tests/user/${userId}/attempts`),
  
  // Statistics
  getTestStatistics: (testId) => 
    api.get(`/api/mock-tests/${testId}/statistics`),
  getLeaderboard: (testId, limit = 10) => 
    api.get(`/api/mock-tests/${testId}/leaderboard`, { params: { limit } }),
}

// ==================== PROGRESS SERVICE ====================
export const progressService = {
  getUserProgress: (userId) => api.get(`/api/progress/user/${userId}`),
  getProgressSummary: (userId) => api.get(`/api/progress/summary/${userId}`),
  getRecentActivity: (userId, limit = 10) => 
    api.get(`/api/progress/recent/${userId}`, { params: { limit } }),
  getInProgressItems: (userId) => api.get(`/api/progress/in-progress/${userId}`),
  getStudyMaterialProgress: (userId, materialId) => 
    api.get(`/api/progress/study-material/${userId}/${materialId}`),
  getVideoProgress: (userId, videoId) => 
    api.get(`/api/progress/video/${userId}/${videoId}`),
  updateStudyMaterialProgress: (userId, materialId, progress) => 
    api.post('/api/progress/study-material', null, { params: { userId, materialId, progress } }),
  updateVideoProgress: (userId, videoId, progress) => 
    api.post('/api/progress/video', null, { params: { userId, videoId, progress } }),
  markStudyMaterialAsCompleted: (userId, materialId) => 
    api.post(`/api/progress/study-material/${userId}/${materialId}/complete`),
  markVideoAsWatched: (userId, videoId) => 
    api.post(`/api/progress/video/${userId}/${videoId}/complete`),
  getOverallProgress: (userId) => api.get(`/api/progress/overall/${userId}`),
  getCurrentStreak: (userId) => api.get(`/api/progress/streak/${userId}`),
  getCategoryWiseProgress: (userId) => api.get(`/api/progress/categories/${userId}`),
  getWeeklyActivity: (userId) => api.get(`/api/progress/weekly/${userId}`),
  deleteUserProgress: (userId) => api.delete(`/api/progress/user/${userId}`),
}

// ==================== DASHBOARD SERVICE ====================
export const dashboardService = {
  getUserDashboard: (userId) => api.get(`/api/dashboard/user/${userId}`),
  getDashboard: (userId) => api.get('/api/dashboard', { params: { userId } }),
  get: () => api.get('/api/dashboard'),
}

// ==================== CATEGORY SERVICE ====================
export const categoryService = {
  getAll: (params) => api.get('/api/categories', { params }),
  getById: (id) => api.get(`/api/categories/${id}`),
  getRoot: () => api.get('/api/categories/root'),
  getSubcategories: (parentId) => api.get(`/api/categories/${parentId}/subcategories`),
  getActive: () => api.get('/api/categories/active'),
  getTree: () => api.get('/api/categories/tree'),
  create: (data) => api.post('/api/categories', data),
  update: (id, data) => api.put(`/api/categories/${id}`, data),
  delete: (id) => api.delete(`/api/categories/${id}`),
  toggleStatus: (id) => api.patch(`/api/categories/${id}/toggle-status`),
  getContentCount: (id) => api.get(`/api/categories/${id}/content-count`),
}

// ==================== BOOKMARK SERVICE ====================
export const bookmarkService = {
  getUserBookmarks: (userId, params) => 
    api.get(`/api/bookmarks/user/${userId}`, { params }),
  
  removeById: (bookmarkId) => api.delete(`/api/bookmarks/${bookmarkId}`),
  
  addStudyMaterial: (userId, materialId, notes = '', tags = '') => 
    api.post('/api/bookmarks/study-material', null, { params: { userId, materialId, notes, tags } }),
  
  addVideo: (userId, videoId, notes = '', tags = '') => 
    api.post('/api/bookmarks/video', null, { params: { userId, videoId, notes, tags } }),
  
  removeStudyMaterial: (userId, materialId) => 
    api.delete('/api/bookmarks/study-material', { params: { userId, materialId } }),
  
  removeVideo: (userId, videoId) => 
    api.delete('/api/bookmarks/video', { params: { userId, videoId } }),
  
  // IMPORTANT: Add both method names for compatibility
  checkVideo: (userId, videoId) => 
    api.get('/api/bookmarks/check/video', { params: { userId, videoId } }),
  
  isVideoBookmarked: (userId, videoId) => 
    api.get('/api/bookmarks/check/video', { params: { userId, videoId } }),
  
  checkStudyMaterial: (userId, materialId) => 
    api.get('/api/bookmarks/check/study-material', { params: { userId, materialId } }),
  
  isStudyMaterialBookmarked: (userId, materialId) => 
    api.get('/api/bookmarks/check/study-material', { params: { userId, materialId } }),
}

// Export everything
export default api