import React from 'react';
import { SITE_MEDIA } from '../assets/media';
import { ReliableImage } from './ReliableImage';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const logoHeights = {
    sm: 'h-[20px] sm:h-[24px]',
    md: 'h-[28px] sm:h-[36px]',
    lg: 'h-[40px] sm:h-[50px]',
  };

  return (
    <div className={`flex items-center select-none ${className}`}>
      <ReliableImage
        src={SITE_MEDIA.logo.fallback}
        webpSrc={SITE_MEDIA.logo.webp}
        remoteFallbackSrc={SITE_MEDIA.logo.remoteFallback}
        alt="PIXEL PANDA"
        width={SITE_MEDIA.logo.width}
        height={SITE_MEDIA.logo.height}
        priority
        className={`${logoHeights[size]} w-auto object-contain brightness-105 contrast-105 drop-shadow-md transition-transform group-hover:scale-105`}
        fallbackNode={
          <span className="font-black tracking-tight text-white text-lg sm:text-xl">
            PIXEL <span className="text-emerald-400">PANDA</span>
          </span>
        }
      />
    </div>
  );
};


