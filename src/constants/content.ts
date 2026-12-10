import type { Article, EducationPage, Testimonial } from '../types/models.ts'

export const kinakuFullName = 'Keperawatan Integratif Neuropati dalam Asuhan Kaki Diabetik'

export const kinakuDescription =
  'KINAKU (Keperawatan Integratif Neuropati dalam Asuhan Kaki Diabetik) merupakan inovasi pelayanan keperawatan berbasis teknologi digital yang dikembangkan untuk mendukung upaya promotif, preventif, dan mitigasi risiko neuropati perifer diabetik pada pasien Diabetes Melitus (DM) Tipe 2, khususnya di fasilitas pelayanan kesehatan tingkat pertama seperti Puskesmas. Website KINAKU dirancang sebagai media edukasi, pendampingan, dan pemantauan kesehatan kaki secara terintegrasi melalui pendekatan nurse-led self-management, yaitu pemberdayaan pasien dalam melakukan perawatan diri dengan bimbingan dan pendampingan perawat.'

/**
 * Tautan video latihan kaki. Isi dengan tautan YouTube (watch/embed/youtu.be)
 * atau berkas video di folder public, misalnya '/media/latihan-kaki.mp4'.
 */
export const exerciseVideoUrl = ''

export const exerciseSteps = [
  {
    title: 'Pemanasan',
    body: 'Duduk tegak di kursi, kedua telapak kaki menapak lantai. Tarik napas pelan dan gerakkan jari kaki naik turun selama 1 menit.',
  },
  {
    title: 'Rotasi pergelangan kaki',
    body: 'Angkat satu kaki sedikit, putar pergelangan searah jarum jam 10 kali, lalu berlawanan arah 10 kali. Ulangi pada kaki lainnya.',
  },
  {
    title: 'Pompa pergelangan kaki',
    body: 'Tarik ujung kaki ke arah tubuh, tahan 3 detik, lalu dorong menjauh. Lakukan 10–15 kali untuk merangsang aliran darah.',
  },
  {
    title: 'Angkat tumit dan jinjit',
    body: 'Berpegangan pada sandaran kursi, angkat tumit perlahan, tahan sejenak, lalu turunkan. Lakukan 10 kali sesuai kemampuan.',
  },
]

export const goals = [
  {
    title: 'Peningkatan Fungsi Kaki',
    body: 'Meningkatkan fungsi fisik kaki dan mobilitas pengguna.',
  },
  {
    title: 'Perbaikan Sirkulasi Darah',
    body: 'Memperbaiki sirkulasi darah perifer melalui gerakan spesifik dan terarah.',
  },
  {
    title: 'Reduksi Gejala Neuropati',
    body: 'Menurunkan atau mengendalikan gejala neuropati, seperti nyeri, kesemutan, dan mati rasa.',
  },
]

export const testimonials: Testimonial[] = [
  {
    name: 'Siti Aisyah',
    role: 'Guru',
    quote:
      'Dulu, kaki saya sering kesemutan hebat sampai susah tidur. Setelah rutin ikut panduan latihan di Kinaku.id, sekarang jauh lebih baik. Rasa kebas juga berkurang banyak.',
  },
  {
    name: 'Syahruddin',
    role: 'Pedagang',
    quote:
      'Saya awalnya ragu, apakah latihan online bisa membantu. Program di Kinaku.id mudah diikuti. Sirkulasi darah di kaki terasa membaik, dan nyeri seperti tersengat listrik jarang muncul lagi.',
  },
  {
    name: 'Burhanuddin',
    role: 'Pengusaha',
    quote:
      'Sebagai penderita diabetes, saya khawatir dengan neuropati. Edukasinya mudah dicerna, dan latihannya membantu saya meningkatkan keseimbangan yang tadinya sering goyah.',
  },
]

