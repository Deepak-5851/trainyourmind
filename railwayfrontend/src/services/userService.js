// services/userService.js
import api from './api'

export const userService = {
  /**
   * Get current user profile
   * GET /api/users/profile
   */
  getUserProfile: async () => {
    const response = await api.get('/users/profile')
    return response.data
  },

  /**
   * Get user by ID
   * GET /api/users/{id}
   */
  getUserById: async (id) => {
    const response = await api.get(`/users/${id}`)
    return response.data
  },

  /**
   * Get user by username
   * GET /api/users/username/{username}
   */
  getUserByUsername: async (username) => {
    const response = await api.get(`/users/username/${username}`)
    return response.data
  },

  /**
   * Get all users (paginated) - Admin only
   * GET /api/users?page=0&size=10&sortBy=id&sortDirection=asc
   */
  getAllUsers: async (page = 0, size = 10, sortBy = 'id', sortDirection = 'asc') => {
    const response = await api.get('/users', {
      params: { page, size, sortBy, sortDirection }
    })
    return response.data
  },

  /**
   * Update user
   * PUT /api/users/{id}
   */
  updateUser: async (id, userData) => {
    const response = await api.put(`/users/${id}`, userData)
    return response.data
  },

  /**
   * Update current user profile (convenience method)
   */
  updateUserProfile: async (userData) => {
    const user = JSON.parse(localStorage.getItem('tym_user') || '{}')
    if (!user.id) throw new Error('User not authenticated')
    return userService.updateUser(user.id, userData)
  },

  /**
   * Change password
   * POST /api/users/{id}/change-password?oldPassword=xxx&newPassword=xxx
   */
  changePassword: async (id, oldPassword, newPassword) => {
    const response = await api.post(`/users/${id}/change-password`, null, {
      params: { oldPassword, newPassword }
    })
    return response.data
  },

  /**
   * Delete user - Admin only
   * DELETE /api/users/{id}
   */
  deleteUser: async (id) => {
    const response = await api.delete(`/users/${id}`)
    return response.data
  },

  /**
   * Toggle user status - Admin only
   * PATCH /api/users/{id}/toggle-status
   */
  toggleUserStatus: async (id) => {
    const response = await api.patch(`/users/${id}/toggle-status`)
    return response.data
  },

  /**
   * Search users - Admin only
   * GET /api/users/search?keyword=xxx&page=0&size=10
   */
  searchUsers: async (keyword, page = 0, size = 10) => {
    const response = await api.get('/users/search', {
      params: { keyword, page, size }
    })
    return response.data
  },

  /**
   * Get users by role - Admin only
   * GET /api/users/role/{role}
   */
  getUsersByRole: async (role) => {
    const response = await api.get(`/users/role/${role}`)
    return response.data
  },

  /**
   * Get user statistics - Admin only
   * GET /api/users/statistics
   */
  getUserStatistics: async () => {
    const response = await api.get('/users/statistics')
    return response.data
  },

  /**
   * Get user stats for profile page
   * Combines data from multiple services
   */
  getUserStats: async (userId) => {
    try {
      // Get user details
      const user = await userService.getUserById(userId)
      
      // Get progress summary from progress service
      const progress = await progressService.getProgressSummary(userId)
      
      return {
        studyStreak: progress.currentStreak || 0,
        totalPoints: calculatePoints(progress),
        currentLevel: calculateLevel(progress),
        joinedDate: user.createdAt || new Date().toISOString(),
        totalStudyHours: Math.round((progress.totalStudyTimeMinutes || 0) / 60),
        materialsCompleted: progress.completedStudyMaterials || 0,
        videosWatched: progress.watchedVideos || 0,
        testsAttempted: progress.totalTestsTaken || 0,
        testsPassed: progress.passedTests || 0,
        averageScore: progress.averageTestScore || 0
      }
    } catch (error) {
      console.error('Failed to get user stats:', error)
      throw error
    }
  },

  /**
   * Upload profile image
   * You'll need to create this endpoint in your backend
   */
  uploadProfileImage: async (formData) => {
    try {
      const response = await api.post('/users/profile/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      return response.data
    } catch (error) {
      console.warn('Profile image upload endpoint not implemented')
      // For development, return success
      return { success: true, message: 'Profile image updated (mock)' }
    }
  },

  /**
   * Get user achievements
   * You'll need to create this endpoint in your backend
   */
  getUserAchievements: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}/achievements`)
      return response.data
    } catch (error) {
      console.warn('Achievements endpoint not implemented')
      // Return mock achievements for development
      return {
        earnedCount: 4,
        totalCount: 12,
        totalPoints: 1850,
        achievements: [
          { emoji: '🏅', name: 'First Step', desc: 'Completed your first study material', earned: true },
          { emoji: '🔥', name: 'Week Warrior', desc: 'Studied 7 days in a row', earned: true },
          { emoji: '🏆', name: 'Test Topper', desc: 'Scored above 80% in a mock test', earned: true },
          { emoji: '📚', name: 'Bookworm', desc: 'Read 50+ study materials', earned: true }
        ]
      }
    }
  }
}

// Helper functions for calculations
const calculatePoints = (progress) => {
  let points = 0
  points += (progress.completedStudyMaterials || 0) * 10
  points += (progress.watchedVideos || 0) * 5
  points += (progress.passedTests || 0) * 50
  points += (progress.currentStreak || 0) * 2
  return points
}

const calculateLevel = (progress) => {
  const points = calculatePoints(progress)
  if (points < 100) return 'Beginner'
  if (points < 300) return 'Intermediate'
  if (points < 600) return 'Advanced'
  return 'Expert'
}
