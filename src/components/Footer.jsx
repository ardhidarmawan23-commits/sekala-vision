import { DIVISIONS, LOGO_PATH } from '../data/clients'

const CURRENT_YEAR = new Date().getFullYear()
const DIVISION_ITEMS = DIVISIONS.filter((item) => item.id !== 'Semua')

export default function Footer({ onSelectDivision }) {
  const handleDivisionClick = (divisionId) => {
    if (onSelectDivision) {
      onSelectDivision(divisionId)
    }
    const portfolioEl = document.getElementById('portfolio')
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer id="kontak" className="site-footer">
      <div className="footer-showcase">
        {/* Panel Kiri: Editorial White Contact */}
        <div className="footer-contact-panel">
          <div className="footer-contact-top">
            <p className="footer-contact-eyebrow">
              if you are interested in our services or something to ask,
            </p>
            <h2 className="footer-contact-headline">
              <span>Please</span>
              <span>Contact</span>
              <span>Me:</span>
            </h2>
          </div>

          <div className="footer-contact-bottom">
            <div className="footer-special-block">
              <div className="footer-wordmark" aria-label="SEKALA VISUAL">
                <span className="footer-wordmark-main">SEKALA.</span>
                <span className="footer-wordmark-sub">VISUAL</span>
              </div>
              <p className="footer-special-note">
                TERBUKA UNTUK
                <br />
                LAYANAN KHUSUS!
              </p>
            </div>

            <div className="footer-channels">
              <div className="footer-channel-row">
                <span className="footer-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <div className="footer-channel-links">
                  <a
                    href="https://instagram.com/riyanffadd"
                    target="_blank"
                    rel="noreferrer"
                    className="footer-channel-link"
                  >
                    RIYANFFADD
                  </a>
                  <span className="footer-channel-sep" aria-hidden="true">
                    //
                  </span>
                  <a
                    href="https://instagram.com/se.kalavisual"
                    target="_blank"
                    rel="noreferrer"
                    className="footer-channel-link"
                  >
                    SE.KALAVISUAL
                  </a>
                </div>
              </div>

              <div className="footer-channel-row">
                <span className="footer-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path
                      d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 20.5 11.7Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.4 8.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.5-.7c-.2-.1-.4-.1-.6.1-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.6Z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <a
                  href="https://wa.me/62882006655123"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-channel-phone"
                >
                  0882-0066-55123
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Kanan: Atmospheric Emerald-Black SEKALA Brand Signature */}
        <div className="footer-visual-panel">
          <div className="footer-visual-streaks" aria-hidden="true" />
          <img
            src={LOGO_PATH}
            alt=""
            aria-hidden="true"
            className="footer-visual-ghost-logo"
            loading="lazy"
          />
          <a
            href="#beranda"
            className="footer-visual-logo-link"
            aria-label="SEKALA VISION — Kembali ke Beranda"
          >
            <img
              src={LOGO_PATH}
              alt="SEKALA VISION"
              className="footer-visual-logo"
              width="340"
              height="96"
              loading="lazy"
            />
          </a>
        </div>
      </div>

      {/* Bar Utilitas Bawah */}
      <div className="footer-utility-bar">
        <div className="container footer-bottom">
          <p>&copy; {CURRENT_YEAR} SEKALA VISION. Seluruh hak cipta dilindungi.</p>

          <nav className="footer-divisions-nav" aria-label="Pintasan divisi">
            {DIVISION_ITEMS.map((division) => (
              <button
                key={division.id}
                type="button"
                className="footer-link-btn"
                onClick={() => handleDivisionClick(division.id)}
              >
                {division.label}
              </button>
            ))}
          </nav>

          <a href="#beranda" className="back-to-top">
            Kembali ke atas &uarr;
          </a>
        </div>
      </div>
    </footer>
  )
}
