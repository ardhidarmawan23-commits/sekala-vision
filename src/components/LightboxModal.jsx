import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { formatPhotoNumber, getClientPhotos } from '../data/clients'

const SWIPE_THRESHOLD = 45

export default function LightboxModal({ client, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [dragOffsetX, setDragOffsetX] = useState(0)
  const swipeStartRef = useRef({ x: 0, y: 0, active: false })
  const activeThumbRef = useRef(null)
  const closeButtonRef = useRef(null)

  const photos = useMemo(() => (client ? getClientPhotos(client) : []), [client])
  const totalPhotos = photos.length

  const goToNext = useCallback(() => {
    if (totalPhotos <= 1) return
    setCurrentIndex((prev) => (prev + 1) % totalPhotos)
  }, [totalPhotos])

  const goToPrev = useCallback(() => {
    if (totalPhotos <= 1) return
    setCurrentIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos)
  }, [totalPhotos])

  // Lock body scroll & focus close button on mount
  useEffect(() => {
    if (!client) return undefined

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [client])

  // Keyboard navigation: ArrowLeft, ArrowRight, Escape, Home, End
  useEffect(() => {
    if (!client) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goToNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToPrev()
      } else if (event.key === 'Home') {
        event.preventDefault()
        setCurrentIndex(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        setCurrentIndex(totalPhotos - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [client, goToNext, goToPrev, onClose, totalPhotos])

  // Preload adjacent photos for crisp prev/next transitions
  useEffect(() => {
    if (totalPhotos <= 1) return
    const nextPhoto = photos[(currentIndex + 1) % totalPhotos]
    const prevPhoto = photos[(currentIndex - 1 + totalPhotos) % totalPhotos]

    const imgNext = new Image()
    imgNext.src = nextPhoto.src
    const imgPrev = new Image()
    imgPrev.src = prevPhoto.src
  }, [currentIndex, photos, totalPhotos])

  // Keep active thumbnail centered in the filmstrip
  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    })
  }, [currentIndex])

  if (!client || totalPhotos === 0) return null

  const currentPhoto = photos[currentIndex]

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return
    const touch = event.touches[0]
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY, active: true }
    setDragOffsetX(0)
  }

  const handleTouchMove = (event) => {
    if (!swipeStartRef.current.active || event.touches.length !== 1) return
    const touch = event.touches[0]
    const deltaX = touch.clientX - swipeStartRef.current.x
    const deltaY = touch.clientY - swipeStartRef.current.y

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      setDragOffsetX(Math.max(-90, Math.min(90, deltaX * 0.45)))
    }
  }

  const handleTouchEnd = (event) => {
    if (!swipeStartRef.current.active) return
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - swipeStartRef.current.x
    const deltaY = touch.clientY - swipeStartRef.current.y

    swipeStartRef.current.active = false
    setDragOffsetX(0)

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > SWIPE_THRESHOLD) {
      if (deltaX < 0) {
        goToNext()
      } else {
        goToPrev()
      }
    }
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri foto ${client.name}`}
      onClick={handleBackdropClick}
    >
      <div className="lightbox-shell">
        <div className="lightbox-topbar">
          <div className="lightbox-client-info">
            <span className="lightbox-division">{client.division}</span>
            <h2 className="lightbox-title">{client.name}</h2>
          </div>

          <div className="lightbox-topbar-right">
            <span className="lightbox-counter" aria-live="polite">
              {formatPhotoNumber(currentIndex + 1)} / {formatPhotoNumber(totalPhotos)}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              className="lightbox-close-btn"
              onClick={onClose}
              aria-label="Tutup lightbox"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="lightbox-stage"
          onClick={handleBackdropClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {totalPhotos > 1 && (
            <button
              type="button"
              className="lightbox-nav-btn is-prev"
              onClick={goToPrev}
              aria-label="Foto sebelumnya"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}

          <figure
            className="lightbox-figure"
            style={{
              transform: dragOffsetX ? `translate3d(${dragOffsetX}px, 0, 0)` : undefined,
            }}
          >
            <img
              key={currentPhoto.src}
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="lightbox-image"
              draggable={false}
            />
          </figure>

          {totalPhotos > 1 && (
            <button
              type="button"
              className="lightbox-nav-btn is-next"
              onClick={goToNext}
              aria-label="Foto berikutnya"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        <div className="lightbox-footer">
          <div className="lightbox-mobile-controls">
            <button
              type="button"
              className="lightbox-mobile-btn"
              onClick={goToPrev}
              disabled={totalPhotos <= 1}
              aria-label="Foto sebelumnya"
            >
              &larr; Prev
            </button>
            <span className="lightbox-hint">Geser atau pakai tombol panah</span>
            <button
              type="button"
              className="lightbox-mobile-btn"
              onClick={goToNext}
              disabled={totalPhotos <= 1}
              aria-label="Foto berikutnya"
            >
              Next &rarr;
            </button>
          </div>

          <div className="lightbox-thumbs" role="tablist" aria-label="Pilih foto">
            {photos.map((photo, index) => {
              const isActive = index === currentIndex
              return (
                <button
                  key={photo.src}
                  ref={isActive ? activeThumbRef : null}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Lihat foto ${formatPhotoNumber(photo.number)}`}
                  className={`lightbox-thumb${isActive ? ' is-active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                >
                  <img
                    src={photo.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
