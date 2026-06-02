import React from 'react';

interface LogoProps {
  variant?: 'icon' | 'horizontal' | 'vertical';
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  className = '',
  iconClassName = 'h-8 w-8',
  textClassName = '',
}) => {
  const emblem = (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${iconClassName} transition-all duration-300`}
    >
      <defs>
        <linearGradient id="jg-gold-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A7E56" />
          <stop offset="30%" stopColor="#C5A880" />
          <stop offset="70%" stopColor="#E5D5C0" />
          <stop offset="100%" stopColor="#C5A880" />
        </linearGradient>
        <filter id="jg-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* Outer Hexagon outline with nested branch style */}
      <g stroke="url(#jg-gold-gradient)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Central Spine */}
        <line x1="60" y1="12" x2="60" y2="105" />
        
        {/* Layer 1 (Innermost) */}
        <path d="M52 100 V52 L38 38" />
        <path d="M68 100 V52 L82 38" />
        
        {/* Layer 2 (Middle) */}
        <path d="M44 95 V60 L28 44" />
        <path d="M76 95 V60 L92 44" />
        
        {/* Layer 3 (Outer) */}
        <path d="M36 90 V68 L18 50" />
        <path d="M84 90 V68 L102 50" />
        
        {/* Outer Hexagon Border frame (Bottom Point and Walls) */}
        <path d="M28 85 V76 L12 60 M28 85 L60 105 L92 85 V76 L108 60" />
      </g>
    </svg>
  );

  if (variant === 'icon') {
    return emblem;
  }

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {/* Large icon with gold shadow drop */}
        <div className="relative mb-4 hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl scale-75 opacity-70 pointer-events-none" />
          <div className="relative">
            {React.cloneElement(emblem, { iconClassName: 'h-24 w-24 md:h-32 md:w-32' })}
          </div>
        </div>
        
        {/* Brand Name in Roman Serif (Cinzel) */}
        <h2 className="font-cinzel text-3xl md:text-5xl lg:text-6xl text-[#C5A880] tracking-[0.08em] uppercase select-none leading-none">
          JIMENA GIL
        </h2>
        
        {/* Subtitle in Spaced Sans-Serif (Outfit) */}
        <p className="font-sans text-[10px] md:text-xs text-white/50 tracking-[0.45em] uppercase mt-3 select-none flex items-center justify-center gap-2">
          <span className="w-4 h-[1px] bg-white/20 inline-block"></span>
          REAL ESTATE
          <span className="w-4 h-[1px] bg-white/20 inline-block"></span>
        </p>
      </div>
    );
  }

  // Horizontal variant (default, e.g. for Navbar)
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <div className="relative shrink-0">
        {React.cloneElement(emblem, { iconClassName: 'h-9 w-9 md:h-11 md:w-11' })}
      </div>
      
      <div className={`flex flex-col select-none ${textClassName}`}>
        <span className="font-cinzel text-lg md:text-xl text-[#C5A880] tracking-[0.06em] leading-none uppercase font-semibold">
          JIMENA GIL
        </span>
        <span className="font-sans text-[8px] md:text-[9px] text-white/40 tracking-[0.4em] uppercase mt-1.5 leading-none">
          REAL ESTATE
        </span>
      </div>
    </div>
  );
};
