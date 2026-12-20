'use client';

import React, { useState } from 'react';

interface Props {
  src?: string | null;
  name: string;
  company?: string | null;
  initials: string;
}

/** Portrait with initials fallback when no photo exists or the photo fails to load. */
export default function SpeakerPortrait({ src, name, company, initials }: Props) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={`Foto ${name}${company ? `, ${company}` : ''}`}
        width={640}
        height={800}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-105"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center" role="img" aria-label={`${name} (foto belum tersedia)`}>
      <div className="absolute -right-6 top-0 h-full w-24 -skew-x-[28deg] bg-white/10" aria-hidden="true" />
      <svg viewBox="0 0 96 96" className="absolute bottom-0 h-3/4 w-3/4 text-white/15" fill="currentColor" aria-hidden="true">
        <circle cx="48" cy="32" r="18" />
        <path d="M8 96c0-22 18-36 40-36s40 14 40 36z" />
      </svg>
      <span className="relative font-heading text-5xl font-black text-white" aria-hidden="true">
        {initials}
      </span>
    </div>
  );
}
