export const mainNav = [
  { label: 'Tentang', to: '/tentang-program' },
  {
    label: 'Edukasi',
    children: [
      { label: 'Neuropati Perifer', to: '/edukasi/neuropati-perifer' },
      { label: 'Gejala dan Tanda Awal', to: '/edukasi/gejala-dan-tanda-awal' },
      { label: 'Pencegahan dan Manajemen', to: '/edukasi/pencegahan-dan-manajemen' },
      { label: 'Artikel', to: '/artikel' },
    ],
  },
  { label: 'Latihan Kaki', to: '/artikel/latihan-otot-dan-pergelangan-kaki' },
  { label: 'Monitoring', to: '/monitoring' },
  { label: 'Puskesmas', to: '/puskesmas' },
  { label: 'Rekomendasi', to: '/rekomendasi' },
  { label: 'Testimoni', to: '/testimoni' },
  { label: 'Kontak', to: '/kontak' },
  {
    label: 'Admin Puskesmas',
    children: [
      { label: 'Masuk', to: '/masuk' },
      { label: 'Daftar admin', to: '/daftar' },
    ],
  },
] as const

export const adminNav = [
  { label: 'Dasbor', to: '/admin' },
  { label: 'Skrining', to: '/admin/skrining' },
  { label: 'Rekomendasi', to: '/admin/rekomendasi' },
  { label: 'Puskesmas', to: '/admin/puskesmas', superOnly: true },
] as const
