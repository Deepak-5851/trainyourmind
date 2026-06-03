// src/services/bookmarkService.js
import api from './api'

export const bookmarkService = {
  /**
   * Get user bookmarks with pagination
   * GET /api/bookmarks/user/{userId}
   */
  getUserBookmarks: async (userId, params = {}) => {
    const response = await api.get(`/api/bookmarks/user/${userId}`, { params })
    return response.data
  },

  /**
   * Get all user bookmarks (without pagination)
   * GET /api/bookmarks/user/{userId}/all
   */
  getAllUserBookmarks: async (userId) => {
    const response = await api.get(`/api/bookmarks/user/${userId}/all`)
    return response.data
  },

  /**
   * Get bookmarks by type
   * GET /api/bookmarks/user/{userId}/type/{type}
   */
  getByType: async (userId, type, params = {}) => {
    const response = await api.get(`/api/bookmarks/user/${userId}/type/${type}`, { params })
    return response.data
  },

  /**
   * Get bookmark by ID
   * GET /api/bookmarks/{bookmarkId}
   */
  getById: async (bookmarkId) => {
    const response = await api.get(`/api/bookmarks/${bookmarkId}`)
    return response.data
  },

  /**
   * Add study material bookmark
   * POST /api/bookmarks/study-material
   */
  addStudyMaterial: async (userId, materialId, notes = '', tags = '') => {
    const response = await api.post('/api/bookmarks/study-material', null, {
      params: { userId, materialId, notes, tags }
    })
    return response.data
  },

  /**
   * Add video bookmark
   * POST /api/bookmarks/video
   */
  addVideo: async (userId, videoId, notes = '', tags = '') => {
    const response = await api.post('/api/bookmarks/video', null, {
      params: { userId, videoId, notes, tags }
    })
    return response.data
  },

  /**
   * Add question bookmark
   * POST /api/bookmarks/question
   */
  addQuestion: async (userId, questionId, notes = '', tags = '') => {
    const response = await api.post('/api/bookmarks/question', null, {
      params: { userId, questionId, notes, tags }
    })
    return response.data
  },

  /**
   * Remove study material bookmark
   * DELETE /api/bookmarks/study-material
   */
  removeStudyMaterial: async (userId, materialId) => {
    const response = await api.delete('/api/bookmarks/study-material', {
      params: { userId, materialId }
    })
    return response.data
  },

  /**
   * Remove video bookmark
   * DELETE /api/bookmarks/video
   */
  removeVideo: async (userId, videoId) => {
    const response = await api.delete('/api/bookmarks/video', {
      params: { userId, videoId }
    })
    return response.data
  },

  /**
   * Remove question bookmark
   * DELETE /api/bookmarks/question
   */
  removeQuestion: async (userId, questionId) => {
    const response = await api.delete('/api/bookmarks/question', {
      params: { userId, questionId }
    })
    return response.data
  },

  /**
   * Remove bookmark by ID
   * DELETE /api/bookmarks/{bookmarkId}
   */
  removeById: async (bookmarkId) => {
    const response = await api.delete(`/api/bookmarks/${bookmarkId}`)
    return response.data
  },

  /**
   * Update bookmark notes
   * PUT /api/bookmarks/{bookmarkId}/notes
   */
  updateNotes: async (bookmarkId, notes) => {
    const response = await api.put(`/api/bookmarks/${bookmarkId}/notes`, null, {
      params: { notes }
    })
    return response.data
  },

  /**
   * Update bookmark tags
   * PUT /api/bookmarks/{bookmarkId}/tags
   */
  updateTags: async (bookmarkId, tags) => {
    const response = await api.put(`/api/bookmarks/${bookmarkId}/tags`, null, {
      params: { tags }
    })
    return response.data
  },

  /**
   * Check if study material is bookmarked
   * GET /api/bookmarks/check/study-material
   */
  checkStudyMaterial: async (userId, materialId) => {
    const response = await api.get('/api/bookmarks/check/study-material', {
      params: { userId, materialId }
    })
    return response.data
  },

  /**
   * Check if video is bookmarked
   * GET /api/bookmarks/check/video
   */
  checkVideo: async (userId, videoId) => {
    const response = await api.get('/api/bookmarks/check/video', {
      params: { userId, videoId }
    })
    return response.data
  },

  /**
   * Check if question is bookmarked
   * GET /api/bookmarks/check/question
   */
  checkQuestion: async (userId, questionId) => {
    const response = await api.get('/api/bookmarks/check/question', {
      params: { userId, questionId }
    })
    return response.data
  },

  /**
   * Get bookmark count by user
   * GET /api/bookmarks/user/{userId}/count
   */
  getCountByUser: async (userId) => {
    const response = await api.get(`/api/bookmarks/user/${userId}/count`)
    return response.data
  },

  /**
   * Search bookmarks
   * GET /api/bookmarks/user/{userId}/search
   */
  search: async (userId, keyword) => {
    const response = await api.get(`/api/bookmarks/user/${userId}/search`, {
      params: { keyword }
    })
    return response.data
  },

  /**
   * Get recent bookmarks
   * GET /api/bookmarks/user/{userId}/recent
   */
  getRecent: async (userId, limit = 5) => {
    const response = await api.get(`/api/bookmarks/user/${userId}/recent`, {
      params: { limit }
    })
    return response.data
  },

  /**
   * Delete all user bookmarks
   * DELETE /api/bookmarks/user/{userId}
   */
  deleteAllUserBookmarks: async (userId) => {
    const response = await api.delete(`/api/bookmarks/user/${userId}`)
    return response.data
  }
}