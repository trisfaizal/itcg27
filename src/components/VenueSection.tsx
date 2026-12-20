import React from 'react';
import { Calendar, MapPin, Navigation, Users } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { EVENT } from '@/lib/event';

const details = [
  { icon: Calendar, label: 'Date', value: EVENT.dateLabel },
  { icon: MapPin, label: 'Address', value: 'Jl. Raya Soreang KM.17 No.10, Soreang, Kabupaten Bandung, Jawa Barat 40911' },
  { icon: Users, label: 'Capacity', value: 'Grand ballroom for around 300 IT professionals' },
];

export default function VenueSection() {
  return (
    <section id="venue" className="section bg-white pb-10 sm:pb-12">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Venue"
            title={<>{EVENT.venue}.</>}
            lead="A four-star hotel in Soreang, south of Bandung, with a pillar-free grand ballroom and integrated exhibition facilities."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-itcg-navy p-8 text-white">
              <ul className="space-y-6">
                {details.map((d) => (
                  <li key={d.label} className="flex gap-4">
                    <d.icon className="mt-0.5 h-5 w-5 shrink-0 text-itcg-red" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">{d.label}</p>
                      <p className="mt-1 text-sm font-semibold leading-snug sm:text-base">{d.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a href={EVENT.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
              </a>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-3">
            <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-itcg-gray shadow-card">
              <iframe
                title="Map of Sutan Raja Hotel and Convention Centre, Soreang"
                src="https://maps.google.com/maps?q=Sutan+Raja+Hotel+and+Convention+Centre+Soreang+Bandung&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
