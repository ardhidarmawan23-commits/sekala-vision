import { useCallback, useEffect, useRef, useState } from 'react'
import { HERO_SLIDES } from '../data/clients'

const AUTOPLAY_MS = 5500
const SWIPE_THRESHOLD = 45

export default function HeroSlider({ onSelectDivision, isPaused = false }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const touchStartRef = useRef({ x: 0, y: 0 })

  const totalSlides = HERO_SLIDES.length

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  useEffect(() => {
    if (isPaused || isHovering || totalSlides <= 1) return undefined

    const timer = window.setInterval(goToNext, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [goToNext, isHovering, isPaused, totalSlides])

  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStartRef.current.x
    const deltaY = touch.clientY - touchStartRef.current.y

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > SWIPE_THRESHOLD) {
      if (deltaX < 0) {
        goToNext()
      } else {
        goToPrev()
      }
    }
  }

  const activeSlide = HERO_SLIDES[activeIndex]

  const handleExploreDivision = () => {
    if (onSelectDivision) {
      onSelectDivision(activeSlide.division)
    }
    const portfolioEl = document.getElementById('portfolio')
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="beranda"
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="Sorotan karya SEKALA VISION"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-slides" aria-live="polite">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex
          return (
            <div
              key={slide.id}
              className={`hero-slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={`SEKALA VISION — Divisi ${slide.division}`}
                className="hero-image"
                style={{ objectPosition: slide.objectPosition || '50% 50%' }}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
              />
            </div>
          )
        })}
      </div>

      {/* Gradien atas & bawah menjaga area fokus tengah foto tetap jernih */}
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-arrows">
        <button
          type="button"
          className="hero-arrow-btn"
          onClick={goToPrev}
          aria-label="Slide sebelumnya"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          className="hero-arrow-btn"
          onClick={goToNext}
          aria-label="Slide berikutnya"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Konten ditaruh di zona bawah agar subjek utama di tengah foto selalu aman */}
      <div className="container hero-overlay">
        <div className="hero-content">
          <p className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            SEKALA VISION · {activeSlide.division}
          </p>
          <h1 className="hero-title">{activeSlide.title}</h1>
          <p className="hero-subtitle">{activeSlide.subtitle}</p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={handleExploreDivision}
            >
              Lihat Divisi {activeSlide.division}
            </button>
            <a href="#portfolio" className="btn-ghost">
              Semua Galeri
            </a>
          </div>
        </div>

        <div className="hero-indicators" role="tablist" aria-label="Pilih slide hero">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`hero-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <span className="hero-tab-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="hero-tab-label">{slide.division}</span>
                <span className="hero-tab-track" aria-hidden="true">
                  <span
                    className="hero-tab-progress"
                    style={
                      isActive && !isPaused && !isHovering
                        ? { animationDuration: `${AUTOPLAY_MS}ms` }
                        : undefined
                    }
                  />
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
