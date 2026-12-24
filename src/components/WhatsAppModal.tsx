import React, { useState } from 'react';
import { X, User, Briefcase } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_MEDIA } from '../assets/media';
import { ReliableImage } from './ReliableImage';

interface WhatsAppModalProps {
  isOpen: boolean;
  defaultMessage?: string;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, defaultMessage = '', onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('Servis / Baik Pulih');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
    });

    const formattedMessage = `Salam Pixel Panda! Saya nak konsultasi percuma bina landing page:
- *Nama:* ${name || 'Usahawan'}
- *No. Telefon:* ${phone || '-'}
- *Jenis Bisnes:* ${businessType}
${notes ? `- *Nota:* ${notes}` : ''}
${defaultMessage ? `\n(Rujukan: ${defaultMessage})` : ''}`;

    const encoded = encodeURIComponent(formattedMessage);
    // WhatsApp direct link to target number (+60172450285)
    window.open(`https://wa.me/60172450285?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-6 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-emerald-500/30">
              <ReliableImage
                src={SITE_MEDIA.whatsappIcon.fallback}
                webpSrc={SITE_MEDIA.whatsappIcon.webp}
                remoteFallbackSrc={SITE_MEDIA.whatsappIcon.remoteFallback}
                alt="WhatsApp Logo"
                width={SITE_MEDIA.whatsappIcon.width}
                height={SITE_MEDIA.whatsappIcon.height}
                loading="eager"
                pictureClassName="w-full h-full block"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white leading-tight">Konsultasi PERCUMA WhatsApp</h3>
              <p className="text-xs text-slate-400">Isi maklumat asas untuk respon lebih pantas</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-normal text-slate-300 block mb-1">
              Nama Anda / Jenama Bisnes:
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="Contoh: Hafiz (CoolFix Aircond)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs sm:text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-normal text-slate-300 block mb-1">
              Jenis Bisnes / Produk:
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs sm:text-sm text-white focus:border-emerald-400 focus:outline-none cursor-pointer"
              >
                <option value="Servis / Baik Pulih">Servis / Baik Pulih (Aircond, Auto, etc.)</option>
                <option value="Produk Fizikal / Makanan">Produk Fizikal / Makanan (F&B, Madu, Supplement)</option>
                <option value="Klinik / Perubatan / Beauty">Klinik / Perubatan / Kecantikan</option>
                <option value="Pembinaan / Renovation">Pembinaan / Renovation / Interior</option>
                <option value="E-Course / Konsultasi / Agen">E-Course / Konsultasi / Agen Hartanah</option>
                <option value="Lain-lain">Lain-lain Bisnes</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-normal text-slate-300 block mb-1">
              Nota / Pertanyaan Tambahan (Optional):
            </label>
            <textarea
              rows={2}
              placeholder="Contoh: Saya ada domain sendiri, nak sambung terus FB Pixel..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-emerald-400 focus:outline-none"
            ></textarea>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-600 hover:from-emerald-500 hover:to-green-400 text-white font-bold text-xs uppercase tracking-wide shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
            >
              <ReliableImage
                src={SITE_MEDIA.whatsappIcon.fallback}
                webpSrc={SITE_MEDIA.whatsappIcon.webp}
                remoteFallbackSrc={SITE_MEDIA.whatsappIcon.remoteFallback}
                alt="WhatsApp Icon"
                width={SITE_MEDIA.whatsappIcon.width}
                height={SITE_MEDIA.whatsappIcon.height}
                loading="eager"
                pictureClassName="w-4 h-4 shrink-0 block"
                className="w-4 h-4 object-contain rounded-full shrink-0"
              />
              <span>Hantar Pesanan</span>
            </button>
          </div>
        </form>

        <p className="text-center text-[10px] text-slate-500 mt-3">
          🔒 Maklumat anda selamat & terus dihubungkan ke aplikasi WhatsApp rasmi.
        </p>
      </div>
    </div>
  );
};
