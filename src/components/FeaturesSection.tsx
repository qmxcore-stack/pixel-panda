import React from 'react';
import { FEATURES_LIST } from '../data';
import { Layout, PenTool, Smartphone, Zap, MessageSquare, Search, CreditCard } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6 text-sky-400" />,
  PenTool: <PenTool className="w-6 h-6 text-emerald-400" />,
  CreditCard: <CreditCard className="w-6 h-6 text-blue-400" />,
  Smartphone: <Smartphone className="w-6 h-6 text-emerald-400" />,
  Zap: <Zap className="w-6 h-6 text-cyan-400" />,
  MessageSquare: <MessageSquare className="w-6 h-6 text-emerald-400" />,
  Search: <Search className="w-6 h-6 text-blue-400" />
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-8 bg-transparent relative overflow-hidden w-full">
      {/* Background ambient lighting for section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-emerald-900/10 via-blue-600/10 to-cyan-900/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-8 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 font-bold text-[11px] sm:text-xs uppercase tracking-widest border border-emerald-500/30 shadow-md">
            LANDING PAGE
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight uppercase">
            BUILT TO CONVERT. DESIGNED TO IMPRESS.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Kami sediakan segala yang diperlukan untuk menjadikan landing page anda lebih profesional, meyakinkan dan berkesan.
          </p>
        </div>

        {/* 3-Column Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {FEATURES_LIST.map((feat) => (
            <div
              key={feat.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-950/30 group relative overflow-hidden"
            >
              {/* Center Icon */}
              <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner mb-3">
                {iconMap[feat.iconName] || <Layout className="w-6 h-6 text-sky-400" />}
              </div>

              {/* Highlight Badge Button */}
              <span className="inline-block px-3 py-0.5 rounded-full bg-slate-800/90 text-[11px] sm:text-xs font-semibold text-emerald-300 border border-emerald-500/30 mb-3 shadow-sm">
                {feat.highlight}
              </span>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-emerald-300 transition-colors">
                {feat.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

