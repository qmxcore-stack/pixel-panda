import React from 'react';
import { PROCESS_STEPS } from '../data';
import { Search, Edit3, Code, CheckCircle2, Rocket, ArrowRight } from 'lucide-react';

const processIcons: Record<string, React.ReactNode> = {
  Search: <Search className="w-4 h-4 text-sky-400" />,
  Edit3: <Edit3 className="w-4 h-4 text-amber-400" />,
  Code: <Code className="w-4 h-4 text-emerald-400" />,
  CheckCircle2: <CheckCircle2 className="w-4 h-4 text-cyan-400" />,
  Rocket: <Rocket className="w-4 h-4 text-yellow-400" />
};

const processEmojis: Record<string, string> = {
  Search: '🧐',
  Edit3: '🎨',
  Code: '💻',
  CheckCircle2: '🧪',
  Rocket: '🚀'
};

export const ProcessSection: React.FC = () => {
  return (
    <section id="proses" className="py-20 bg-[#070b16] relative overflow-hidden border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 text-sky-400 font-medium text-xs uppercase tracking-widest border border-slate-800">
            LANGKAH MUDAH BINA WEBSITE
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium text-white tracking-tight">
            PROSES KAMI
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            5 langkah teratur & telus dari perbincangan awal hingga landing page bersedia tarik sales.
          </p>
        </div>

        {/* Horizontal Timeline Steps matching flyer */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          
          {PROCESS_STEPS.map((step, index) => (
            <div key={step.stepNumber} className="flex flex-col items-center text-center relative group bg-slate-900/40 hover:bg-slate-900/80 p-4 rounded-2xl border border-slate-800/80 hover:border-amber-400/50 transition-all shadow-lg">
              
              {/* Connector Arrow for desktop */}
              {index < PROCESS_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-7 left-[60%] w-[80%] border-t-2 border-dashed border-slate-700 z-0 pointer-events-none"></div>
              )}

              {/* Number Circle Pill */}
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-lg shadow-blue-600/30 mb-3 relative z-10 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                {step.stepNumber}
              </div>

              {/* Emoji & Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 group-hover:border-amber-400/60 flex items-center justify-center mb-4 relative z-10 shadow-xl group-hover:scale-110 transition-all">
                <span className="text-3xl select-none filter drop-shadow">{processEmojis[step.iconName]}</span>
                <div className="absolute -bottom-1 -right-1 p-1 bg-slate-900 rounded-lg border border-slate-800 shadow">
                  {processIcons[step.iconName]}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-1 group-hover:text-amber-400 transition-colors flex items-center justify-center gap-1.5">
                <span>{processEmojis[step.iconName]}</span>
                <span>{step.title}</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[200px] mb-3">
                {step.description}
              </p>

              {/* Sub details */}
              <div className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl p-2.5 text-left opacity-90 group-hover:opacity-100 transition-opacity mt-auto">
                <ul className="space-y-1">
                  {step.details.map((d, di) => (
                    <li key={di} className="text-[10px] text-slate-300 flex items-start gap-1">
                      <span className="text-amber-400 font-medium">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
