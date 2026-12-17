import React from 'react';

/** The HyperlandHQ mark and wordmark. Same drawing as public/favicon.svg. Set the wordmark's colour with `className`. */
export const Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 text-xl font-bold tracking-tight ${className}`}>
    <svg viewBox="0 0 64 64" className="w-8 h-8 shrink-0" aria-hidden="true">
      <rect width="64" height="64" rx="11" fill="#113021" />
      <path
        d="M16.3 18.4 30.3 32.2 16.3 46M35.3 46h12.8"
        fill="none"
        stroke="#F1EDE2"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    hyperlandhq
  </span>
);
