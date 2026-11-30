import React from 'react';
import { Logo } from './Logo';

interface FooterProps {
  onOpenWhatsApp?: (message?: string) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="bg-[#050811] text-white border-t border-slate-800">
      {/* Main Footer Links & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center text-center space-y-4">
          
          {/* Logo Brand info */}
          <div className="flex flex-col items-center text-center space-y-3">
            <Logo size="lg" showTagline={true} className="justify-center" />

            <p className="text-xs text-slate-400 max-w-md leading-relaxed pt-1 text-center">
              Pakar penyediaan landing page tinggi conversion di Malaysia. Direka khusus untuk membantu usahawan menukarkan pelawat iklan kepada pelanggan pembayar secara konsisten.
            </p>
          </div>

          {/* Copyright */}
          <p className="text-[11px] text-slate-500 text-center pt-2">
            Hak Cipta Terpelihara © {new Date().getFullYear()} Pixel Panda Solutions.
          </p>

        </div>
      </div>

    </footer>
  );
};
