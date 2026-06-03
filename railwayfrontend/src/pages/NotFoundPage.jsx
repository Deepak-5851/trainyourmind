// NotFoundPage.jsx
import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rail-50 to-white">
      <div className="text-center max-w-md mx-auto px-4">
        {/* Animated Train */}
        <div className="relative mb-8">
          <div className="text-8xl animate-bounce">🚂</div>
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-rail-500 to-transparent rounded-full animate-pulse"></div>
        </div>

        {/* Error Code */}
        <p className="font-mono text-8xl font-bold text-gray-200 mb-4">404</p>
        
        {/* Message */}
        <h1 className="font-display font-bold text-3xl text-navy-900 mb-3">
          Off the Track!
        </h1>
        <p className="text-gray-500 font-body mb-8">
          The page you're looking for has left the station. Let's get you back on track.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="btn-rail inline-flex items-center justify-center gap-2"
          >
            <Home size={16} />
            Go to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 border-2 border-rail-200 text-rail-600 rounded-xl font-semibold hover:bg-rail-50 transition-colors inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>

        {/* Helpful Links */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-sm text-gray-400 mb-3">Popular destinations:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link to="/dashboard" className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
              Dashboard
            </Link>
            <Link to="/study-materials" className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
              Study Materials
            </Link>
            <Link to="/mock-tests" className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
              Mock Tests
            </Link>
            <Link to="/progress" className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
              Progress
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}