import React from 'react';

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
      <img
        src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/12/Gemini_Generated_Image_156a2b71c3371985-1.png"
        alt="PIXEL PANDA"
        className={`${logoHeights[size]} w-auto object-contain brightness-105 contrast-105 drop-shadow-md transition-transform group-hover:scale-105`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};


