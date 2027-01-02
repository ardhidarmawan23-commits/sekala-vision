import { useEffect, useState } from 'react'
import { LOGO_PATH } from '../data/clients'

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Portofolio', href: '#portfolio' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const handleNavClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          href="#beranda"
          className="brand-link"
          aria-label="SEKALA VISION — Kembali ke Beranda"
          onClick={handleNavClick}
        >
          <img
            src={LOGO_PATH}
            alt="SEKALA VISION"
            className="brand-logo"
            width="148"
            height="42"
          />
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className="menu-line" />
          <span className="menu-line" />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav${isMenuOpen ? ' is-open' : ''}`}
        aria-label="Navigasi mobile"
        aria-hidden={!isMenuOpen}
      >
        <div className="container mobile-nav-inner">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
