import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('tym_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        try {
          // Optionally verify token with backend here
          const storedUser = localStorage.getItem('tym_user')
          if (storedUser) {
            setUser(JSON.parse(storedUser))
          }
        } catch (error) {
          console.error('Failed to restore session:', error)
          logout()
        }
      }
      setLoading(false)
    }
    initAuth()
  }, [])

  // After login, add this debug line
const login = async (credentials) => {
  try {
    const res = await api.post('/api/auth/login', credentials)
    const { token: jwt } = res.data
    
    localStorage.setItem('tym_token', jwt)
    api.defaults.headers.common['Authorization'] = `Bearer ${jwt}`
    
    // Fetch user profile to get role
    const userRes = await api.get('/api/auth/me')
    console.log('User data from backend:', userRes.data)  // DEBUG: Check what's coming from backend
    
    localStorage.setItem('tym_user', JSON.stringify(userRes.data))
    setUser(userRes.data)
    setToken(jwt)
    
    return { success: true }
  } catch (error) {
    console.error('Login error:', error)
    return { success: false, error: error.response?.data?.message || 'Login failed' }
  }
}

  const register = async (data) => {
    try {
      const res = await api.post('/api/auth/register', data)
      return { success: true, data: res.data }
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || error.message || 'Registration failed' 
      }
    }
  }

  const logout = async () => {
    try {
      await api.post('/api/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('tym_token')
      localStorage.removeItem('tym_user')
      setToken(null)
      setUser(null)
      delete api.defaults.headers.common['Authorization']
    }
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      loading, 
      login, 
      register, 
      logout, 
      isAuthenticated: !!token 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}