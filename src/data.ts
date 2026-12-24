import { PortfolioItem, FeatureItem, ProcessStep, ReviewItem } from './types';
import { SITE_MEDIA } from './assets/media';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'airpro',
    title: 'AirPro Landing Page',
    category: 'Servis Profesional',
    badge: 'PAKAR AIRCOND',
    themeColor: 'from-blue-600 to-sky-700',
    tagline: 'Professional air conditioning service, repair, and installation landing page for KL & Selangor.',
    bulletPoints: [
      'Servis Seluruh KL & Selangor',
      'Juruteknik Bertauliah & Berpengalaman',
      'Harga Telus & Tiada Caj Tersembunyi',
      'Respon Pantas 24 Jam'
    ],
    ctaText: 'TEMPAH SERVIS SEKARANG',
    ctaBg: 'bg-blue-600 hover:bg-blue-500',
    demoImage: SITE_MEDIA.portfolio.airpro.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.airpro.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.airpro.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.airpro.width,
    demoImageHeight: SITE_MEDIA.portfolio.airpro.height,
    liveUrl: 'https://airproaircond.netlify.app',
    mockupData: {
      headerTitle: 'AIRPRO SERVICES',
      subTitle: 'Professional Air Conditioning Service, Repair & Installation',
      promoPrice: 'RM80',
      normalPrice: 'RM120',
      features: [
        'Chemical Wash & Normal Servis',
        'Pemasangan Aircond Baru',
        'Pemeriksaan Gas & Baiki Kerosakan'
      ],
      buttonLabel: 'TEMPAH SERVIS SEKARANG',
      bgHeader: 'bg-gradient-to-b from-blue-950 to-slate-900',
      heroImageStyle: 'contractor'
    }
  },
  {
    id: 'dapur-bonda',
    title: 'Dapur Bonda',
    category: 'F&B & Restoran',
    badge: 'RESEPI WARISAN',
    themeColor: 'from-red-600 to-orange-700',
    tagline: 'Landing page Sambal Premium Dapur Bonda - Warisan Masakan Ibu',
    bulletPoints: [
      'Resepi Asli Turun-Temurun',
      'Tanpa Bahan Pengawet Tiruan',
      'Cukup Rasa Pedas & Mantap',
      'Sedia Untuk Dimakan (RTE)'
    ],
    ctaText: 'BELI SAMBAL SEKARANG',
    ctaBg: 'bg-red-600 hover:bg-red-500',
    demoImage: SITE_MEDIA.portfolio.dapurBonda.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.dapurBonda.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.dapurBonda.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.dapurBonda.width,
    demoImageHeight: SITE_MEDIA.portfolio.dapurBonda.height,
    liveUrl: 'https://dapurbonda.netlify.app',
    mockupData: {
      headerTitle: 'SAMBAL DAPUR BONDA',
      subTitle: 'Warisan Masakan Ibu Dalam Setiap Suapan',
      promoPrice: 'RM15.90',
      normalPrice: 'RM20.00',
      features: [
        'Tahan Lama & Mudah Disimpan',
        'Sesuai Dimakan Bersama Nasi Panas',
        'Bahan-Bahan Segar & Premium'
      ],
      buttonLabel: 'BELI SAMBAL SEKARANG',
      bgHeader: 'bg-gradient-to-b from-red-950 to-slate-900',
      heroImageStyle: 'sambal'
    }
  },
  {
    id: 'pawcare',
    title: 'PawCare Landing Page',
    category: 'Kesihatan Haiwan',
    badge: 'RAWATAN KUCING',
    themeColor: 'from-emerald-600 to-teal-700',
    tagline: 'Landing page for PawCare Cat Ringworm Treatment Spray',
    bulletPoints: [
      'Berkesan Merawat Kurap Kucing',
      'Selamat Dijilat & Semulajadi',
      'Sembuh Seawal 3 Hari',
      'Mudah Disembur & Tanpa Bau Kuat'
    ],
    ctaText: 'DAPATKAN PAWCARE',
    ctaBg: 'bg-emerald-600 hover:bg-emerald-500',
    demoImage: SITE_MEDIA.portfolio.pawcare.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.pawcare.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.pawcare.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.pawcare.width,
    demoImageHeight: SITE_MEDIA.portfolio.pawcare.height,
    liveUrl: 'https://thepawcare.netlify.app',
    mockupData: {
      headerTitle: 'PAWCARE TREATMENT',
      subTitle: 'Spray Rawatan Kurap Kucing Berkesan & Selamat',
      promoPrice: 'RM35',
      normalPrice: 'RM49',
      features: [
        'Formulasi Herba Semulajadi',
        'Sesuai Untuk Anak Kucing & Dewasa',
        'Terbukti Melalui Testimoni Berjaya'
      ],
      buttonLabel: 'DAPATKAN PAWCARE',
      bgHeader: 'bg-gradient-to-b from-teal-950 to-slate-900',
      heroImageStyle: 'skincare'
    }
  },
  {
    id: 'defect-inspect',
    title: 'DefectInspect Malaysia',
    category: 'Servis Profesional',
    badge: 'PEMERIKSAAN KUALITI',
    themeColor: 'from-amber-600 to-yellow-700',
    tagline: 'Landing page for home and building defect inspection services in Malaysia.',
    bulletPoints: [
      'Pemeriksaan Rumah Baru (VP)',
      'Laporan Defect Lengkap & Profesional',
      'Peralatan Inspection Berteknologi Tinggi',
      'Pemeriksa Bertauliah (Qlassic)'
    ],
    ctaText: 'BOOK INSPECTION',
    ctaBg: 'bg-amber-600 hover:bg-amber-500',
    demoImage: SITE_MEDIA.portfolio.defectInspect.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.defectInspect.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.defectInspect.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.defectInspect.width,
    demoImageHeight: SITE_MEDIA.portfolio.defectInspect.height,
    liveUrl: 'https://homedefectinspect.netlify.app',
    mockupData: {
      headerTitle: 'DEFECTINSPECT MALAYSIA',
      subTitle: 'Pemeriksaan Profesional Untuk Rumah & Bangunan Anda',
      promoPrice: 'Bermula RM299',
      normalPrice: 'RM450',
      features: [
        'Laporan Diterima Pemaju',
        'Pemeriksaan Terperinci (Senibina, M&E)',
        'Sesi Penerangan Bersama Pemilik'
      ],
      buttonLabel: 'BOOK INSPECTION',
      bgHeader: 'bg-gradient-to-b from-amber-950 to-slate-900',
      heroImageStyle: 'professional'
    }
  },
  {
    id: 'le-craquelin',
    title: 'Le Craquelin Landing Page',
    category: 'F&B & Restoran',
    badge: 'ARTISANAL PASTRY',
    themeColor: 'from-pink-600 to-rose-700',
    tagline: 'Premium landing page for artisanal choux pastry.',
    bulletPoints: [
      'Choux Pastry Bakar Segar Setiap Hari',
      'Inti Krim Mewah & Pelbagai Perisa',
      'Bahan Import Berkualiti Tinggi',
      'Sempurna Untuk Majlis & Hadiah'
    ],
    ctaText: 'LIHAT MENU PASTRY',
    ctaBg: 'bg-pink-600 hover:bg-pink-500',
    demoImage: SITE_MEDIA.portfolio.leCraquelin.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.leCraquelin.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.leCraquelin.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.leCraquelin.width,
    demoImageHeight: SITE_MEDIA.portfolio.leCraquelin.height,
    liveUrl: 'https://lecraquelin.netlify.app',
    mockupData: {
      headerTitle: 'LE CRAQUELIN BAKEHOUSE',
      subTitle: 'Premium Artisanal Choux Pastry',
      promoPrice: 'RM45/Box',
      normalPrice: 'RM55/Box',
      features: [
        'Kotak Eksklusif Sesuai Untuk Hadiah',
        'Penghantaran Segar (Klang Valley)',
        'Resepi Asli Patisserie Perancis'
      ],
      buttonLabel: 'LIHAT MENU PASTRY',
      bgHeader: 'bg-gradient-to-b from-rose-950 to-slate-900',
      heroImageStyle: 'coffee'
    }
  },
  {
    id: 'siam-noir',
    title: 'Siam Noir Spa Landing Page',
    category: 'Kesihatan & Spa',
    badge: 'RELAX & REWIND',
    themeColor: 'from-purple-600 to-indigo-700',
    tagline: 'A landing page for Siam Noir - Thai Spa & Massage, featuring services, benefits, testimonials, and booking CTAs.',
    bulletPoints: [
      'Terapis Bertauliah Dari Thailand',
      'Suasana Spa Mewah & Tenang',
      'Urutan Tradisional & Aroma Terapi',
      'Review & Testimoni Pelanggan Tinggi'
    ],
    ctaText: 'BOOK SLOT SEKARANG',
    ctaBg: 'bg-purple-600 hover:bg-purple-500',
    demoImage: SITE_MEDIA.portfolio.siamNoir.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.siamNoir.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.siamNoir.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.siamNoir.width,
    demoImageHeight: SITE_MEDIA.portfolio.siamNoir.height,
    liveUrl: 'https://siamnoir.netlify.app',
    mockupData: {
      headerTitle: 'SIAM NOIR SPA',
      subTitle: 'Thai Spa & Massage Eksklusif',
      promoPrice: 'RM99/Jam',
      normalPrice: 'RM150/Jam',
      features: [
        'Bilik Privasi & Bersih',
        'Pelbagai Pilihan Rawatan (Badan, Kaki, Muka)',
        'Minuman Herba Percuma Selepas Rawatan'
      ],
      buttonLabel: 'BOOK SLOT SEKARANG',
      bgHeader: 'bg-gradient-to-b from-purple-950 to-slate-900',
      heroImageStyle: 'clinic'
    }
  },
  {
    id: 'drive-jer',
    title: 'Drive Jer',
    category: 'Sewa Kereta / Otomotif',
    badge: 'CAR RENTAL',
    themeColor: 'from-amber-600 to-orange-700',
    tagline: 'Platform sewaan kereta pantas, mudah dan berpatutan dengan hanya beberapa klik.',
    bulletPoints: [
      'Pelbagai Pilihan Kenderaan',
      'Sistem Tempahan Automatik',
      'Insurans Komprehensif Disediakan',
      'Harga Berpatutan & Telus'
    ],
    ctaText: 'SEWA KERETA SEKARANG',
    ctaBg: 'bg-amber-600 hover:bg-amber-500',
    demoImage: SITE_MEDIA.portfolio.driveJer.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.driveJer.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.driveJer.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.driveJer.width,
    demoImageHeight: SITE_MEDIA.portfolio.driveJer.height,
    liveUrl: 'https://www.drivejer.com',
    mockupData: {
      headerTitle: 'DRIVE JER CAR RENTAL',
      subTitle: 'Sewa Kereta Semudah A B C Di Seluruh Malaysia',
      promoPrice: 'RM80/Hari',
      normalPrice: 'RM120/Hari',
      features: [
        'Booking Pantas Dalam Talian',
        'Pelbagai Model (Compact, Sedan, MPV)',
        'Penghantaran Kereta Terus Ke Pintu'
      ],
      buttonLabel: 'SEWA KERETA SEKARANG',
      bgHeader: 'bg-gradient-to-b from-amber-950 to-slate-900',
      heroImageStyle: 'professional'
    }
  },
  {
    id: 'ebook-homeopathy',
    title: 'Ebook Homeopathy 5.0',
    category: 'Ebook & Info',
    badge: 'PANDUAN LENGKAP',
    themeColor: 'from-blue-600 to-indigo-700',
    tagline: 'Panduan lengkap perubatan Homeopathy untuk rujukan kecemasan & seisi keluarga.',
    bulletPoints: [
      'Panduan Asas Rawatan Keluarga',
      'Senarai Ubat & Simptom',
      'Lebih 100+ Halaman Bergambar',
      'Mudah Dibaca Di Phone / Tablet'
    ],
    ctaText: 'DAPATKAN EBOOK SEKARANG',
    ctaBg: 'bg-blue-600 hover:bg-blue-500',
    demoImage: SITE_MEDIA.portfolio.ebookHomeopathy.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.ebookHomeopathy.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.ebookHomeopathy.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.ebookHomeopathy.width,
    demoImageHeight: SITE_MEDIA.portfolio.ebookHomeopathy.height,
    liveUrl: 'https://homeopathy50.netlify.app',
    mockupData: {
      headerTitle: 'EBOOK HOMEOPATHY 5.0',
      subTitle: 'Rahsia Rawatan Alternatif Keluarga Secara Semulajadi',
      promoPrice: 'RM49',
      normalPrice: 'RM99',
      features: [
        'Format Digital (PDF) Boleh Download',
        'Modul Rawatan Kanak-Kanak & Dewasa',
        'Video Bonus Konsultasi Asas'
      ],
      buttonLabel: 'DAPATKAN EBOOK SEKARANG',
      bgHeader: 'bg-gradient-to-b from-blue-950 to-slate-900',
      heroImageStyle: 'clinic'
    }
  },
  {
    id: 'gadgetfix',
    title: 'GadgetFix',
    category: 'Servis Profesional',
    badge: 'PAKAR BAIKI GAJET',
    themeColor: 'from-cyan-600 to-blue-700',
    tagline: 'Landing page servis membaiki smartphone, tablet dan gajet secara profesional dan pantas.',
    bulletPoints: [
      'Pemeriksaan & Diagnosis Percuma',
      'Tukar Skrin & Bateri Siap Segera (Face-to-Face)',
      'Alat Ganti Berkualiti Tinggi & Berwaranti',
      'Juruteknik Berpengalaman & Dipercayai'
    ],
    ctaText: 'TEMPAH SERVIS GAJET SEKARANG',
    ctaBg: 'bg-cyan-600 hover:bg-cyan-500',
    demoImage: SITE_MEDIA.portfolio.gadgetfix.fallback,
    demoImageWebp: SITE_MEDIA.portfolio.gadgetfix.webp,
    demoImageRemoteFallback: SITE_MEDIA.portfolio.gadgetfix.remoteFallback,
    demoImageWidth: SITE_MEDIA.portfolio.gadgetfix.width,
    demoImageHeight: SITE_MEDIA.portfolio.gadgetfix.height,
    liveUrl: 'https://gadgetfixmobile.netlify.app',
    mockupData: {
      headerTitle: 'GADGETFIX MALAYSIA',
      subTitle: 'Pusat Pakar Servis & Baiki Smartphone Serta Gajet Anda',
      promoPrice: 'Diskaun 20%',
      normalPrice: 'Harga Asal',
      features: [
        'Baiki Face-to-Face Dalam 30 Minit',
        'Waranti Sehingga 6 Bulan Disediakan',
        'Pemeriksaan Masalah Secara Percuma'
      ],
      buttonLabel: 'TEMPAH SERVIS GAJET SEKARANG',
      bgHeader: 'bg-gradient-to-b from-cyan-950 to-slate-900',
      heroImageStyle: 'professional'
    }
  }
];

