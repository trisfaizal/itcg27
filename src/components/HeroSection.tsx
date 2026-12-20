import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import Countdown from '@/components/Countdown';
import { EVENT } from '@/lib/event';

const stats = [
  { value: '300+', label: 'IT leaders & practitioners' },
  { value: '6th', label: 'Edition since 2017' },
  { value: '3', label: 'Industrial regions' },
];

export default function HeroSection() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-itcg-navy-dark text-white">
      {/* Event photography */}
      <img
        src="/images/event/itcg-ballroom-wide-audience-lg.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-30 h-full w-full animate-slow-zoom object-cover object-[50%_55%]"
      />
      {/* Navy wash keeps text legible and ties the photo to the brand */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-itcg-navy-dark via-itcg-navy/80 to-itcg-navy/45" aria-hidden="true" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-itcg-navy-dark/90 via-itcg-navy/40 to-transparent" aria-hidden="true" />
      {/* Motion motif: slanted blue and red bands echo the ITCG logo */}
      <div
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 hidden h-[130%] w-[34%] origin-bottom-right -skew-x-[28deg] bg-gradient-to-b from-itcg-blue/0 via-itcg-blue/25 to-itcg-blue/55 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-4 bottom-0 -z-10 hidden h-[130%] w-[6%] origin-bottom-right -skew-x-[28deg] bg-gradient-to-b from-itcg-red/0 to-itcg-red/90 lg:block"
        aria-hidden="true"
      />

      <div className="container-page relative pb-10 pt-32 sm:pb-14 sm:pt-40">
        <p className="eyebrow eyebrow-light animate-fade-up">
          {EVENT.edition} IT Community Gathering &middot; KOMITKABE
        </p>

        <h1 className="mt-6 font-heading text-display-xl font-black uppercase animate-fade-up [animation-delay:120ms]">
          Intelligence
          <span className="block">
            in{' '}
            <span className="relative inline-block text-[#3D8DF0]">
              Motion
              <span className="absolute -bottom-1 left-0 h-[0.09em] w-full bg-itcg-red" aria-hidden="true" />
            </span>
          </span>
        </h1>

        <p className="mt-6 max-w-xl font-heading text-lg font-bold text-white sm:text-2xl animate-fade-up [animation-delay:240ms]">
          {EVENT.tagline}
        </p>

        <div className="mt-8 flex flex-col gap-3 text-sm font-semibold text-white/90 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:text-base animate-fade-up [animation-delay:320ms]">
          <span className="inline-flex items-center gap-2.5">
            <Calendar className="h-5 w-5 text-itcg-red" aria-hidden="true" />
            {EVENT.dateLabel}
          </span>
          <span className="inline-flex items-center gap-2.5">
            <MapPin className="h-5 w-5 text-itcg-red" aria-hidden="true" />
            {EVENT.venue}, {EVENT.city}
          </span>
        </div>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row animate-fade-up [animation-delay:400ms]">
          <a href={EVENT.registrationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary sm:min-w-[220px]">
            Register as Participant
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href={EVENT.sponsorshipPath} className="btn btn-outline-light sm:min-w-[200px]">
            Become a Sponsor
          </Link>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-16 animate-fade-up [animation-delay:500ms]">
          <div className="w-full max-w-md">
            <Countdown />
          </div>
          <dl className="grid grid-cols-3 gap-4 lg:max-w-xl">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-heading text-3xl font-black text-white sm:text-4xl">{s.value}</span>
                  <span className="mt-1 block text-xs leading-snug text-white/65 sm:text-sm">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
