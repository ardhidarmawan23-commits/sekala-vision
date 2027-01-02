import { DIVISIONS, getClientCover } from '../data/clients'

export default function GalleryGrid({
  clients,
  activeDivision,
  onChangeDivision,
  onSelectClient,
}) {
  const filteredClients =
    activeDivision === 'Semua'
      ? clients
      : clients.filter((client) => client.division === activeDivision)

  const countByDivision = (divisionId) => {
    if (divisionId === 'Semua') return clients.length
    return clients.filter((client) => client.division === divisionId).length
  }

  return (
    <section id="portfolio" className="gallery-section">
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <p className="section-kicker">Selected Works</p>
            <h2 className="section-title">Galeri Klien</h2>
          </div>

          <div
            className="division-filters"
            role="tablist"
            aria-label="Filter galeri berdasarkan divisi"
          >
            {DIVISIONS.map((division) => {
              const isActive = activeDivision === division.id
              const count = countByDivision(division.id)

              return (
                <button
                  key={division.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill${isActive ? ' is-active' : ''}`}
                  onClick={() => onChangeDivision(division.id)}
                >
                  <span>{division.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {filteredClients.length > 0 ? (
          <div className="gallery-grid" role="list">
            {filteredClients.map((client) => {
              const coverSrc = getClientCover(client)

              return (
                <article key={client.id} className="gallery-card" role="listitem">
                  <button
                    type="button"
                    className="gallery-card-trigger"
                    onClick={() => onSelectClient(client)}
                    aria-label={`Buka galeri ${client.name} (${client.photoCount} foto)`}
                  >
                    <div className="gallery-media">
                      <img
                        src={coverSrc}
                        alt={`${client.name} — ${client.division}`}
                        className="gallery-image"
                        loading="lazy"
                        decoding="async"
                      />

                      <div className="gallery-top-badges">
                        <span className="badge-division">{client.division}</span>
                        <span className="badge-count">{client.photoCount} Foto</span>
                      </div>

                      <div className="gallery-card-overlay">
                        <span className="gallery-open-hint">Lihat Galeri &rarr;</span>
                      </div>
                    </div>

                    <div className="gallery-card-meta">
                      <h3 className="gallery-client-name">{client.name}</h3>
                      {client.subtitle && (
                        <p className="gallery-client-subtitle">{client.subtitle}</p>
                      )}
                    </div>
                  </button>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="gallery-empty">
            <p className="gallery-empty-title">
              Belum ada galeri di divisi {activeDivision}
            </p>
            <p className="gallery-empty-text">
              Tambahkan folder foto di <code>public/assets/photos/</code> dan daftarkan
              datanya pada <code>src/data/clients.js</code> untuk menampilkan karya di
              divisi ini.
            </p>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onChangeDivision('Semua')}
            >
              Tampilkan Semua Karya
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
