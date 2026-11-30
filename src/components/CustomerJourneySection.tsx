import React from 'react';
import {
  Sparkles,
  Eye,
  Gift,
  AlertTriangle,
  ArrowRightLeft,
  CheckCircle,
  Image as ImageIcon,
  Layers,
  Star,
  Tag,
  ShieldCheck,
  ShoppingCart,
  ArrowRight
} from 'lucide-react';

interface JourneyStep {
  number: string;
  badge: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    badge: 'HERO SECTION',
    title: 'Tarik Perhatian Dari Pandangan Pertama',
    description: 'Bahagian pertama yang memperkenalkan tawaran utama dan membuatkan pengunjung mahu terus membaca.',
    icon: <Eye className="w-5 h-5 text-emerald-400" />
  },
  {
    number: '02',
    badge: 'BENEFIT & PRODUCT INTRODUCTION',
    title: 'Tunjukkan Nilai Yang Pelanggan Akan Dapat',
    description: 'Terangkan manfaat utama produk dan kenapa ia relevan dengan keperluan pelanggan.',
    icon: <Gift className="w-5 h-5 text-sky-400" />
  },
  {
    number: '03',
    badge: 'PROBLEM AWARENESS',
    title: 'Buat Pelanggan Sedar Mereka Ada Masalah',
    description: 'Kenal pasti masalah dan situasi yang biasa dihadapi supaya pelanggan rasa, “Ini memang masalah aku.”',
    icon: <AlertTriangle className="w-5 h-5 text-amber-400" />
  },
  {
    number: '04',
    badge: 'COMPARISON SECTION',
    title: 'Jelaskan Kenapa Produk Anda Lebih Baik',
    description: 'Perbandingan yang membantu pelanggan melihat perbezaan antara pilihan biasa dengan penyelesaian yang anda tawarkan.',
    icon: <ArrowRightLeft className="w-5 h-5 text-cyan-400" />
  },
  {
    number: '05',
    badge: 'PRODUCT INTRODUCTION',
    title: 'Perkenalkan Produk Sebagai Penyelesaian',
    description: 'Terangkan produk dengan lebih mendalam — apa yang ditawarkan, siapa yang sesuai menggunakannya dan bagaimana ia membantu pelanggan.',
    icon: <CheckCircle className="w-5 h-5 text-emerald-400" />
  },
  {
    number: '06',
    badge: 'PRODUCT GALLERY & VARIANTS',
    title: 'Beri Pelanggan Gambaran Yang Lebih Jelas',
    description: 'Paparkan visual produk, pilihan warna, saiz dan variasi supaya pelanggan lebih yakin sebelum membuat pilihan.',
    icon: <ImageIcon className="w-5 h-5 text-purple-400" />
  },
  {
    number: '07',
    badge: 'PRODUCT FEATURES',
    title: 'Tunjukkan Apa Yang Membuatkan Produk Anda Berbeza',
    description: 'Serlahkan ciri, material, fungsi dan kelebihan produk yang memberikan nilai kepada pelanggan.',
    icon: <Layers className="w-5 h-5 text-blue-400" />
  },
  {
    number: '08',
    badge: 'TESTIMONIAL & SOCIAL PROOF',
    title: 'Bina Kepercayaan Melalui Pengalaman Pelanggan',
    description: 'Paparkan review, testimoni dan pengalaman pelanggan sebenar sebagai bukti bahawa produk anda telah mendapat kepercayaan orang lain.',
    icon: <Star className="w-5 h-5 text-amber-300" />
  },
  {
    number: '09',
    badge: 'OFFER & PRICING',
    title: 'Bentangkan Tawaran Yang Sukar Untuk Diabaikan',
    description: 'Susun harga, pakej, bonus dan tawaran khas dengan jelas supaya pelanggan mudah memahami nilai yang mereka akan terima.',
    icon: <Tag className="w-5 h-5 text-emerald-400" />
  },
  {
    number: '10',
    badge: 'PURCHASE ASSURANCE',
    title: 'Hilangkan Keraguan Sebelum Membeli',
    description: 'Jelaskan pilihan penghantaran, kaedah pembayaran, jaminan dan perkara penting lain untuk memberikan keyakinan kepada pelanggan.',
    icon: <ShieldCheck className="w-5 h-5 text-teal-400" />
  },
  {
    number: '11',
    badge: 'ORDER FORM & CHECKOUT',
    title: 'Tukar Pelawat Menjadi Pelanggan',
    description: 'Proses tempahan yang ringkas dan mudah supaya pelanggan boleh membuat pilihan, mengisi maklumat dan meneruskan pembelian tanpa proses yang rumit.',
    icon: <ShoppingCart className="w-5 h-5 text-sky-400" />
  }
];

interface CustomerJourneySectionProps {
  onOpenWhatsApp?: (message?: string) => void;
}

export const CustomerJourneySection: React.FC<CustomerJourneySectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section id="proses" className="scroll-mt-24 py-10 bg-transparent relative overflow-hidden w-full">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center px-3 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 font-bold text-[10px] sm:text-[11px] uppercase tracking-wider border border-emerald-500/30 shadow-md">
            <span>BAGAIMANA KAMI HASILKAN</span>
          </div>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight uppercase leading-snug">
            LANDING PAGE <span className="text-emerald-400">TINGGI CONVERSION</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Setiap section disusun berdasarkan customer journey daripada menarik perhatian, membina kepercayaan, menjawab keraguan sehingga pelanggan bersedia untuk membuat pembelian.
          </p>
        </div>

        {/* 11 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {JOURNEY_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 flex flex-col items-center justify-between text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/20 group relative overflow-hidden"
            >
              {/* Top Row: Number & Badge stacked vertically */}
              <div className="flex flex-col items-center text-center w-full">
                <div className="flex flex-col items-center justify-center gap-2 mb-3.5 w-full">
                  <span className="text-2xl sm:text-3xl font-black text-emerald-400/90 font-mono">
                    {step.number}
                  </span>
                  <span className="px-3 py-1 rounded-md bg-slate-800 border border-slate-700/80 text-[10px] sm:text-xs font-bold text-emerald-300 tracking-wider uppercase">
                    {step.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-emerald-300 transition-colors text-center">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-center">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
