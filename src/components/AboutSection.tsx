import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const facts = [
  { k: '2006', v: 'KOMITKABE berdiri sebagai forum bagi manajer dan engineer IT kawasan industri' },
  { k: '2017', v: 'ITCG pertama digelar, kini memasuki edisi keenam' },
  { k: '20+', v: 'Kawasan Industri. Menjangkau ekosistem industri di Bekasi, Cibitung, Cikarang, Karawang, dan Purwakarta.' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section bg-white">
      <span id="tentang" className="sr-only" />
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading
              eyebrow="About ITCG"
              title={<>Where industrial IT leaders <span className="text-itcg-blue">connect, learn and decide.</span></>}
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-itcg-navy/75 sm:text-lg">
              <p>
                IT Community Gathering (ITCG) merupakan forum strategis teknologi industri yang diselenggarakan oleh KOMITKABE
                (Komunitas IT Kawasan Industri). ITCG mempertemukan para pemimpin dan praktisi teknologi informasi dari berbagai
                perusahaan industri dengan mitra teknologi untuk berbagi wawasan, memperluas kolaborasi, dan mendorong
                transformasi digital di kawasan industri.
              </p>
              <p>
                Mengusung tema <strong className="font-bold text-itcg-navy">Intelligence in Motion</strong>, ITCG 2027 berfokus
                pada penerapan teknologi cerdas untuk menjawab tantangan industri masa kini. Pembahasan mencakup pemanfaatan AI
                di lingkungan produksi, integrasi IT dan OT yang aman, serta penguatan ketahanan operasional dan keamanan siber
                untuk menjaga keberlangsungan bisnis.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-itcg-gray bg-itcg-gray sm:grid-cols-3">
            {facts.map((f, i) => (
              <Reveal as="li" key={f.k} delay={i * 90} className="bg-white p-6">
                <p className="font-heading text-3xl font-black text-itcg-navy">{f.k}</p>
                <p className="mt-2 text-sm leading-snug text-itcg-navy/65">{f.v}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="relative lg:col-span-5">
          <div className="absolute -right-6 top-0 mt-[calc(125%+44px)] h-1/2 w-1/2 -translate-y-full rounded-2xl bg-itcg-red lg:bottom-0 lg:top-auto lg:mt-0 lg:translate-y-0" aria-hidden="true" />
          <div className="absolute -left-4 -top-4 h-1/2 w-1/2 rounded-2xl bg-itcg-blue lg:top-full lg:-mt-[calc(125%+60px)]" aria-hidden="true" />
          <img
            src="/images/event/itcg-about-community-group-portrait.webp"
            alt="Foto bersama peserta IT Community Gathering di ballroom dengan layar KOMITKABE Synergy 2024"
            width={900}
            height={600}
            loading="lazy"
            className="relative top-5 aspect-[4/5] lg:absolute lg:bottom-6 lg:left-0 lg:top-auto w-full rounded-2xl object-cover object-bottom shadow-card"
          />
        </Reveal>
      </div>
    </section>
  );
}
