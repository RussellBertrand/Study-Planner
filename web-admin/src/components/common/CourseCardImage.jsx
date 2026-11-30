import React, { useState } from 'react';

/**
 * Resilient Course Thumbnail Image with Category-based Vector Fallback
 * Prevents broken image icons, layout shift, and network failure artifacts.
 */
export default function CourseCardImage({ src, alt, category, duration, className = '' }) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Category-specific visual accents for fallback placeholder
  const categoryGradients = {
    programming: {
      bg: 'from-blue-600 via-indigo-600 to-indigo-800',
      tag: 'Koding & Rekayasa',
      icon: (
        <svg className="w-10 h-10 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    design: {
      bg: 'from-purple-600 via-fuchsia-600 to-pink-700',
      tag: 'UI/UX & Desain Produk',
      icon: (
        <svg className="w-10 h-10 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
        </svg>
      ),
    },
    data: {
      bg: 'from-emerald-600 via-teal-600 to-cyan-800',
      tag: 'Sains Data & AI',
      icon: (
        <svg className="w-10 h-10 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    business: {
      bg: 'from-amber-600 via-orange-600 to-rose-700',
      tag: 'Manajemen & Bisnis',
      icon: (
        <svg className="w-10 h-10 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    language: {
      bg: 'from-sky-600 via-blue-600 to-indigo-800',
      tag: 'Komunikasi Global',
      icon: (
        <svg className="w-10 h-10 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  };

  const currentTheme = categoryGradients[category] || categoryGradients.programming;

  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-slate-800 select-none ${className}`}>
      {/* Fallback Graphic (Always renders underneath, shown if hasError or while loading) */}
      {(!isLoaded || hasError) && (
        <div className={`absolute inset-0 bg-gradient-to-tr ${currentTheme.bg} flex flex-col justify-between p-4`}>
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/25 text-white/95 backdrop-blur-xs">
              {currentTheme.tag}
            </span>
          </div>
          <div className="flex items-center justify-center my-auto">
            {currentTheme.icon}
          </div>
          <div className="text-[11px] font-bold text-white/90 truncate drop-shadow-xs">
            {alt}
          </div>
        </div>
      )}

      {/* Actual Thumbnail Image (Fades in when loaded, hides on error) */}
      {!hasError && src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`aspect-video object-cover w-full h-full transition-all duration-300 group-hover:scale-105 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Duration badge positioned at bottom right */}
      {duration && (
        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-950/80 backdrop-blur-sm text-white shadow-xs">
          ⏱️ {duration}
        </span>
      )}
    </div>
  );
}
