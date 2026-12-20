import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const facts = [
  { k: '2006', v: 'KOMITKABE berdiri sebagai forum bagi manajer dan engineer IT kawasan industri' },
  { k: '2017', v: 'ITCG pertama digelar, kini memasuki edisi keenam' },
  { k: '3 regions', v: 'Kawasan industri Karawang, Bekasi, dan Purwakarta' },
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
                IT Community Gathering (ITCG) adalah acara unggulan KOMITKABE, Komunitas IT Kawasan Industri. ITCG mempertemukan
                pimpinan dan praktisi IT dari perusahaan manufaktur dengan para mitra teknologi yang melayani kebutuhan mereka.
              </p>
              <p>
                Edisi 2027 mengusung tema <strong className="font-bold text-itcg-navy">Intelligence in Motion</strong> dan membahas
                tiga pertanyaan praktis bagi industri cerdas: bagaimana menerapkan AI di lantai produksi, bagaimana
                menghubungkan IT dan OT dengan aman, dan bagaimana menjaga produksi tetap berjalan saat ancaman siber meningkat.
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
          <div className="absolute -bottom-4 -right-4 h-1/2 w-1/2 rounded-2xl bg-itcg-red" aria-hidden="true" />
          <div className="absolute -left-4 -top-4 h-1/2 w-1/2 rounded-2xl bg-itcg-blue" aria-hidden="true" />
          <img
            src="/images/event/itcg-about-community-group-portrait.webp"
            alt="Foto bersama peserta IT Community Gathering di ballroom dengan layar KOMITKABE Synergy 2024"
            width={900}
            height={600}
            loading="lazy"
            className="relative top-5 aspect-[4/5] w-full rounded-2xl object-cover object-bottom shadow-card"
          />
        </Reveal>
      </div>
    </section>
  );
}
