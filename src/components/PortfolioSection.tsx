import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data';
import { PortfolioItem } from '../types';
import {
  Utensils,
  Briefcase,
  PawPrint,
  HeartPulse,
  Car,
  Book,
  ArrowRight
} from 'lucide-react';
import { ReliableImage } from './ReliableImage';

interface PortfolioSectionProps {
  onSelectPortfolio: (item: PortfolioItem) => void;
  onOpenWhatsApp?: (message?: string) => void;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'F&B & Restoran': return <Utensils className="w-3.5 h-3.5 text-amber-400" />;
    case 'Servis Profesional': return <Briefcase className="w-3.5 h-3.5 text-blue-400" />;
    case 'Kesihatan Haiwan': return <PawPrint className="w-3.5 h-3.5 text-emerald-400" />;
    case 'Kesihatan & Spa': return <HeartPulse className="w-3.5 h-3.5 text-purple-400" />;
    case 'Sewa Kereta / Otomotif': return <Car className="w-3.5 h-3.5 text-orange-400" />;
    case 'Ebook & Info': return <Book className="w-3.5 h-3.5 text-indigo-400" />;
    default: return null;
  }
};

const getCategoryStyle = (category: string) => {
  switch (category) {
    case 'F&B & Restoran': return 'bg-[#3E2723]/60 text-amber-100 border-amber-800/50';
    case 'Servis Profesional': return 'bg-[#0D47A1]/60 text-blue-100 border-blue-800/50';
    case 'Kesihatan Haiwan': return 'bg-[#1B5E20]/60 text-emerald-100 border-emerald-800/50';
    case 'Kesihatan & Spa': return 'bg-[#4A148C]/60 text-purple-100 border-purple-800/50';
    case 'Sewa Kereta / Otomotif': return 'bg-[#E65100]/60 text-orange-100 border-orange-800/50';
    case 'Ebook & Info': return 'bg-[#311B92]/60 text-indigo-100 border-indigo-800/50';
    default: return 'bg-slate-800 text-slate-300 border-slate-700';
  }
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectPortfolio
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Extract unique categories from data
  const categories = ['All', ...Array.from(new Set(PORTFOLIO_ITEMS.map(item => item.category)))];

  const filteredItems = selectedCategory === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div id="portfolio" className="w-full relative py-12 md:py-16 px-0 my-6">
      
      {/* Top Handwriting Decorative Text */}
      <div className="hidden lg:flex absolute top-16 right-4 lg:right-16 flex-col items-center rotate-[-8deg] opacity-80 z-10">
        <span className="font-serif italic text-xl text-slate-400 leading-snug text-center mb-2">
          Pelbagai <br/>Industri, <br/>Satu Matlamat <br/>- Lebih Sales!
        </span>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="-ml-12 mt-1 text-slate-500">
          <path d="M19 5 C15 15, 10 18, 5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5 19 L10 16 M5 19 L8 23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Header Brand & Filter Bar */}
      <div className="flex flex-col items-center justify-center text-center gap-5 relative z-20">
        
        {/* 'OUR WORK' Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700 text-slate-200 text-[10px] font-bold uppercase tracking-[0.2em] shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></span>
          OUR WORK
        </div>

        {/* Titles */}
        <div className="mt-2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter flex flex-col items-center justify-center leading-none gap-2">
            <span className="text-white drop-shadow-md">PORTFOLIO</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-500 pb-2 drop-shadow-sm">
              LANDING PAGE
            </span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-300 font-medium mt-4 tracking-wide px-4">
            Direka Mengikut Bisnes. Dibina Untuk Menjual.
          </p>
        </div>
      </div>

      {/* Portfolio Cards Grid */}
      <div className="mt-10 md:mt-12 max-w-6xl mx-auto px-2 sm:px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          {filteredItems.map((item, index) => {
            return (
              <div
                key={item.id}
                onClick={() => onSelectPortfolio(item)}
                className="group relative rounded-2xl md:rounded-[32px] overflow-hidden bg-[#111827] border border-slate-800/80 hover:border-slate-600 transition-all duration-500 cursor-pointer flex flex-col shadow-xl hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative aspect-square sm:aspect-auto sm:h-64 md:h-80 w-full overflow-hidden bg-slate-950">
                  {/* Image */}
                  {item.demoImage ? (
                    <ReliableImage
                      src={item.demoImage}
                      webpSrc={item.demoImageWebp}
                      remoteFallbackSrc={item.demoImageRemoteFallback}
                      alt={item.title}
                      width={item.demoImageWidth}
                      height={item.demoImageHeight}
                      loading="lazy"
                      pictureClassName="w-full h-full block"
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-in-out"
                      fallbackNode={
                        <div className={`w-full h-full ${item.mockupData.bgHeader} flex flex-col items-center justify-center p-3 sm:p-4 text-center`}>
                          <span className="text-xs sm:text-sm font-black text-white uppercase tracking-wider mb-2">
                            {item.title}
                          </span>
                        </div>
                      }
                    />
                  ) : (
                    <div className={`w-full h-full ${item.mockupData.bgHeader} flex flex-col items-center justify-center p-3 sm:p-4 text-center`}>
                      <span className="text-xs sm:text-sm font-black text-white uppercase tracking-wider mb-2">
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom Card Info */}
                <div className="flex items-center justify-between p-4 md:p-6 mt-auto">
                  <div className="pr-3 sm:pr-4">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 sm:mb-1.5 group-hover:text-cyan-400 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-[10px] md:text-xs font-semibold text-slate-400 uppercase tracking-wider md:tracking-[0.15em] line-clamp-1">
                      {item.badge}
                    </p>
                  </div>
                  
                  {/* Circular Arrow Button */}
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Lawat website ${item.title}`}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-slate-700 md:border-2 flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-950 group-hover:border-white transition-all duration-300 shrink-0"
                  >
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

