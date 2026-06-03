import { Outlet, Navigate } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Sidebar from './Sidebar'
import { useAuth } from '../../context/AuthContext'
import { Toaster } from 'react-hot-toast'

const toastOpts = {
  style: { background: '#fff', color: '#111827', border: '1px solid #e5e7eb', fontFamily: 'Plus Jakarta Sans', fontSize: '14px' },
  success: { iconTheme: { primary: '#f97316', secondary: '#fff' } },
}

export function PublicLayout() {
  return (
    <>
      <Toaster position="top-right" toastOptions={toastOpts} />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </>
  )
}

export function DashboardLayout() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center">
        <div className="w-10 h-10 border-3 border-rail-200 border-t-rail-500 rounded-full animate-spin mx-auto mb-3" style={{ borderWidth: 3 }} />
        <p className="text-gray-500 font-body text-sm">Loading your dashboard...</p>
      </div>
    </div>
  )

  if (!isAuthenticated) return <Navigate to="/login" replace />

  return (
    <>
      <Toaster position="top-right" toastOptions={toastOpts} />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 lg:ml-60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  )
}
