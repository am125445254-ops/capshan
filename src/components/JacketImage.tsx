import { useState } from 'react';

interface JacketImageProps {
  src: string;
  alt: string;
  colorHex?: string;
  brand?: string;
  className?: string;
}

export function JacketImage({
  src,
  alt,
  colorHex = '#2C221E',
  brand = 'ATELIER VÉRA',
  className = 'w-full h-full object-contain',
}: JacketImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-4 bg-light-surface-container text-light-on-surface-variant">
        <svg
          viewBox="0 0 120 140"
          className="w-24 h-28 drop-shadow-sm"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M46 16 C46 10, 52 8, 60 8 C68 8, 74 10, 74 16 L76 24 L98 34 L110 88 L92 94 L84 56 L84 126 L36 126 L36 56 L28 94 L10 88 L22 34 L44 24 Z"
            fill={colorHex}
            stroke="#C8A487"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="60" y1="24" x2="60" y2="126" stroke="#EAE1DB" strokeOpacity="0.45" strokeWidth="2" />
          <line x1="36" y1="48" x2="84" y2="48" stroke="#EAE1DB" strokeOpacity="0.22" strokeWidth="1.5" />
          <line x1="36" y1="72" x2="84" y2="72" stroke="#EAE1DB" strokeOpacity="0.22" strokeWidth="1.5" />
          <line x1="36" y1="96" x2="84" y2="96" stroke="#EAE1DB" strokeOpacity="0.22" strokeWidth="1.5" />
        </svg>
        <span className="font-mono text-xs tracking-wider text-light-secondary">{brand}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
