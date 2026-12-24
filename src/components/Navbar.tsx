import React, { useState, useEffect } from 'react';
import { Home, Briefcase, Gem, Crosshair, Tag, Menu, X, ChevronRight, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { SITE_MEDIA } from '../assets/media';
import { ReliableImage } from './ReliableImage';

interface NavbarProps {
  onOpenWhatsApp: (defaultMessage?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWhatsApp }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Utama', href: '#hero', icon: Home },
    { label: 'Portfolio', href: '#portfolio', icon: Briefcase },
    { label: 'Ciri Utama', href: '#features', icon: Gem },
    { label: 'Proses', href: '#proses', icon: Crosshair },
    { label: 'Harga Promosi', href: '#pakej', icon: Tag },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#090e1a]/95 backdrop-blur-md border-b border-slate-800 shadow-xl py-3'
            : 'bg-[#090e1a]/80 backdrop-blur-sm py-4 border-b border-slate-800/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo with 8-bit styling */}
            <a href="#hero" className="flex items-center group shrink-0">
              <Logo size="md" showTagline={true} />
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs xl:text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors py-1 relative group tracking-wide"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-200"></span>
                </a>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden lg:flex items-center shrink-0">
              <button
                onClick={() => onOpenWhatsApp('Saya nak konsultasi percuma bina landing page')}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-black text-xs uppercase tracking-wider shadow-md shadow-emerald-950/40 hover:scale-105 active:scale-95 transition-all cursor-pointer border border-emerald-400/40"
              >
                <ReliableImage
                  src={SITE_MEDIA.whatsappIcon.fallback}
                  webpSrc={SITE_MEDIA.whatsappIcon.webp}
                  remoteFallbackSrc={SITE_MEDIA.whatsappIcon.remoteFallback}
                  alt="WhatsApp Logo"
                  width={SITE_MEDIA.whatsappIcon.width}
                  height={SITE_MEDIA.whatsappIcon.height}
                  loading="eager"
                  pictureClassName="w-4 h-4 shrink-0 block"
                  className="w-4 h-4 object-contain rounded-full shrink-0"
                />
                <span>KONSULTASI PERCUMA</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 active:scale-95 transition-all cursor-pointer"
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden bg-[#090e1a] animate-fadeIn flex flex-col px-6 py-8">
          
          {/* Header row in Mobile Menu */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
               <Logo size="md" showTagline={true} />
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer shadow-lg shadow-black/50"
              aria-label="Close Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Menu Container */}
          <div className="bg-[#121a2f]/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-5 shadow-2xl relative overflow-hidden">
            {/* Subtle inner top glow */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"></div>
            
            <div className="flex flex-col">
              {navLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <React.Fragment key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-4 px-4 rounded-2xl transition-all group ${
                        idx === 0 
                          ? 'bg-gradient-to-r from-cyan-900/40 to-transparent border border-cyan-500/30 shadow-[inset_0_0_20px_rgba(34,211,238,0.05)]' 
                          : 'hover:bg-slate-800/40 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <Icon className={`w-5 h-5 ${idx === 0 ? 'text-cyan-400' : 'text-cyan-500/80'}`} />
                        <span className={`text-[15px] font-medium tracking-wide ${idx === 0 ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                          {link.label}
                        </span>
                      </div>
                      <ChevronRight className={`w-5 h-5 ${idx === 0 ? 'text-slate-400' : 'text-slate-600 group-hover:text-slate-400'}`} />
                    </a>
                    {idx < navLinks.length - 1 && (
                      <div className="mx-4 h-px bg-slate-800/80 my-0.5" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Bottom CTA Button */}
            <div className="mt-6 pt-6 border-t border-slate-800/60">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsApp('Saya nak konsultasi percuma bina landing page');
                }}
                className="w-full flex items-center justify-center gap-3 py-3.5 rounded-full bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white font-bold text-sm tracking-wide shadow-lg shadow-cyan-900/50 active:scale-95 transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>KONSULTASI PERCUMA</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
