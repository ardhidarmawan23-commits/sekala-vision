import { useState } from 'react'
import ClientReviews from './components/ClientReviews'
import Footer from './components/Footer'
import GalleryGrid from './components/GalleryGrid'
import Header from './components/Header'
import HeroSlider from './components/HeroSlider'
import LightboxModal from './components/LightboxModal'
import { CLIENTS, HERO_SLIDES } from './data/clients'
import './App.css'

export default function App() {
  const [activeDivision, setActiveDivision] = useState('Semua')
  const [selectedClient, setSelectedClient] = useState(null)

  const handleSelectDivision = (divisionId) => {
    setActiveDivision(divisionId)
  }

  return (
    <div className="app-shell">
      <Header />

      <main>
        <HeroSlider
          onSelectDivision={handleSelectDivision}
          isPaused={Boolean(selectedClient)}
        />

        <GalleryGrid
          clients={CLIENTS}
          activeDivision={activeDivision}
          onChangeDivision={setActiveDivision}
          onSelectClient={setSelectedClient}
        />

        <section id="tentang" className="about-section" aria-labelledby="about-heading">
          <div className="container about-grid">
            <div className="about-intro">
              <p className="section-kicker">Studio Manifesto</p>
              <h2 id="about-heading" className="section-title">
                Empat Divisi, Satu Bahasa Visual.
              </h2>
              <p className="about-lead">
                SEKALA VISION merangkai fotografi dengan pendekatan editorial yang intim
                dan sinematik—menghadirkan karya personal yang tetap relevan melampaui
                waktu.
              </p>
            </div>

            <div className="division-overview-grid">
              {HERO_SLIDES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="division-overview-card"
                  onClick={() => {
                    handleSelectDivision(item.division)
                    document
                      .getElementById('portfolio')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  <span className="division-overview-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="division-overview-name">{item.division}</h3>
                  <p className="division-overview-desc">{item.subtitle}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        <ClientReviews />
      </main>

      <Footer onSelectDivision={handleSelectDivision} />

      {selectedClient && (
        <LightboxModal
          key={selectedClient.id}
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
        />
      )}
    </div>
  )
}
