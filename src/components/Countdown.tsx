'use client';
import React, { useEffect, useState } from 'react';
import { EVENT } from '@/lib/event';

const END = new Date('2027-01-18T00:00:00+07:00').getTime();

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export default function Countdown() {
  const target = new Date(EVENT.startsAt).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Render a fixed-size placeholder until mounted to avoid hydration mismatch.
  const started = now !== null && now >= target;
  if (now !== null && now >= END) return null;
  const d = now === null ? null : diff(target);
  const units: [string, number | null][] = [
    ['Days', d?.days ?? null],
    ['Hours', d?.hours ?? null],
    ['Min', d?.minutes ?? null],
    ['Sec', d?.seconds ?? null],
  ];

  if (started) {
    return (
      <p className="inline-flex items-center gap-3 font-heading text-sm font-extrabold uppercase tracking-[0.2em] text-white">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-itcg-red" aria-hidden="true" />
        Happening now
      </p>
    );
  }

  return (
    <div role="timer" aria-label="Countdown to ITCG 2027" className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map(([label, value]) => (
        <div key={label} className="rounded-xl border border-white/20 bg-white/10 px-2 py-3 text-center backdrop-blur-md sm:px-4 sm:py-4">
          <div className="font-heading text-2xl font-black tabular-nums leading-none text-white sm:text-4xl">
            {value === null ? '--' : String(value).padStart(2, '0')}
          </div>
          <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65 sm:text-[11px]">{label}</div>
        </div>
      ))}
    </div>
  );
}
