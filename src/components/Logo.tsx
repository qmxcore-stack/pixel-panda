import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const logoHeights = {
    sm: 'h-[40px] sm:h-[48px]',
    md: 'h-[56px] sm:h-[72px]',
    lg: 'h-[80px] sm:h-[100px]',
  };

  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-22-2026-12_36_55-AM.png"
        alt="PIXEL PANDA"
        className={`${logoHeights[size]} w-auto object-contain brightness-105 contrast-105 drop-shadow-md transition-transform group-hover:scale-105`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};


