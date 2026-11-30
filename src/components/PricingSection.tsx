import React from 'react';

interface PricingSectionProps {
  onOpenWhatsApp?: (customMessage?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section id="pakej" className="w-full relative flex justify-center items-center">
      <img 
        src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-03_14_01-PM-1.png" 
        alt="Pakej Harga" 
        className="w-full h-auto block"
        referrerPolicy="no-referrer"
      />
    </section>
  );
};