export const educationPages: EducationPage[] = [
  {
    slug: 'neuropati-perifer',
    title: 'Apa itu Neuropati Perifer',
    kicker: 'Edukasi Diabetes & Neuropati',
    summary:
      'Neuropati perifer terjadi karena kerusakan saraf tepi, yaitu saraf di luar otak dan sumsum tulang belakang. Pada diabetes, kondisi ini dikenal sebagai Diabetic Peripheral Neuropathy.',
    sections: [
      {
        heading: 'Mengapa saraf kaki terdampak',
        body: 'Kadar gula darah yang tidak terkontrol dalam jangka panjang dapat merusak lapisan pelindung saraf dan pembuluh darah kecil yang menyuplai saraf. Neuropati biasanya mulai di kaki dan pergelangan kaki.',
      },
      {
        heading: 'Ciri yang sering muncul',
        body: 'Kesemutan atau rasa terbakar, kebas di ujung jari, nyeri seperti tersengat listrik, penurunan refleks dan kekuatan otot, sensasi panas atau dingin yang berlebihan, serta gangguan keseimbangan.',
      },
      {
        heading: 'Faktor risiko',
        body: 'Gula darah yang tidak terkontrol, tekanan darah tinggi, kolesterol tinggi, dan obesitas mempercepat kerusakan saraf bila tidak dikelola bersama tenaga kesehatan.',
      },
    ],
  },
  {
    slug: 'gejala-dan-tanda-awal',
    title: 'Gejala dan Tanda Awal',
    kicker: 'Edukasi Diabetes & Neuropati',
    summary:
      'Neuropati perifer akibat diabetes sering berkembang perlahan. Mengenali tanda awal membantu intervensi sebelum muncul luka atau komplikasi yang lebih berat.',
    sections: [
      {
        heading: 'Tanda yang perlu dikenali',
        body: 'Kesemutan terutama malam hari, rasa terbakar di telapak kaki, nyeri tajam, kulit kering dan retak, serta kelemahan otot kaki dan pergelangan.',
      },
      {
        heading: 'Langkah berikut',
        body: 'Gunakan pemeriksaan gejala dan fungsi kaki di menu Monitoring, lalu bicarakan hasilnya dengan tenaga kesehatan. Hasil di situs ini adalah skrining, bukan diagnosis.',
      },
    ],
  },
  {
    slug: 'pencegahan-dan-manajemen',
    title: 'Pencegahan dan Manajemen',
    kicker: 'Edukasi Diabetes & Neuropati',
    summary:
      'Pencegahan bertumpu pada pengendalian faktor risiko dan perawatan kaki. Jika neuropati sudah terjadi, fokusnya adalah mengurangi gejala, mencegah komplikasi, dan menjaga kualitas hidup.',
    sections: [
      {
        heading: 'Pencegahan',
        body: 'Kendalikan gula darah dan periksa HbA1c sesuai anjuran dokter. Jaga pola makan, aktivitas fisik, tekanan darah, dan kolesterol. Hindari rokok dan alkohol. Periksa kaki setiap hari dan gunakan alas kaki yang nyaman.',
      },
      {
        heading: 'Manajemen',
        body: 'Latihan otot dan pergelangan kaki dalam program Kinaku membantu sirkulasi, fleksibilitas, dan kekuatan otot. Terapi obat, bila diperlukan, hanya sesuai resep dokter.',
      },
    ],
  },
]

