import React from 'react';

/**
 * Reusable BelajarAje Logo Component
 * Concept: Open Book + Rising Rocket Arrow + Stylized 'B' Growth Motif
 * 
 * @param {string} size - 'sm' (h-7/8), 'md' (h-9/10), 'lg' (h-12)
 * @param {string} variant - 'full' (mark + wordmark), 'mark' (icon only)
 * @param {boolean} inverted - If true, wordmark uses white/light text for dark headers/footers
 * @param {string} className - Additional CSS classes
 */
export default function Logo({ size = 'md', variant = 'full', inverted = false, className = '' }) {
  const iconSizes = {
    sm: { box: 30, rx: 9, font: 'text-base', textH: 20 },
    md: { box: 38, rx: 11, font: 'text-lg', textH: 24 },
    lg: { box: 46, rx: 13, font: 'text-2xl', textH: 28 },
  };

  const current = iconSizes[size] || iconSizes.md;

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* SVG Logomark */}
      <svg
        width={current.box}
        height={current.box}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="logoBgGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="60%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="logoAccentGrad" x1="18" y1="8" x2="30" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Squircle Background with Gradient */}
        <rect width="48" height="48" rx={current.rx * 1.25} fill="url(#logoBgGrad)" />
        <rect x="1" y="1" width="46" height="46" rx={current.rx * 1.25 - 1} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

        {/* Open Book Base */}
        <path
          d="M12 32.5C15.5 30 19 30 24 32.5C29 30 32.5 30 36 32.5V17.5C32.5 15 29 15 24 17.5C19 15 15.5 15 12 17.5V32.5Z"
          fill="white"
          fillOpacity="0.96"
        />
        <path d="M24 17.5V32.5" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" />

        {/* Rising Growth Rocket */}
        <path d="M24 9L29 17L24 15L19 17L24 9Z" fill="url(#logoAccentGrad)" />

        {/* Star Sparkle */}
        <path d="M34 8L34.8 10.2L37 11L34.8 11.8L34 14L33.2 11.8L31 11L33.2 10.2L34 8Z" fill="#FDE047" />
      </svg>

      {/* Wordmark (rendered only if variant === 'full') */}
      {variant === 'full' && (
        <span
          className={`font-extrabold tracking-tight font-display whitespace-nowrap leading-none ${current.font} ${
            inverted
              ? 'text-white'
              : 'text-slate-900 dark:text-white'
          }`}
        >
          Belajar
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
            Aje
          </span>
        </span>
      )}
    </div>
  );
}
