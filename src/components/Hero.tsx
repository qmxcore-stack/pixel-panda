import React from 'react';
import { FeaturesSection } from './FeaturesSection';
import { CustomerJourneySection } from './CustomerJourneySection';
import { PricingSection } from './PricingSection';
import { PortfolioSection } from './PortfolioSection';
import {
  ArrowRight,
  Sparkles,
  Check,
  X
} from 'lucide-react';
import { PortfolioItem } from '../types';
import { SITE_MEDIA } from '../assets/media';
import { ReliableImage } from './ReliableImage';

interface HeroProps {
  onOpenWhatsApp: (message?: string) => void;
  onOpenPortfolioModal: (item: PortfolioItem) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWhatsApp, onOpenPortfolioModal }) => {
  return (
    <section id="hero" className="relative pt-16 sm:pt-20 overflow-hidden bg-[#090e1a]">
      {/* Full Page Hero Image */}
      <div className="w-full relative flex justify-center items-center">
        <ReliableImage
          src={SITE_MEDIA.heroMobile.fallback}
          webpSrc={SITE_MEDIA.heroMobile.webp}
          remoteFallbackSrc={SITE_MEDIA.heroMobile.remoteFallback}
          responsiveSources={[
            {
              media: '(min-width: 768px)',
              webpSrc: SITE_MEDIA.heroDesktop.webp,
              fallbackSrc: SITE_MEDIA.heroDesktop.fallback,
              width: SITE_MEDIA.heroDesktop.width,
              height: SITE_MEDIA.heroDesktop.height,
            },
          ]}
          alt="Pixel Panda Hero"
          width={SITE_MEDIA.heroMobile.width}
          height={SITE_MEDIA.heroMobile.height}
          priority
          pictureClassName="w-full block"
          className="w-full h-auto block"
        />
      </div>

      {/* Premium Minimalist WhatsApp CTA Button */}
      <div className="w-full flex justify-center py-6 sm:py-8 px-4">
        <button
          onClick={() => onOpenWhatsApp('Salam Pixel Panda! Saya nak konsultasi percuma untuk bina landing page bisnes saya.')}
          className="w-full max-w-[30rem] flex items-center justify-between gap-3 sm:gap-4 pl-2 pr-2 py-2 sm:pl-3 sm:pr-3 sm:py-3 rounded-full bg-gradient-to-br from-[#4ce66a] to-[#1eb73f] hover:from-[#51ee70] hover:to-[#22cc47] text-white shadow-[0_8px_24px_-6px_rgba(37,211,102,0.6)] hover:shadow-[0_12px_28px_-4px_rgba(37,211,102,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-[#86f09b]/30 cursor-pointer group relative overflow-hidden"
        >
          {/* Left Section: Glassmorphism Circle + Divider + Typography */}
          <div className="flex items-center gap-2.5 sm:gap-4 text-left min-w-0">
            {/* White WhatsApp Icon inside Glassmorphism Circle */}
            <div className="w-12 h-12 sm:w-[56px] sm:h-[56px] rounded-full bg-gradient-to-br from-white/30 to-white/5 border border-white/40 flex items-center justify-center shrink-0 shadow-[inset_0_2px_10px_rgba(255,255,255,0.7),0_4px_10px_rgba(0,0,0,0.1)] group-hover:scale-105 transition-transform duration-300 overflow-hidden p-2 sm:p-2.5 relative">
              <ReliableImage
                src={SITE_MEDIA.whatsappIcon.fallback}
                webpSrc={SITE_MEDIA.whatsappIcon.webp}
                remoteFallbackSrc={SITE_MEDIA.whatsappIcon.remoteFallback}
                alt="WhatsApp Logo"
                width={SITE_MEDIA.whatsappIcon.width}
                height={SITE_MEDIA.whatsappIcon.height}
                loading="eager"
                pictureClassName="w-full h-full block"
                className="w-full h-full object-contain drop-shadow-md"
              />
            </div>

            {/* Vertical Divider Line */}
            <div className="w-px h-8 sm:h-10 bg-white/40 rounded-full shrink-0"></div>

            {/* Typography Hierarchy */}
            <div className="flex flex-col text-left min-w-0">
              <span className="text-[16px] sm:text-[18px] md:text-[20px] font-black uppercase tracking-tight leading-tight text-white drop-shadow-sm whitespace-nowrap">
                KONSULTASI PERCUMA
              </span>
              <span className="text-[10px] sm:text-[12px] font-medium text-white/95 leading-tight tracking-wide whitespace-nowrap">
                Klik Untuk Chat Terus Di WhatsApp
              </span>
            </div>
          </div>

          {/* Right Section: White Circular Arrow Button */}
          <div className="w-10 h-10 sm:w-[48px] sm:h-[48px] rounded-full bg-white text-[#1eb73f] flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300 ml-1 sm:ml-2">
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </div>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Full Horizontal Line */}
        <div className="w-full border-t border-slate-800 my-6"></div>

        {/* Features Section ("PAKEJ LENGKAP SIAP PAKAI - APA YANG ANDA DAPAT?") */}
        <div className="w-full">
          <FeaturesSection />
        </div>

        {/* Full Horizontal Line */}
        <div className="w-full border-t border-slate-800 my-6"></div>

        {/* Netflix Style Portfolio Section */}
        <PortfolioSection
          onSelectPortfolio={onOpenPortfolioModal}
          onOpenWhatsApp={onOpenWhatsApp}
        />

        {/* Full Horizontal Line */}
        <div className="w-full border-t border-slate-800 my-6"></div>
      </div>

      {/* Pricing Offer & Countdown Timer Section ("Landing page professional bermula hanya") */}
      <div className="w-full relative bg-transparent m-0 p-0">
        <PricingSection onOpenWhatsApp={onOpenWhatsApp} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Full Horizontal Line Divider */}
          <div className="w-full my-10 relative flex items-center justify-center">
            <div className="w-full border-t border-slate-800"></div>
            <div className="absolute w-32 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"></div>
          </div>

          {/* Customer Journey Section */}
          <div className="w-full">
            <CustomerJourneySection onOpenWhatsApp={onOpenWhatsApp} />
          </div>

          {/* Full Horizontal Line Divider */}
          <div className="w-full my-8 relative flex items-center justify-center">
            <div className="w-full border-t border-slate-800"></div>
            <div className="absolute w-32 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"></div>
          </div>

          {/* High-Conversion Advertising Section (Clean UI/UX Comparison) */}
          <div className="w-full pt-6 pb-8 px-2 flex flex-col items-center gap-8">
            
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest shadow-sm">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                <span>APA BEZANYA?</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                TIADA LANDING PAGE VS ADA LANDING PAGE
              </h3>
            </div>

            {/* Side-by-Side Comparison Grid */}
            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
              
              {/* Card 1: TIADA LANDING PAGE ❌ */}
              <div className="rounded-2xl bg-slate-900/80 backdrop-blur-md border border-red-500/30 p-5 sm:p-6 flex flex-col justify-between items-center shadow-xl relative overflow-hidden">
                <div className="w-full flex flex-col items-center">
                  {/* Top Header */}
                  <div className="flex flex-col items-center justify-center pb-4 border-b border-red-500/20 mb-5 w-full">
                    <h4 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                      TIADA LANDING PAGE <span className="text-red-400">❌</span>
                    </h4>
                  </div>

                  {/* Bullet Points */}
                  <ul className="space-y-3 text-xs sm:text-sm text-slate-300 w-full flex flex-col">
                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Info Berselerak</strong>
                        <span className="text-slate-300">Pelanggan perlu mencari maklumat di WhatsApp, Facebook atau media sosial.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Perlu Explain Berulang Kali</strong>
                        <span className="text-slate-300">Soalan yang sama perlu dijawab secara manual setiap kali pelanggan bertanya.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Pelanggan Mudah Hilang Fokus</strong>
                        <span className="text-slate-300">Banyak gangguan dan pilihan lain ketika mereka mencari maklumat.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Susah Bina Kepercayaan</strong>
                        <span className="text-slate-300">Pelanggan mungkin hanya nampak gambar, harga atau posting biasa.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Order Secara Manual</strong>
                        <span className="text-slate-300">Pelanggan perlu bertanya, pilih produk dan beri maklumat satu per satu.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Nampak Seperti Bisnes Biasa</strong>
                        <span className="text-slate-300">Bergantung sepenuhnya kepada media sosial untuk memperkenalkan produk.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Susah Ukur Prestasi Tawaran</strong>
                        <span className="text-slate-300">Sukar mengetahui bagaimana pelanggan berinteraksi dengan maklumat jualan.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/80">
                      <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-slate-100 font-bold block mb-0.5">Bergantung Pada Posting</strong>
                        <span className="text-slate-300">Bila posting tenggelam, pelanggan susah nak cari semula tawaran anda.</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Card 2: ADA LANDING PAGE ✅ */}
              <div className="rounded-2xl bg-gradient-to-b from-slate-900/90 via-slate-900/90 to-emerald-950/30 border border-emerald-500/40 p-5 sm:p-6 flex flex-col justify-between items-center shadow-2xl shadow-emerald-950/40 relative overflow-hidden">
                <div className="w-full flex flex-col items-center">
                  {/* Highlight Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-[10px] uppercase tracking-wider mb-3 shadow-md shadow-emerald-500/20">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>HIGH CONVERT</span>
                  </div>

                  {/* Top Header */}
                  <div className="flex flex-col items-center justify-center pb-4 border-b border-emerald-500/20 mb-5 w-full">
                    <h4 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                      ADA LANDING PAGE <span className="text-emerald-400">✅</span>
                    </h4>
                  </div>

                  {/* Bullet Points */}
                  <ul className="space-y-3 text-xs sm:text-sm text-slate-200 w-full flex flex-col">
                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Semua Info Di Satu Tempat</strong>
                        <span className="text-slate-200">Produk, manfaat, harga, testimoni & cara pembelian disusun dengan jelas.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Pelanggan Faham Dengan Sendiri</strong>
                        <span className="text-slate-200">Maklumat penting telah diterangkan sebelum pelanggan menghubungi anda.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Fokus Kepada Satu Tawaran</strong>
                        <span className="text-slate-200">Landing page direka untuk membawa pelanggan melalui satu perjalanan yang jelas.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Social Proof & Trust</strong>
                        <span className="text-slate-200">Testimoni, kelebihan, jaminan dan maklumat penting dipaparkan dengan tersusun.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Proses Tempahan Lebih Mudah</strong>
                        <span className="text-slate-200">Borang tempahan, WhatsApp & pembayaran boleh disusun dalam satu aliran.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Nampak Lebih Profesional</strong>
                        <span className="text-slate-200">Bisnes mempunyai halaman jualan khas yang mewakili jenama anda.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Lebih Mudah Dioptimumkan</strong>
                        <span className="text-slate-200">Struktur landing page boleh diperbaiki berdasarkan data dan tingkah laku pelanggan.</span>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <strong className="text-emerald-300 font-bold block mb-0.5">Sales Asset 24/7</strong>
                        <span className="text-slate-200">Landing page sentiasa tersedia untuk menerangkan tawaran kepada pelanggan.</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

            </div>

          </div>

        </div>
    </section>
  );
};
