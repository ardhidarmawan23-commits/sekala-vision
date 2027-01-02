/**
 * Data ulasan klien (Client Reviews) untuk SEKALA VISION.
 *
 * CATATAN PENTING (PLACEHOLDER):
 * Seluruh data di bawah ini adalah contoh testimoni placeholder agar tata letak
 * dapat langsung ditinjau. Silakan ganti `clientName`, `quote`, `projectLabel`,
 * `role`, dan `rating` dengan testimoni asli dari klien SEKALA VISION.
 *
 * Struktur setiap item review:
 * - id           : string unik (slug)
 * - clientName   : nama klien
 * - division     : 'Graduation' | 'Visual' | 'Lab' | 'Journal'
 * - quote        : testimoni singkat klien
 * - projectLabel : (opsional) nama sesi, acara, atau proyek
 * - role         : (opsional) peran atau keterangan singkat klien
 * - rating       : (opsional) angka rating 1–5
 */

export const REVIEW_DIVISIONS = [
  { id: 'All', label: 'All' },
  { id: 'Graduation', label: 'Graduation' },
  { id: 'Visual', label: 'Visual' },
  { id: 'Lab', label: 'Lab' },
  { id: 'Journal', label: 'Journal' },
]

export const CLIENT_REVIEWS = [
  {
    id: 'review-graduation-01',
    clientName: 'Nadia Kusuma',
    division: 'Graduation',
    projectLabel: 'Editorial Graduation Session · Surakarta',
    role: 'Wisudawan S1',
    rating: 5,
    quote:
      'Arahan posenya santai tapi terukur, jadi hasilnya terasa sangat personal dan jauh dari foto wisuda yang kaku. Tone warnanya juga konsisten seperti halaman majalah.',
  },
  {
    id: 'review-visual-01',
    clientName: 'Raka & Alya',
    division: 'Visual',
    projectLabel: 'Intimate Couple Editorial · Yogyakarta',
    role: 'Pasangan',
    rating: 5,
    quote:
      'Pencahayaan dan komposisinya benar-benar dramatis tanpa terasa berlebihan. Tim SEKALA VISION peka menangkap gestur kecil yang membuat fotonya hidup.',
  },
  {
    id: 'review-lab-01',
    clientName: 'Bagas Prakoso',
    division: 'Lab',
    projectLabel: 'Outdoor Exploration Visual Series',
    role: 'Creative Collaborator',
    rating: 5,
    quote:
      'Seru diajak eksplorasi angle dan cahaya di lokasi yang menantang. Konsep awal kami diterjemahkan jadi rangkaian frame eksperimental yang kuat secara karakter.',
  },
  {
    id: 'review-journal-01',
    clientName: 'Siti & Hendra',
    division: 'Journal',
    projectLabel: 'Akad & Family Documentary',
    role: 'Keluarga Pengantin',
    rating: 5,
    quote:
      'Mereka bergerak nyaris tak terasa selama acara berlangsung, tapi setiap momen haru bersama keluarga terekam utuh. Melihat albumnya seperti mengulang hari itu lagi.',
  },
  {
    id: 'review-graduation-02',
    clientName: 'Dimas Pratama',
    division: 'Graduation',
    projectLabel: 'Campus Portrait Session · UGM',
    role: 'Wisudawan Sarjana',
    rating: 5,
    quote:
      'Dari diskusi konsep sampai pengiriman hasil akhir semuanya rapi dan tepat waktu. Foto candid bareng orang tua jadi favorit paling berkesan di seluruh galeri.',
  },
  {
    id: 'review-visual-02',
    clientName: 'Clara Wijaya',
    division: 'Visual',
    projectLabel: 'Brand Lookbook Campaign',
    role: 'Founder Brand Lokal',
    rating: 5,
    quote:
      'Eksekusi visualnya tajam dan punya mood sinematik yang langsung mengangkat identitas koleksi kami. Proses di set terasa profesional dan sangat kolaboratif.',
  },
]
