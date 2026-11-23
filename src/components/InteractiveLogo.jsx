import React from 'react';

/** Flat brand mark: the S monogram on a raised warm tile, no motion */
export function InteractiveLogo({ size = 44, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      role="img"
      aria-label="Sobral Digital"
      className={`shrink-0 ${className}`}
    >
      <title>Sobral Digital</title>
      <rect width="512" height="512" rx="112" fill="rgb(var(--color-surface-elevated))" />
      <rect
        x="4"
        y="4"
        width="504"
        height="504"
        rx="108"
        stroke="rgb(var(--color-fg))"
        strokeOpacity="0.1"
        strokeWidth="8"
      />
      <path
        d="M332 190 L256 146 L180 190 L180 234 L332 278 L332 322 L256 366 L180 322"
        stroke="rgb(var(--color-fg))"
        strokeWidth="36"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
