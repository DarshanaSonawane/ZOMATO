import React, { useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Home.css'

const BASE_URL = 'http://localhost:5000'

// ─── SINGLE REEL SLIDE ────────────────────────────────────
function ReelSlide({ reel, isActive, isMuted, onMuteToggle }) {
  const videoRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (isActive) {
      video.play().catch(() => {})
    } else {
      video.pause()
      video.currentTime = 0
    }
  }, [isActive])

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted
  }, [isMuted])

  return (
    <div className="reel-slide">
      <video
        ref={videoRef}
        className="reel-video"
        src={`${BASE_URL}/uploads/videos/${reel.videoUrl}`}
        loop
        muted={isMuted}
        playsInline
      />

      <button className="reel-mute-btn" onClick={onMuteToggle}>
        {isMuted ? '🔇' : '🔊'}
      </button>

      <div className="reel-actions">
        <button className="reel-action-btn">
          <div className="reel-action-icon">❤️</div>
          <span>{reel.likes || '0'}</span>
        </button>
        <button className="reel-action-btn">
          <div className="reel-action-icon">⭐</div>
          <span>{reel.rating || '4.5'}</span>
        </button>
        <button className="reel-action-btn">
          <div className="reel-action-icon">🔗</div>
          <span>Share</span>
        </button>
      </div>

      <div className="reel-content">
        <div className="reel-restaurant-name">
          {reel.restaurant?.restaurantName || 'Restaurant'}
        </div>
        <p className="reel-description">{reel.description}</p>
        <button className="reel-btn" onClick={() => navigate('/food/getall')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          Visit Store
        </button>
      </div>
    </div>
  )
}

// ─── HOME PAGE ────────────────────────────────────────────
export default function Home() {
  const [reels, setReels] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const feedRef = useRef(null)

  // Fetch videos from backend
  useEffect(() => {
    axios.get(`${BASE_URL}/food/getall`, { withCredentials: true })
      .then(res => {
        const foods = res.data.foods || res.data || []
        setReels(Array.isArray(foods) ? foods : [])
      })
      .catch(err => {
        setError("Failed to load videos. Please try again.")
        console.error(err)
      })
      .finally(() => setLoading(false))
  }, [])

  // IntersectionObserver runs only after reels load
  useEffect(() => {
    if (!reels.length) return

    const slides = feedRef.current?.querySelectorAll('.reel-slide')
    if (!slides?.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Array.from(slides).indexOf(entry.target))
          }
        })
      },
      { threshold: 0.6 }
    )

    slides.forEach((slide) => observer.observe(slide))
    return () => observer.disconnect()
  }, [reels])

  // Loading screen
  if (loading) {
    return (
      <div style={{
        background: '#000', height: '100dvh', display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontFamily: 'sans-serif', gap: '16px'
      }}>
        <div style={{ fontSize: '40px' }}>🍽</div>
        <div style={{ fontSize: '16px', opacity: 0.7 }}>Loading reels...</div>
      </div>
    )
  }

  // Error screen
  if (error) {
    return (
      <div style={{
        background: '#000', height: '100dvh', display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontFamily: 'sans-serif', gap: '16px'
      }}>
        <div style={{ fontSize: '40px' }}>⚠️</div>
        <div style={{ fontSize: '16px', color: '#ff3008' }}>{error}</div>
      </div>
    )
  }

  // Empty screen
  if (!reels.length) {
    return (
      <div style={{
        background: '#000', height: '100dvh', display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontFamily: 'sans-serif', gap: '16px'
      }}>
        <div style={{ fontSize: '40px' }}>🎬</div>
        <div style={{ fontSize: '16px', opacity: 0.7 }}>No videos yet. Partners need to add food items!</div>
      </div>
    )
  }

  return (
    <>
      {/* Top Nav */}
      <nav className="reel-nav">
        <a href="/" className="reel-nav-logo">
          🍽 <span>Zomato</span>
        </a>
        <div className="reel-nav-search">🔍</div>
      </nav>

      {/* Progress dots */}
      <div className="reel-progress">
        {reels.map((_, i) => (
          <div key={i} className={`reel-dot ${i === activeIndex ? 'active' : ''}`} />
        ))}
      </div>

      {/* Reel Feed */}
      <div className="reel-feed" ref={feedRef}>
        {reels.map((reel, i) => (
          <ReelSlide
            key={reel._id}
            reel={reel}
            isActive={i === activeIndex}
            isMuted={isMuted}
            onMuteToggle={() => setIsMuted(prev => !prev)}
          />
        ))}
      </div>
    </>
  )
}