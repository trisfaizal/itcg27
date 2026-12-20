import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { EVENT } from '@/lib/event';

export default function RegistrationCTA() {
  return (
    <section id="register" className="relative isolate overflow-hidden bg-itcg-navy-dark py-24 text-white sm:py-32 scroll-mt-16">
      <img src="/images/event/itcg-stage-group-photo-lg.webp" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-itcg-navy-dark via-itcg-navy/90 to-itcg-blue/60" aria-hidden="true" />
      <div className="absolute -left-10 top-0 -z-10 h-full w-16 -skew-x-[28deg] bg-itcg-red" aria-hidden="true" />
      <div className="container-page text-center">
        <p className="eyebrow eyebrow-light justify-center">{EVENT.dateLabel} &middot; {EVENT.city}</p>
        <h2 className="mx-auto mt-6 max-w-4xl font-heading text-display-lg font-black uppercase">
          Be in the room where industrial IT moves forward.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
          Bergabunglah bersama 200+ pimpinan dan praktisi IT di {EVENT.shortName}. Daftar sebagai peserta, atau hadirkan teknologi Anda di pameran sebagai mitra.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={EVENT.registrationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto sm:min-w-[240px]">
            Register as Participant <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href={EVENT.sponsorshipPath} className="btn btn-outline-light w-full sm:w-auto sm:min-w-[220px]">
            Become a Sponsor
          </Link>
        </div>
      </div>
    </section>
  );
}
