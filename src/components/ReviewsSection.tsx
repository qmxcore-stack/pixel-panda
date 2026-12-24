import React from 'react';
import { REVIEWS_LIST } from '../data';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { ReliableImage } from './ReliableImage';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-8 bg-transparent relative overflow-hidden w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 font-medium text-xs uppercase tracking-widest border border-emerald-500/30">
            TESTIMONI PELANGGAN KAMI
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium text-white tracking-tight">
            5.0 Rating google dari pemilik bisnes
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Dengar sendiri kisah kejayaan usahawan yang telah meningkatkan hasil jualan iklan dengan Pixel Panda.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_LIST.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between text-left hover:border-emerald-500/40 transition-colors shadow-lg relative group"
            >
              <Quote className="w-8 h-8 text-emerald-400/20 absolute top-4 right-4 pointer-events-none" />

              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ReliableImage
                    src={rev.avatar}
                    webpSrc={rev.avatarWebp}
                    remoteFallbackSrc={rev.avatarRemoteFallback}
                    alt={rev.clientName}
                    width={rev.avatarWidth ?? 150}
                    height={rev.avatarHeight ?? 150}
                    loading="lazy"
                    pictureClassName="w-10 h-10 shrink-0 block"
                    className="w-10 h-10 rounded-full object-cover border border-emerald-500/40"
                    fallbackNode={
                      <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-xs font-bold text-emerald-300 shrink-0">
                        {rev.clientName.charAt(0)}
                      </div>
                    }
                  />
                  <div>
                    <h4 className="text-sm font-medium text-white leading-tight">
                      {rev.clientName}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {rev.businessName}
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-md bg-emerald-950 text-emerald-400 text-[10px] font-medium border border-emerald-800">
                  {rev.conversionBoost}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
