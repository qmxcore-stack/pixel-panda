import React from 'react';
import { SITE_MEDIA } from '../assets/media';
import { ReliableImage } from './ReliableImage';

interface PricingSectionProps {
  onOpenWhatsApp?: (customMessage?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section id="pakej" className="w-full relative flex justify-center items-center">
      <ReliableImage
        src={SITE_MEDIA.pricing.fallback}
        webpSrc={SITE_MEDIA.pricing.webp}
        remoteFallbackSrc={SITE_MEDIA.pricing.remoteFallback}
        alt="Pakej Harga"
        width={SITE_MEDIA.pricing.width}
        height={SITE_MEDIA.pricing.height}
        loading="lazy"
        pictureClassName="w-full block"
        className="w-full h-auto block"
      />
    </section>
  );
};
