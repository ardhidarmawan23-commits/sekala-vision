/**
 * Data utama portofolio SEKALA VISION.
 *
 * Struktur aset di folder `public/`:
 * - Logo         : /assets/icons/logo-sekala-vision.png
 * - Hero Slider  : /assets/photos/hero-*.jpg (landscape 16:9)
 * - Galeri Klien : /assets/photos/<folder>/01.jpg, 02.jpg, dst. (portrait 3:4)
 *
 * Untuk menambah klien baru:
 * 1. Taruh foto berurutan (01.jpg, 02.jpg, ...) di `public/assets/photos/<nama-folder>/`
 * 2. Tambahkan objek baru pada array `CLIENTS` di bawah ini.
 */

const BASE_URL = import.meta.env?.BASE_URL ?? '/'

/**
 * Menyusun URL aset dari folder `public/` agar aman di dev lokal maupun
 * saat di-host pada subpath (misalnya GitHub Pages `/sekala-vision/`).
 */
export function publicAsset(relativePath) {
  const cleanPath = relativePath.replace(/^\/+/, '')
  return `${BASE_URL}${cleanPath}`
}

export const LOGO_PATH = publicAsset('assets/icons/logo-sekala-vision.png')

export const DIVISIONS = [
  { id: 'Semua', label: 'Semua Karya' },
  { id: 'Graduation', label: 'Graduation' },
  { id: 'Visual', label: 'Visual' },
  { id: 'Lab', label: 'Lab' },
  { id: 'Journal', label: 'Journal' },
]

export const HERO_SLIDES = [
  {
    id: 'graduation',
    division: 'Graduation',
    title: 'Merayakan Babak Baru dengan Sentuhan Editorial',
    subtitle:
      'Potret wisuda yang melampaui dokumentasi biasa—ekspresif, intim, dan berkarakter.',
    image: publicAsset('assets/photos/hero-graduation.jpg'),
    objectPosition: '50% 45%',
  },
  {
    id: 'visual',
    division: 'Visual',
    title: 'Estetika Sinematik untuk Momen Sakral',
    subtitle:
      'Komposisi dramatis dengan arahan artistik terukur untuk pasangan dan proyek komersial.',
    image: publicAsset('assets/photos/hero-visual.jpg'),
    objectPosition: '50% 45%',
  },
  {
    id: 'lab',
    division: 'Lab',
    title: 'Ruang Eksplorasi Perspektif & Cahaya',
    subtitle:
      'Eksperimen visual bebas batas untuk karya dokumenter, outdoor, dan konsep kreatif.',
    image: publicAsset('assets/photos/hero-lab.jpg'),
    objectPosition: '50% 48%',
  },
  {
    id: 'journal',
    division: 'Journal',
    title: 'Cerita yang Tumbuh dari Detail dan Emosi',
    subtitle:
      'Rekaman momen jujur penuh kehangatan dalam narasi visual yang abadi.',
    image: publicAsset('assets/photos/hero-journal.jpg'),
    objectPosition: '50% 50%',
  },
]

export const CLIENTS = [
  {
    id: 'oktavia-pramudya',
    folder: 'oktavia-pramudya',
    name: 'Oktavia Pramudya',
    division: 'Graduation',
    subtitle: 'Editorial Graduation Session',
    photoCount: 13,
    coverIndex: 1,
  },
  {
    id: 'gandhung-andonowarih',
    folder: 'gandhung-andonowarih',
    name: 'Gandhung Andonowarih',
    division: 'Graduation',
    subtitle: 'Universitas Duta Bangsa Surakarta',
    photoCount: 16,
    coverIndex: 1,
  },
  {
    id: 'wahyu-ugm',
    folder: 'wahyu-ugm',
    name: 'Wahyu',
    division: 'Graduation',
    subtitle: 'Universitas Gadjah Mada',
    photoCount: 11,
    coverIndex: 1,
  },
  {
    id: 'arni-aprelia',
    folder: 'arni-aprelia',
    name: 'Arni Aprelia',
    division: 'Graduation',
    subtitle: 'Universitas Duta Bangsa Surakarta',
    photoCount: 13,
    coverIndex: 1,
  },
  {
    id: 'ery-gunawan',
    folder: 'ery-gunawan',
    name: 'Ery Gunawan',
    division: 'Graduation',
    subtitle: 'Editorial Heritage Graduation',
    photoCount: 11,
    coverIndex: 1,
  },
  {
    id: 'fonda-gabriele-rahmaya',
    folder: 'fonda-gabriele-rahmaya',
    name: 'Fonda Gabriele Rahmaya',
    division: 'Graduation',
    subtitle: 'Institut Pariwisata Sahid Surakarta',
    photoCount: 10,
    coverIndex: 1,
  },
  {
    id: 'muhammad-raffa-putra-oktama',
    folder: 'muhammad-raffa-putra-oktama',
    name: 'Muhammad Raffa Putra Oktama',
    division: 'Graduation',
    subtitle: 'Sarjana Teknik — Editorial Portrait',
    photoCount: 10,
    coverIndex: 1,
  },
  {
    id: 'reva-unisri',
    folder: 'reva-unisri',
    name: 'Reva',
    division: 'Graduation',
    subtitle: 'Universitas Slamet Riyadi',
    photoCount: 13,
    coverIndex: 1,
  },
  {
    id: 'nurul-rahmawati',
    folder: 'nurul-rahmawati',
    name: 'Nurul Rahmawati',
    division: 'Graduation',
    subtitle: 'Universitas Terbuka',
    photoCount: 5,
    coverIndex: 1,
  },
]

/**
 * Format angka urutan foto menjadi 2 digit: 1 -> "01", 12 -> "12"
 */
export function formatPhotoNumber(index) {
  return String(index).padStart(2, '0')
}

/**
 * Mengembalikan path sampul (cover) klien dari root public/
 */
export function getClientCover(client) {
  const index = client.coverIndex ?? 1
  return publicAsset(`assets/photos/${client.folder}/${formatPhotoNumber(index)}.jpg`)
}

/**
 * Menghasilkan daftar seluruh objek foto berurutan (01.jpg .. NN.jpg) untuk lightbox klien
 */
export function getClientPhotos(client) {
  return Array.from({ length: client.photoCount }, (_, idx) => {
    const number = idx + 1
    return {
      index: idx,
      number,
      src: publicAsset(`assets/photos/${client.folder}/${formatPhotoNumber(number)}.jpg`),
      alt: `${client.name} — Foto ${formatPhotoNumber(number)}`,
    }
  })
}
