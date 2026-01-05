import React from 'react';

const Logo = ({ className = "w-10 h-10" }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="nailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="50%" stopColor="#d946ef" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id="nailBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fce7f3" />
          <stop offset="40%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#f9a8d4" />
        </linearGradient>
        <linearGradient id="tipGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fdf2f8" />
        </linearGradient>
        <radialGradient id="shineGrad" cx="40%" cy="30%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Background circle with gradient */}
      <circle cx="32" cy="32" r="30" fill="url(#nailGradient)" opacity="0.12" />
      
      {/* Main nail shape (almond/oval) with glow */}
      <g transform="translate(32, 32)" filter="url(#glow)">
        {/* Nail body */}
        <ellipse cx="0" cy="2" rx="14" ry="20" fill="url(#nailBodyGrad)" stroke="#f472b6" strokeWidth="1.8"/>
        
        {/* French tip */}
        <path d="M -11 -14 Q 0 -18 11 -14 L 11 -9 Q 0 -11 -11 -9 Z" fill="url(#tipGradient)" opacity="0.95"/>
        
        {/* Shine effect */}
        <ellipse cx="-3" cy="-5" rx="7" ry="12" fill="url(#shineGrad)" opacity="0.7"/>
        
        {/* Cuticle base */}
        <ellipse cx="0" cy="20" rx="13" ry="4.5" fill="#f9a8d4" opacity="0.6"/>
      </g>
      
      {/* Sparkle decorations around the nail */}
      <g opacity="0.95">
        {/* Top left sparkle */}
        <path d="M 12 10 L 13.5 12.5 L 12 15 L 10.5 12.5 Z" fill="#fef3c7"/>
        <path d="M 10 12.5 L 12.5 14 L 15 12.5 L 12.5 11 Z" fill="#fef3c7"/>
        
        {/* Top right sparkle */}
        <path d="M 52 10 L 53.5 12 L 52 14 L 50.5 12 Z" fill="#fde68a"/>
        <path d="M 50 12 L 52 13.5 L 54 12 L 52 10.5 Z" fill="#fde68a"/>
        
        {/* Bottom left sparkle */}
        <path d="M 10 52 L 11.5 54 L 10 56 L 8.5 54 Z" fill="#fcd34d"/>
        <path d="M 8 54 L 10 55.5 L 12 54 L 10 52.5 Z" fill="#fcd34d"/>
        
        {/* Bottom right sparkle */}
        <path d="M 52 52 L 53.5 54 L 52 56 L 50.5 54 Z" fill="#fef3c7"/>
        <path d="M 50 54 L 52 55.5 L 54 54 L 52 52.5 Z" fill="#fef3c7"/>
      </g>
      
      {/* Small decorative dots */}
      <circle cx="18" cy="50" r="1.8" fill="#fde68a" opacity="0.9"/>
      <circle cx="46" cy="18" r="1.8" fill="#fef3c7" opacity="0.9"/>
      <circle cx="14" cy="18" r="1.3" fill="#fcd34d" opacity="0.8"/>
      <circle cx="50" cy="50" r="1.3" fill="#fde68a" opacity="0.8"/>
    </svg>
  );
};

export default Logo;
