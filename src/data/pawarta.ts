import catImage from '../assets/cat-uji-kompetensi.jpg'
import sinauImage from '../assets/sinau-bareng-luring.jpg'

export interface PawartaArticle {
  slug: string
  title: string
  date: string
  location: string
  author: string
  image: string
  imageAlt: string
  caption: string
  paragraphs: string[]
}

export const PAWARTA_ARTICLES: PawartaArticle[] = [
  {
    slug: '204-penyuluh-kb-plkb-jateng-ikuti-cat-uji-kompetensi-2026',
    title: '204 Penyuluh KB/PLKB Jateng Ikuti CAT Uji Kompetensi Tahun 2026',
    date: '04/12/2026',
    location: 'Jawa Tengah',
    author: 'Bidang Komunikasi & Publikasi DPD IPeKB Jateng',
    image: catImage,
    imageAlt: 'Peserta Penyuluh KB/PLKB mengikuti Uji Kompetensi berbasis komputer di ruang ujian',
    caption: 'Peserta Uji Kompetensi Penyuluh KB/PLKB se-Jawa Tengah mengikuti ujian berbasis komputer (CAT).',
    paragraphs: [
      'Jawa Tengah, Jumat, 4 Desember 2026 – Sebanyak 204 Penyuluh KB/PLKB se-Jawa Tengah mengikuti Uji Kompetensi yang diselenggarakan sebagai bagian dari upaya pengembangan kompetensi dan profesionalisme Penyuluh KB/PLKB.',
      'Kegiatan ini menjadi momentum penting dalam mengukur kapasitas, pengetahuan, serta kemampuan para Penyuluh KB/PLKB dalam menjalankan tugas dan tanggung jawabnya. Melalui uji kompetensi ini, diharapkan dapat mendorong peningkatan kualitas sumber daya manusia yang semakin profesional dan berintegritas.',
      'Dengan semangat belajar dan terus berkembang, para Penyuluh KB/PLKB diharapkan mampu memberikan kontribusi nyata dalam mendukung pelaksanaan Program Bangga Kencana serta meningkatkan kualitas pelayanan kepada masyarakat.',
      'Semoga seluruh peserta memperoleh hasil terbaik dan semakin siap menghadapi tantangan tugas ke depan.',
    ],
  },
  {
    slug: 'sinau-bareng-luring-matangkan-persiapan-uji-kompetensi-pkb-plkb-2026',
    title: 'Sinau Bareng Luring, Matangkan Persiapan Uji Kompetensi PKB/PLKB 2026',
    date: '03/12/2026',
    location: 'Semarang, Jawa Tengah',
    author: 'Bidang Komunikasi & Publikasi DPD IPeKB Jateng',
    image: sinauImage,
    imageAlt: 'Suasana Sinau Bareng Luring Persiapan Uji Kompetensi PKB/PLKB di Hotel Dafam Semarang',
    caption: 'Peserta Sinau Bareng Luring Persiapan Uji Kompetensi PKB/PLKB Tahun 2026 di Hotel Dafam Semarang.',
    paragraphs: [
      'Halo, Sobat IPeKB Jawa Tengah! 👋',
      'Sebanyak 137 peserta mengikuti kegiatan Sinau Bareng Luring Persiapan Uji Kompetensi PKB/PLKB Tahun 2026 yang diselenggarakan pada Kamis, 3 Desember 2026, bertempat di Hotel Dafam Semarang.',
      'Kegiatan ini dibuka secara langsung oleh Kepala Perwakilan BKKBN Provinsi Jawa Tengah sebagai bentuk dukungan terhadap peningkatan kapasitas, kompetensi, dan profesionalisme para Penyuluh KB.',
      'Lebih dari sekadar persiapan menghadapi ujian, Sinau Bareng menjadi ruang untuk saling berbagi pengetahuan, memperkuat pemahaman, berdiskusi, serta membangun kepercayaan diri.',
      'Karena setiap proses belajar adalah investasi untuk menjadi lebih baik. Mari manfaatkan kesempatan ini dengan sebaik-baiknya!',
      'Semoga seluruh peserta diberikan kelancaran dan mampu meraih hasil terbaik dalam Uji Kompetensi PKB/PLKB Tahun 2026.',
      'Sing tenang, ojo kuwatir',
    ],
  },
]
