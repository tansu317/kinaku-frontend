export const circulationPurpose =
  'Mengevaluasi aliran darah ke kaki secara mandiri di rumah, terutama pada penderita diabetes.'

export const circulationInstructions = [
  'Lakukan pemeriksaan di ruangan terang dan bersih.',
  'Siapkan kursi, cermin kecil, dan stopwatch atau timer jika ada.',
  'Lakukan saat kaki dalam keadaan bersih dan rileks.',
]

export const circulationSteps = [
  {
    id: 'warna-kulit',
    title: 'Periksa Warna Kulit Kaki',
    instruction: 'Duduk, angkat kaki sejajar lutut selama 2 menit, lalu turunkan dan amati.',
    normal: 'Merah muda, dalam 10 detik atau kurang',
    abnormal: 'Pucat atau kebiruan, lebih dari 10 detik',
    note: 'Cek aliran darah',
  },
  {
    id: 'jari-kaki',
    title: 'Tekan Jari Kaki',
    instruction: 'Tekan ibu jari kaki selama 5 detik, lalu lepaskan.',
    normal: 'Warna kembali dalam 3 detik atau kurang',
    abnormal: 'Warna kembali lambat, lebih dari 3 detik',
    note: 'Tes pengisian kapiler',
  },
  {
    id: 'suhu',
    title: 'Raba Suhu Kulit',
    instruction: 'Gunakan punggung tangan pada kaki kanan dan kiri.',
    normal: 'Hangat seimbang',
    abnormal: 'Kaki dingin atau suhu tidak sama',
    note: 'Tanda sirkulasi menurun',
  },
  {
    id: 'nadi',
    title: 'Periksa Denyut Nadi Kaki',
    instruction: 'Raba di pergelangan dalam dan punggung kaki.',
    normal: 'Teraba, lemah atau kuat',
    abnormal: 'Tidak teraba, perlu evaluasi medis',
    note: 'Latihan bisa membantu',
  },
  {
    id: 'kuku-rambut',
    title: 'Amati Kuku & Rambut Kaki',
    instruction: 'Periksa ujung jari dan bulu halus di punggung kaki.',
    normal: 'Kuku sehat, ada rambut',
    abnormal: 'Kuku kering atau tebal, bulu menghilang',
    note: 'Tanda sirkulasi dan nutrisi',
  },
  {
    id: 'pembengkakan',
    title: 'Periksa Pembengkakan',
    instruction: 'Tekan punggung kaki atau pergelangan selama 5 detik.',
    normal: 'Tidak cekung',
    abnormal: 'Cekungan lambat hilang (edema)',
    note: 'Tanda edema perifer',
  },
] as const

export type CirculationStep = (typeof circulationSteps)[number]
export type CirculationResult = 'normal' | 'abnormal'

export type CirculationReading = {
  tone: 'baik' | 'menurun' | 'tinggi' | 'belum'
  headline: string
  detail: string
}

export function interpretCirculation(normalCount: number): CirculationReading {
  const abnormalCount = circulationSteps.length - normalCount

  if (normalCount >= 5) {
    return {
      tone: 'baik',
      headline: 'Sirkulasi baik',
      detail: '5–6 hasil normal. Pertahankan gaya hidup sehat dan latihan ringan.',
    }
  }

  if (normalCount <= 2) {
    const overlap = abnormalCount >= 3 && abnormalCount <= 4
      ? ' Empat hasil tidak normal juga masuk keterangan sirkulasi menurun pada formulir. Karena hasil normal 2 atau kurang, formulir meminta segera konsultasi ke dokter.'
      : ''
    return {
      tone: 'tinggi',
      headline: 'Risiko tinggi gangguan sirkulasi',
      detail: `Hasil normal ${normalCount} dari 6. Segera konsultasi ke dokter.${overlap}`,
    }
  }

  if (abnormalCount >= 3 && abnormalCount <= 4) {
    return {
      tone: 'menurun',
      headline: 'Sirkulasi kemungkinan menurun',
      detail: `${abnormalCount} hasil tidak normal. Konsultasikan ke fasilitas kesehatan.`,
    }
  }

  return {
    tone: 'belum',
    headline: '4 hasil normal',
    detail: 'Formulir menetapkan sirkulasi baik untuk 5–6 hasil normal, dan sirkulasi menurun untuk 3–4 hasil tidak normal. Empat hasil normal belum punya pita tersendiri. Dua pemeriksaan tidak normal tetap perlu diperhatikan bersama tenaga kesehatan.',
  }
}