export const FEATURES_LIST: FeatureItem[] = [
  {
    id: 'design',
    title: 'Rekaan Premium',
    description: 'Reka bentuk visual moden, eksklusif & sesuai dengan identiti jenama bisnes anda.',
    iconName: 'Layout',
    highlight: 'Eksklusif & Professional'
  },
  {
    id: 'copywriting',
    title: 'Copywriting Menjual',
    description: 'Ayat jualan berkesan (psychology copywriting) yang menyentuh emosi pembeli.',
    iconName: 'PenTool',
    highlight: 'Tingkatkan Conversion'
  },
  {
    id: 'payment_form',
    title: 'Payment Gateway FPX & Borang',
    description: 'Integrasi borang tempahan automatik & gateway pembayaran FPX terus ke akaun bank anda.',
    iconName: 'CreditCard',
    highlight: 'Bayaran FPX Automatik'
  },
  {
    id: 'mobile',
    title: 'Mobile Friendly',
    description: 'Responsif 100% pada semua jenis telefon pintar, tablet & desktop.',
    iconName: 'Smartphone',
    highlight: '100% Kemas di HP'
  },
  {
    id: 'speed',
    title: 'Loading Pantas',
    description: 'Dioptimumkan supaya website dibuka kurang dari 2 saat tanpa melembabkan user.',
    iconName: 'Zap',
    highlight: 'Speed Below 2s'
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp Integration',
    description: 'Tombol terus ke WhatsApp dengan pesan automatik yang sudah siap diisi customer.',
    iconName: 'MessageSquare',
    highlight: 'Direct Order Form'
  },
  {
    id: 'seo',
    title: 'SEO Ready',
    description: 'Struktur Google SEO friendly untuk memudahkan website muncul dalam carian Google.',
    iconName: 'Search',
    highlight: 'Google Search Friendly'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'KENAL MASALAH',
    description: 'Kami faham masalah bisnes & sasaran prospek anda terlebih dahulu.',
    details: [
      'Sesi perbincangan awal via WhatsApp/Call',
      'Analisis tawaran produk & pesaing',
      'Mengenal pasti target audience utama'
    ],
    iconName: 'Search'
  },
  {
    stepNumber: 2,
    title: 'REKA & PLAN',
    description: 'Reka landing page fokus conversion dengan struktur penyampaian jelas.',
    details: [
      'Penyediaan susunan elemen (Wireframe)',
      'Penulisan ayat jualan (Copywriting)',
      'Pemilihan tema warna & typography'
    ],
    iconName: 'Edit3'
  },
  {
    stepNumber: 3,
    title: 'BINA & OPTIMIZE',
    description: 'Pembangunan website, optimasi kelajuan & responsif pada peranti mobil.',
    details: [
      'Kod visual premium & fast loading',
      'Integrasi borang & butang WhatsApp',
      'Pemasangan Pixel Facebook / Google Tag'
    ],
    iconName: 'Code'
  },
  {
    stepNumber: 4,
    title: 'SEMAK & UJI',
    description: 'Semak & test fungsi butang, form & paparan sebelum dilancarkan.',
    details: [
      'Ujian butang WhatsApp & borang jualan',
      'Testing di pelbagai jenis telefon (iOS & Android)',
      'Semakan revisi pelanggan'
    ],
    iconName: 'CheckCircle2'
  },
  {
    stepNumber: 5,
    title: 'LANCAR & HASIL',
    description: 'Landing page live & bersedia untuk tarik lebih banyak sales & ROI iklan!',
    details: [
      'Penyerahan fail & sambungan domain',
      'Panduan penyelenggaraan mudah',
      'Landing page bersedia terima trafik iklan!'
    ],
    iconName: 'Rocket'
  }
];

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: '1',
    clientName: 'Encik Khairul Nizam',
    businessName: 'Servis Aircond Selangor',
    rating: 5,
    comment: 'Alhamdulillah selepas Pixel Panda bina landing page baru, ROI iklan Facebook saya naik 3 kali ganda. Customer terus whatsapp dengan borang pre-filled!',
    avatar: SITE_MEDIA.avatars.client1.fallback,
    avatarWebp: SITE_MEDIA.avatars.client1.webp,
    avatarRemoteFallback: SITE_MEDIA.avatars.client1.remoteFallback,
    avatarWidth: SITE_MEDIA.avatars.client1.width,
    avatarHeight: SITE_MEDIA.avatars.client1.height,
    conversionBoost: '+280% Sales'
  },
  {
    id: '2',
    clientName: 'Puan Sarah Azman',
    businessName: 'Produk Kecantikan Organic',
    rating: 5,
    comment: 'Design sangat kemas & cepat siap dalam 5 hari je! Paling suka sebab mobile friendly & senang prospek faham tawaran saya.',
    avatar: SITE_MEDIA.avatars.client2.fallback,
    avatarWebp: SITE_MEDIA.avatars.client2.webp,
    avatarRemoteFallback: SITE_MEDIA.avatars.client2.remoteFallback,
    avatarWidth: SITE_MEDIA.avatars.client2.width,
    avatarHeight: SITE_MEDIA.avatars.client2.height,
    conversionBoost: '+195% Conversion'
  },
  {
    id: '3',
    clientName: 'Tuan Hafiz',
    businessName: 'Kontraktor Renovation',
    rating: 5,
    comment: 'Sangat profesional. Dulu buat website sendiri prospek selalu tak confident. Sekarang dapat sebut harga setiap hari dari landing page baru!',
    avatar: SITE_MEDIA.avatars.client3.fallback,
    avatarWebp: SITE_MEDIA.avatars.client3.webp,
    avatarRemoteFallback: SITE_MEDIA.avatars.client3.remoteFallback,
    avatarWidth: SITE_MEDIA.avatars.client3.width,
    avatarHeight: SITE_MEDIA.avatars.client3.height,
    conversionBoost: 'RM45k New Deals'
  }
];

export const AVAILABLE_ADDONS = [
  { id: 'fb_pixel', label: 'Setup Facebook & TikTok Pixel Integration', price: 150 },
  { id: 'order_form', label: 'Direct Order Form / On-Page Payment Integration', price: 90 }
];
