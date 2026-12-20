import React from 'react';
import Link from 'next/link';
import { ArrowRight, MonitorPlay, LayoutGrid, MessagesSquare } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const items = [
  { icon: LayoutGrid, title: 'Tech Exhibition', text: 'Booth mitra Platinum, Gold, dan Silver tertata di sekeliling lantai ballroom.' },
  { icon: MonitorPlay, title: 'Live demonstrations', text: 'Lihat solusi AI industri, IoT, dan keamanan siber berjalan langsung, bukan sekadar dipaparkan.' },
  { icon: MessagesSquare, title: 'Open conversations', text: 'Jam pameran khusus memungkinkan peserta berbincang langsung dengan engineer mitra.' },
];

export default function ExhibitionSection() {
  return (
    <section id="exhibition" className="section bg-white">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <img
            src="/images/event/itcg-exhibition-networking-md.webp"
            alt="Peserta berbincang dengan engineer mitra di booth pameran"
            width={900}
            height={600}
            loading="lazy"
            className="aspect-[5/4] w-full rounded-2xl object-cover shadow-card"
          />
          <div className="absolute -bottom-6 left-6 right-6 rounded-xl bg-itcg-navy p-5 text-white shadow-card-hover sm:left-auto sm:right-8 sm:max-w-xs">
            <p className="font-heading text-3xl font-black">24</p>
            <p className="mt-1 text-sm text-white/75">booth positions: 6 Platinum, 12 Gold and 6 Silver</p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionHeading
              eyebrow="Exhibition & Experience"
              title="Technology you can touch."
              lead="Pameran adalah tempat keynote berubah menjadi percakapan. Mitra memperagakan solusi yang berjalan, dan peserta dapat membandingkan pilihan secara langsung."
            />
          </Reveal>
          <ul className="mt-10 space-y-6">
            {items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 90} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-itcg-blue/10 text-itcg-blue">
                  <it.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-extrabold text-itcg-navy">{it.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-itcg-navy/70">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Link href="/booths" className="btn btn-blue mt-10">
            Explore booth floor plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
