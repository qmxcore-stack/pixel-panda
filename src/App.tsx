import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { PortfolioModal } from './components/PortfolioModal';
import { WhatsAppModal } from './components/WhatsAppModal';
import { PortfolioItem } from './types';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { SITE_MEDIA } from './assets/media';
import { ReliableImage } from './components/ReliableImage';

export default function App() {
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [whatsAppDefaultMsg, setWhatsAppDefaultMsg] = useState('');

  const handleOpenWhatsApp = (message: string = '') => {
    setWhatsAppDefaultMsg(message);
    setIsWhatsAppOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090e1a] text-slate-100 font-sans selection:bg-emerald-400 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar onOpenWhatsApp={handleOpenWhatsApp} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section matching poster top half */}
        <Hero
          onOpenWhatsApp={handleOpenWhatsApp}
          onOpenPortfolioModal={(item) => setSelectedPortfolio(item)}
        />
      </main>

      {/* Footer matching poster bottom trust badges */}
      <Footer onOpenWhatsApp={handleOpenWhatsApp} />

      {/* Interactive Modals */}
      <PortfolioModal
        item={selectedPortfolio}
        onClose={() => setSelectedPortfolio(null)}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        defaultMessage={whatsAppDefaultMsg}
        onClose={() => setIsWhatsAppOpen(false)}
      />

      {/* Sticky Floating WhatsApp Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <button
          onClick={() => handleOpenWhatsApp('Salam Pixel Panda! Saya nak tanyakan pakej landing page.')}
          className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-black shadow-2xl shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-emerald-300"
          aria-label="WhatsApp Us"
        >
          <div className="relative w-7 h-7 shrink-0">
            <ReliableImage
              src={SITE_MEDIA.whatsappIcon.fallback}
              webpSrc={SITE_MEDIA.whatsappIcon.webp}
              remoteFallbackSrc={SITE_MEDIA.whatsappIcon.remoteFallback}
              alt="WhatsApp Logo"
              width={SITE_MEDIA.whatsappIcon.width}
              height={SITE_MEDIA.whatsappIcon.height}
              loading="eager"
              pictureClassName="w-full h-full block"
              className="w-full h-full object-cover rounded-full"
            />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-ping"></span>
          </div>
          <span className="hidden sm:inline text-xs uppercase tracking-wider font-extrabold text-white">
            Konsultasi Percuma
          </span>
        </button>
      </div>
    </div>
  );
}
