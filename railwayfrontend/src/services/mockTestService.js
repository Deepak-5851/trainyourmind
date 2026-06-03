// services/mockTestService.js
import api from './api'

export const mockTestService = {
  /**
   * Get all mock tests with pagination
   * GET /api/mock-tests?page=0&size=10&sortBy=id&sortDirection=asc
   */
  getAllMockTests: async (page = 0, size = 10, sortBy = 'id', sortDirection = 'asc') => {
    const response = await api.get('/mock-tests', {
      params: { page, size, sortBy, sortDirection }
    })
    return response.data
  },

  /**
   * Get active mock tests
   * GET /api/mock-tests/active?page=0&size=10
   */
  getActiveMockTests: async (page = 0, size = 10) => {
    const response = await api.get('/mock-tests/active', {
      params: { page, size }
    })
    return response.data
  },

  /**
   * Get mock test by ID
   * GET /api/mock-tests/{id}
   */
  getMockTestById: async (id) => {
    const response = await api.get(`/mock-tests/${id}`)
    return response.data
  },

  /**
   * Get mock test with questions
   * GET /api/mock-tests/{id}/questions
   */
  getMockTestWithQuestions: async (id) => {
    const response = await api.get(`/mock-tests/${id}/questions`)
    return response.data
  },

  /**
   * Get mock tests by category
   * GET /api/mock-tests/category/{categoryId}?page=0&size=10
   */
  getMockTestsByCategory: async (categoryId, page = 0, size = 10) => {
    const response = await api.get(`/mock-tests/category/${categoryId}`, {
      params: { page, size }
    })
    return response.data
  },

  /**
   * Get mock tests by difficulty
   * GET /api/mock-tests/difficulty/{difficulty}?page=0&size=10
   */
  getMockTestsByDifficulty: async (difficulty, page = 0, size = 10) => {
    const response = await api.get(`/mock-tests/difficulty/${difficulty}`, {
      params: { page, size }
    })
    return response.data
  },

  /**
   * Get popular mock tests
   * GET /api/mock-tests/popular?page=0&size=10
   */
  getPopularMockTests: async (page = 0, size = 10) => {
    const response = await api.get('/mock-tests/popular', {
      params: { page, size }
    })
    return response.data
  },

  /**
   * Search mock tests
   * GET /api/mock-tests/search?keyword=xxx&page=0&size=10
   */
  searchMockTests: async (keyword, page = 0, size = 10) => {
    const response = await api.get('/mock-tests/search', {
      params: { keyword, page, size }
    })
    return response.data
  },

  /**
   * Create mock test (Admin only)
   * POST /api/mock-tests
   */
  createMockTest: async (mockTestData) => {
    const response = await api.post('/mock-tests', mockTestData)
    return response.data
  },

  /**
   * Update mock test (Admin only)
   * PUT /api/mock-tests/{id}
   */
  updateMockTest: async (id, mockTestData) => {
    const response = await api.put(`/mock-tests/${id}`, mockTestData)
    return response.data
  },

  /**
   * Delete mock test (Admin only)
   * DELETE /api/mock-tests/{id}
   */
  deleteMockTest: async (id) => {
    const response = await api.delete(`/mock-tests/${id}`)
    return response.data
  },

  /**
   * Toggle mock test status (Admin only)
   * PATCH /api/mock-tests/{id}/toggle-status
   */
  toggleMockTestStatus: async (id) => {
    const response = await api.patch(`/mock-tests/${id}/toggle-status`)
    return response.data
  },

  /**
   * Start a test attempt
   * POST /api/mock-tests/{testId}/start?userId={userId}
   */
  startTest: async (testId, userId) => {
    const response = await api.post(`/mock-tests/${testId}/start`, null, {
      params: { userId }
    })
    return response.data
  },

  /**
   * Submit an answer
   * POST /api/mock-tests/attempts/{attemptId}/submit
   */
  submitAnswer: async (attemptId, answerData) => {
    const response = await api.post(`/mock-tests/attempts/${attemptId}/submit`, answerData)
    return response.data
  },

  /**
   * Complete a test
   * POST /api/mock-tests/attempts/{attemptId}/complete
   */
  completeTest: async (attemptId) => {
    const response = await api.post(`/mock-tests/attempts/${attemptId}/complete`)
    return response.data
  },

  /**
   * Get test attempt details
   * GET /api/mock-tests/attempts/{attemptId}
   */
  getTestAttemptDetails: async (attemptId) => {
    const response = await api.get(`/mock-tests/attempts/${attemptId}`)
    return response.data
  },

  /**
   * Get user test history
   * GET /api/mock-tests/user/{userId}/attempts
   */
  getUserTestHistory: async (userId) => {
    const response = await api.get(`/mock-tests/user/${userId}/attempts`)
    return response.data
  },

  /**
   * Get test statistics
   * GET /api/mock-tests/{testId}/statistics
   */
  getTestStatistics: async (testId) => {
    const response = await api.get(`/mock-tests/${testId}/statistics`)
    return response.data
  },

  /**
   * Get test leaderboard
   * GET /api/mock-tests/{testId}/leaderboard?limit=10
   */
  getLeaderboard: async (testId, limit = 10) => {
    const response = await api.get(`/mock-tests/${testId}/leaderboard`, {
      params: { limit }
    })
    return response.data
  }
}