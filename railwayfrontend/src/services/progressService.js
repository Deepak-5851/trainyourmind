// services/progressService.js
import api from './api'

export const progressService = {
  /**
   * Get user progress
   * GET /api/progress/user/{userId}
   */
  getUserProgress: async (userId) => {
    const response = await api.get(`/progress/user/${userId}`)
    return response.data
  },

  /**
   * Get progress summary
   * GET /api/progress/summary/{userId}
   */
  getProgressSummary: async (userId) => {
    const response = await api.get(`/progress/summary/${userId}`)
    return response.data
  },

  /**
   * Get recent activity
   * GET /api/progress/recent/{userId}?limit=10
   */
  getRecentActivity: async (userId, limit = 10) => {
    const response = await api.get(`/progress/recent/${userId}`, {
      params: { limit }
    })
    return response.data
  },

  /**
   * Get in-progress items
   * GET /api/progress/in-progress/{userId}
   */
  getInProgressItems: async (userId) => {
    const response = await api.get(`/progress/in-progress/${userId}`)
    return response.data
  },

  /**
   * Get study material progress
   * GET /api/progress/study-material/{userId}/{materialId}
   */
  getStudyMaterialProgress: async (userId, materialId) => {
    const response = await api.get(`/progress/study-material/${userId}/${materialId}`)
    return response.data
  },

  /**
   * Get video progress
   * GET /api/progress/video/{userId}/{videoId}
   */
  getVideoProgress: async (userId, videoId) => {
    const response = await api.get(`/progress/video/${userId}/${videoId}`)
    return response.data
  },

  /**
   * Update study material progress
   * POST /api/progress/study-material?userId={userId}&materialId={materialId}&progress={progress}
   */
  updateStudyMaterialProgress: async (userId, materialId, progress) => {
    const response = await api.post('/progress/study-material', null, {
      params: { userId, materialId, progress }
    })
    return response.data
  },

  /**
   * Update video progress
   * POST /api/progress/video?userId={userId}&videoId={videoId}&progress={progress}
   */
  updateVideoProgress: async (userId, videoId, progress) => {
    const response = await api.post('/progress/video', null, {
      params: { userId, videoId, progress }
    })
    return response.data
  },

  /**
   * Mark study material as completed
   * POST /api/progress/study-material/{userId}/{materialId}/complete
   */
  markStudyMaterialAsCompleted: async (userId, materialId) => {
    const response = await api.post(`/progress/study-material/${userId}/${materialId}/complete`)
    return response.data
  },

  /**
   * Mark video as watched
   * POST /api/progress/video/{userId}/{videoId}/complete
   */
  markVideoAsWatched: async (userId, videoId) => {
    const response = await api.post(`/progress/video/${userId}/${videoId}/complete`)
    return response.data
  },

  /**
   * Get overall progress percentage
   * GET /api/progress/overall/{userId}
   */
  getOverallProgressPercentage: async (userId) => {
    const response = await api.get(`/progress/overall/${userId}`)
    return response.data
  },

  /**
   * Get current streak
   * GET /api/progress/streak/{userId}
   */
  getCurrentStreak: async (userId) => {
    const response = await api.get(`/progress/streak/${userId}`)
    return response.data
  },

  /**
   * Get category-wise progress
   * GET /api/progress/categories/{userId}
   */
  getCategoryWiseProgress: async (userId) => {
    const response = await api.get(`/progress/categories/${userId}`)
    return response.data
  },

  /**
   * Get weekly activity
   * GET /api/progress/weekly/{userId}
   */
  getWeeklyActivity: async (userId) => {
    const response = await api.get(`/progress/weekly/${userId}`)
    return response.data
  },

  /**
   * Delete user progress
   * DELETE /api/progress/user/{userId}
   */
  deleteUserProgress: async (userId) => {
    const response = await api.delete(`/progress/user/${userId}`)
    return response.data
  },

  /**
   * Get subject accuracy (custom method - not in controller yet)
   * You'll need to add this endpoint to your backend
   */
  getSubjectAccuracy: async (userId, subject) => {
    // This endpoint doesn't exist yet - you'll need to create it
    // For now, return mock data
    console.warn('getSubjectAccuracy endpoint not implemented')
    return { accuracy: Math.floor(Math.random() * 30) + 60 }
  }
}