// src/components/VideoPlayer/VideoPlayer.jsx
import { useState, useEffect, useRef } from 'react'
import { Loader, Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { progressService } from '../../services/api'
import toast from 'react-hot-toast'

export default function VideoPlayer({ video }) {
  const { user } = useAuth()
  const [embedUrl, setEmbedUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [watchProgress, setWatchProgress] = useState(0)
  const [lastSavedProgress, setLastSavedProgress] = useState(0)
  const [watchTime, setWatchTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const iframeRef = useRef(null)
  const progressIntervalRef = useRef(null)

  useEffect(() => {
    if (video) {
      const url = getEmbedUrl(video)
      console.log('Generated embed URL:', url)
      setEmbedUrl(url)
      setLoading(false)
      
      // Fetch existing progress when video loads
      if (user?.id && video.id) {
        fetchVideoProgress()
      }
    }
  }, [video, user?.id])

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current)
      }
      // Save final progress when component unmounts
      if (watchProgress > lastSavedProgress && user?.id && video?.id) {
        saveProgress(watchProgress)
      }
    }
  }, [watchProgress, lastSavedProgress, user?.id, video?.id])

  const fetchVideoProgress = async () => {
    try {
      const response = await progressService.getVideoProgress(user.id, video.id)
      const progress = response?.data?.progressPercentage || 0
      setWatchProgress(progress)
      setLastSavedProgress(progress)
      console.log('Loaded video progress:', progress)
    } catch (error) {
      console.error('Failed to fetch video progress:', error)
    }
  }

  const saveProgress = async (progress) => {
    if (!user?.id || !video?.id) return
    
    try {
      await progressService.updateVideoProgress(user.id, video.id, progress)
      setLastSavedProgress(progress)
      console.log('Saved video progress:', progress)
      
      // Show completion message
      if (progress >= 90 && lastSavedProgress < 90) {
        toast.success(`🎉 Great! You've watched "${video.title}"`)
      }
    } catch (error) {
      console.error('Failed to save video progress:', error)
    }
  }

  // Simulate progress tracking for embedded videos
  // In a real implementation, you'd use YouTube/Vimeo API to get actual play time
  const startProgressTracking = () => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current)
    
    progressIntervalRef.current = setInterval(() => {
      setWatchTime(prev => {
        const newTime = prev + 5 // Add 5 seconds every interval
        const durationSeconds = (video.durationMinutes || 30) * 60
        let newProgress = Math.min(Math.floor((newTime / durationSeconds) * 100), 100)
        
        // Only update if progress increased
        if (newProgress > watchProgress) {
          setWatchProgress(newProgress)
          
          // Save progress every 5% increase
          if (newProgress - lastSavedProgress >= 5 || newProgress === 100) {
            saveProgress(newProgress)
          }
        }
        
        return newTime
      })
    }, 5000) // Update every 5 seconds
  }

  const stopProgressTracking = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current)
      progressIntervalRef.current = null
    }
  }

  const getEmbedUrl = (videoData) => {
    if (videoData.videoProvider === 'YOUTUBE' && videoData.videoId) {
      // Add enablejsapi=1 to enable YouTube API
      return `https://www.youtube.com/embed/${videoData.videoId}?enablejsapi=1&origin=${window.location.origin}`
    }
    
    if (videoData.videoProvider === 'VIMEO' && videoData.videoId) {
      return `https://player.vimeo.com/video/${videoData.videoId}`
    }
    
    const url = videoData.videoUrl
    if (url) {
      console.log('Extracting from URL:', url)
      
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        let videoId = ''
        if (url.includes('youtu.be/')) {
          videoId = url.substring(url.lastIndexOf('/') + 1)
          if (videoId.includes('?')) videoId = videoId.substring(0, videoId.indexOf('?'))
        } else if (url.includes('v=')) {
          videoId = url.substring(url.indexOf('v=') + 2)
          if (videoId.includes('&')) videoId = videoId.substring(0, videoId.indexOf('&'))
        } else if (url.includes('embed/')) {
          videoId = url.substring(url.indexOf('embed/') + 6)
          if (videoId.includes('?')) videoId = videoId.substring(0, videoId.indexOf('?'))
        }
        console.log('Extracted YouTube ID:', videoId)
        return `https://www.youtube.com/embed/${videoId}?enablejsapi=1`
      }
      
      if (url.includes('vimeo.com')) {
        const videoId = url.substring(url.lastIndexOf('/') + 1)
        if (videoId.includes('?')) {
          return `https://player.vimeo.com/video/${videoId.substring(0, videoId.indexOf('?'))}`
        }
        return `https://player.vimeo.com/video/${videoId}`
      }
      
      return url
    }
    
    setError(true)
    return ''
  }

  const handleIframeLoad = () => {
    setLoading(false)
    // Start tracking when iframe loads
    startProgressTracking()
  }

  const handleIframeError = () => {
    setLoading(false)
    setError(true)
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    if (!isPlaying) {
      startProgressTracking()
    } else {
      stopProgressTracking()
    }
  }

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted)
  }

  const handleFullscreen = () => {
    const container = document.getElementById('video-container')
    if (!isFullscreen) {
      container?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const durationMinutes = video?.durationMinutes || 0
  const durationSeconds = durationMinutes * 60
  const currentTime = Math.floor((watchProgress / 100) * durationSeconds)

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-900">
        <Loader className="w-8 h-8 animate-spin text-white" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white">
        <div className="text-red-500 text-5xl mb-4">⚠️</div>
        <p className="text-center">Failed to load video</p>
        <p className="text-sm text-gray-400 mt-2">Please try opening in new tab</p>
      </div>
    )
  }

  return (
    <div id="video-container" className="w-full h-full relative bg-black">
      {/* Video Iframe */}
      <iframe
        ref={iframeRef}
        src={embedUrl}
        title={video.title || 'Video Player'}
        className="w-full h-full"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        onLoad={handleIframeLoad}
        onError={handleIframeError}
      />
      
      {/* Progress Overlay (shows when hovering) */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
        {/* Progress Bar */}
        <div className="mb-2">
          <div className="flex justify-between text-white text-xs mb-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(durationSeconds)}</span>
          </div>
          <div className="progress-track h-1.5 bg-gray-600">
            <div 
              className="progress-fill h-full bg-rail-500 rounded-full transition-all duration-300"
              style={{ width: `${watchProgress}%` }}
            />
          </div>
        </div>
        
        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePlayPause}
              className="text-white hover:text-rail-400 transition-colors"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button 
              onClick={handleVolumeToggle}
              className="text-white hover:text-rail-400 transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <span className="text-white text-sm">
              {watchProgress}% watched
            </span>
          </div>
          <button 
            onClick={handleFullscreen}
            className="text-white hover:text-rail-400 transition-colors"
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>
      
      {/* Completion Badge */}
      {watchProgress >= 90 && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-bounce">
          ✓ Completed
        </div>
      )}
    </div>
  )
}