export const articles: Article[] = [
  {
    slug: 'latihan-otot-dan-pergelangan-kaki',
    title: 'Latihan Otot & Pergelangan Kaki Terhadap Fungsional, Sirkulasi Perifer Neuropati',
    category: 'Video edukasi',
    excerpt:
      'Program latihan online untuk menjaga fungsi kaki, memperlancar sirkulasi, dan membantu mengendalikan gejala neuropati diabetes.',
    body: 'Latihan dinamis seperti rotasi pergelangan dan kontraksi otot membantu merangsang aliran darah ke ekstremitas bawah. Gerakan dan peregangan ringan yang dilakukan konsisten dapat membantu mengurangi nyeri, kesemutan, dan rasa kebas. Ikuti gerakan sesuai kemampuan dan hentikan bila muncul nyeri yang tidak biasa, lalu konsultasikan dengan tenaga kesehatan.',
    image: '/brand/foot-exercise.jpg',
    published_at: '2025-07-21',
  },
  {
    slug: 'gaya-hidup-sehat-saraf',
    title: 'Gaya Hidup Sehat Menyeluruh untuk Kesehatan Saraf',
    category: 'Informasi',
    excerpt:
      'Pencegahan neuropati perifer juga bergantung pada nutrisi, aktivitas, dan kebiasaan yang mendukung saraf.',
    body: 'Pastikan asupan vitamin dan mineral yang cukup, termasuk vitamin B12 dari sumber makanan atau suplemen bila direkomendasikan dokter. Batasi alkohol, berhenti merokok, kelola stres, dan tetap bergerak. Olahraga membantu mengendalikan gula darah sekaligus memperbaiki sirkulasi.',
    image: '/brand/walk-field.jpg',
    published_at: '2025-07-16',
  },
  {
    slug: 'perawatan-kaki',
    title: 'Jaga Kaki Anda: Perawatan Rutin untuk Mencegah Neuropati',
    category: 'Tips',
    excerpt:
      'Perawatan kaki setiap hari adalah pertahanan pertama terhadap luka yang dapat memburuk pada penderita diabetes.',
    body: 'Periksa seluruh permukaan kaki, termasuk sela jari dan telapak. Cuci dengan air hangat dan sabun lembut, lalu keringkan terutama di antara jari. Oleskan pelembap pada kulit yang kering, tetapi jangan di sela jari. Gunakan sepatu tertutup yang pas, dan potong kuku lurus ke depan. Bila perawatan kuku sulit, minta bantuan tenaga terlatih untuk penderita diabetes.',
    image: '/brand/feet-walk.jpg',
    published_at: '2025-07-16',
  },
  {
    slug: 'kendalikan-gula-darah',
    title: 'Kendalikan Gula Darah, Kunci Pencegahan Neuropati Diabetik',
    category: 'Informasi',
    excerpt:
      'Gula darah tinggi yang berlangsung lama dapat merusak saraf, terutama di kaki dan tangan.',
    body: 'Kunci pencegahan adalah menjaga kadar gula darah dalam kisaran yang disepakati bersama dokter. Patuhi pola makan yang rendah gula sederhana, batasi karbohidrat olahan dan lemak jenuh, serta perbanyak serat dari buah, sayur, dan biji-bijian utuh. Tetap aktif bergerak sesuai kemampuan.',
    image: '/brand/stretch.jpg',
    published_at: '2025-07-16',
  },
]

export const neuropathyQuestions = [
  'Saya sering merasa kesemutan atau geli di kaki, terutama saat malam hari.',
  'Saya merasakan nyeri tajam atau seperti tersengat listrik di kaki.',
  'Saya merasa kebas (mati rasa) di jari kaki atau telapak kaki.',
  'Saya merasa panas berlebihan atau terbakar di kaki padahal suhu normal.',
  'Saya merasa dingin ekstrem di kaki meskipun suhu lingkungan tidak dingin.',
  'Saya sering terjatuh atau kehilangan keseimbangan saat berjalan.',
  'Saya merasa kaki saya lemah atau sulit mengangkat telapak saat berjalan.',
  'Saya kesulitan membedakan suhu panas dan dingin di kaki.',
  'Saya mengalami perubahan bentuk kaki (misal bengkok, penebalan kulit).',
  'Saya tidak merasakan sakit saat kaki terluka atau melepuh.',
]

export const footQuestions = [
  'Saya bisa berdiri tegak tanpa bantuan selama minimal 1 menit.',
  'Saya bisa berjalan minimal 50 meter tanpa rasa nyeri atau kaku.',
  'Saya tidak merasa lelah atau berat saat menaiki tangga 1–2 lantai.',
  'Saya bisa mengangkat tumit (berjinjit) minimal 5 detik.',
  'Saya bisa menggerakkan pergelangan kaki ke atas dan bawah tanpa nyeri.',
  'Saya bisa berdiri dengan satu kaki selama minimal 10 detik.',
  'Saya tidak mengalami kesulitan saat memakai/melepas kaus kaki atau sepatu.',
  'Saya tidak merasa nyeri atau kekakuan saat berjalan di pagi hari.',
  'Saya tidak mudah tersandung atau kehilangan keseimbangan.',
  'Saya tidak memerlukan alat bantu (tongkat/tembok) untuk berjalan di rumah.',
]
