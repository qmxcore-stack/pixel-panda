import React from 'react';
import { PortfolioItem } from '../types';
import { X, CheckCircle2, MessageCircle, ExternalLink, ArrowRight, Smartphone, ShieldCheck } from 'lucide-react';
import { ReliableImage } from './ReliableImage';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onOpenWhatsApp: (message?: string) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ item, onClose, onOpenWhatsApp }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800 bg-slate-950/90">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${item.themeColor}`}></div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white">{item.title}</h3>
              <p className="text-xs text-slate-400">{item.category} • {item.badge}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Split view (Phone Frame Interactive Preview + Key Insights) */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* Left Column: Interactive Phone Screen */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[320px] bg-slate-950 rounded-[40px] p-3 border-[5px] border-slate-700 shadow-2xl overflow-hidden relative">
              
              {/* Phone Camera Notch */}
              <div className="w-28 h-5 bg-slate-900 rounded-b-xl mx-auto mb-2 flex items-center justify-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                <div className="w-8 h-1 rounded-full bg-slate-800"></div>
              </div>

              {/* Scrollable Mobile Screen */}
              <div className="w-full h-[460px] bg-[#0b1222] rounded-[28px] overflow-y-auto p-3 text-white scrollbar-thin space-y-3">
                
                {item.demoImage ? (
                  <div className="w-full rounded-2xl overflow-hidden border border-slate-800 shadow-lg">
                    <ReliableImage
                      src={item.demoImage}
                      webpSrc={item.demoImageWebp}
                      remoteFallbackSrc={item.demoImageRemoteFallback}
                      alt={`${item.title} Demo`}
                      width={item.demoImageWidth}
                      height={item.demoImageHeight}
                      loading="eager"
                      pictureClassName="w-full block"
                      className="w-full h-auto object-cover block"
                    />
                  </div>
                ) : (
                  /* Header banner */
                  <div className={`p-4 rounded-2xl ${item.mockupData.bgHeader} border border-slate-700/50 shadow-md`}>
                  <div className="inline-block px-2.5 py-0.5 rounded bg-emerald-400 text-slate-950 text-[10px] font-black uppercase mb-2">
                    {item.badge}
                  </div>
                  <h4 className="text-base font-black text-white leading-tight uppercase mb-1">
                    {item.mockupData.headerTitle}
                  </h4>
                  <p className="text-xs text-slate-300 mb-3">
                    {item.mockupData.subTitle}
                  </p>

                  {item.mockupData.promoPrice && (
                    <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-2.5 mb-3 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase font-bold">Harga Promosi</span>
                        <div className="text-base font-black text-emerald-400 font-mono">
                          {item.mockupData.promoPrice}
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                        LIMITED OFFER
                      </span>
                    </div>
                  )}

                  <ul className="space-y-1.5 mb-3">
                    {item.bulletPoints.map((bp, idx) => (
                      <li key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      onClose();
                      onOpenWhatsApp(`Salam Pixel Panda! Saya berminat nak bina landing page seperti contoh "${item.title}".`);
                    }}
                    className={`w-full py-2.5 px-3 rounded-xl ${item.ctaBg} text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5`}
                  >
                    <span>{item.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                )}

                {/* Second section inside mockup */}
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1.5">
                  <div className="font-bold text-emerald-400 uppercase">⭐ Mengapa Pelanggan Suka Ciri Ini?</div>
                  <p>Struktur copywriting ringkas & padat yang mempercepatkan keputusan pembelian dalam masa 30 saat pertama!</p>
                </div>

                {/* Third section: Trust badges inside mockup */}
                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300">
                  <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800 text-center">
                    ⚡ Fast Loading 1.2s
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800 text-center">
                    🔒 SSL Secured
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: Key Details & Booking CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                REKAAN LANDING PAGE BERKUALITI HIGH-CONVERSION
              </div>

              <h4 className="text-xl font-black text-white">
                {item.title}
              </h4>

              <p className="text-sm text-slate-300 leading-relaxed">
                Landing page ini direka khas untuk segmen <strong>{item.category}</strong>. Menggabungkan unsur visual yang moden, struktur penulisan menjual (Psychology Copywriting), dan susunan butang tindakan (Call to Action) yang mudah ditekan oleh pengguna smartphone di Malaysia.
              </p>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Elemen Utama Rekaan Ini:
                </span>
                <ul className="space-y-2">
                  {item.mockupData.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-xs font-extrabold text-emerald-400 uppercase">🎯 Sesuai Untuk:</span>
                <p className="text-xs text-slate-300">
                  Peniaga yang menjalankan iklan Meta Ads (Facebook & Instagram), TikTok Ads, mahupun Google Ads yang mahukan conversion rate tinggi.
                </p>
              </div>
            </div>

            {/* Modal Bottom Action Button */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>Lihat Website</span>
              </a>

              <button
                onClick={() => {
                  onClose();
                  onOpenWhatsApp(`Salam Pixel Panda! Saya nak bina landing page seperti konsep "${item.title}". Mohon terangkan langkah seterusnya.`);
                }}
                className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>Bina Landing Page Konsep Ini</span>
              </button>

              <button
                onClick={onClose}
                className="py-3.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 font-bold text-xs uppercase cursor-pointer transition-transform"
              >
                Tutup
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
