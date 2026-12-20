import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const photos = [
  { f: 'stage-group-photo', alt: 'Peserta dan panitia berfoto bersama di panggung ITCG', cls: 'col-span-2 row-span-2', pos: 'object-center' },
  { f: 'speaker-on-stage', alt: 'Pembicara memaparkan materi di panggung', cls: '', pos: 'object-center' },
  { f: 'cisco-meraki-booth', alt: 'Peserta mengunjungi booth pameran Cisco Meraki', cls: '', pos: 'object-center' },
  { f: 'audience-roundtables', alt: 'Peserta duduk di meja bundar selama sesi berlangsung', cls: 'col-span-2', pos: 'object-[50%_40%]' },
  { f: 'outdoor-community-group', alt: 'Foto bersama komunitas pada kegiatan di luar ruangan', cls: 'col-span-2', pos: 'object-center' },
  { f: 'technology-demo', alt: 'Peserta mencoba demonstrasi teknologi', cls: '', pos: 'object-center' },
  { f: 'huawei-booth-crowd', alt: 'Kerumunan peserta di booth mitra Huawei', cls: '', pos: 'object-center' },
  { f: 'outdoor-teamwork', alt: 'Peserta bekerja sama dalam kegiatan tim di luar ruangan', cls: '', pos: 'object-center' },
  { f: 'community-smiles', alt: 'Anggota komunitas tersenyum pada kegiatan di luar ruangan', cls: '', pos: 'object-center' },
  { f: 'stage-celebration', alt: 'Para pemenang merayakan kemenangan di panggung', cls: 'col-span-2', pos: 'object-center' },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="section section-tint">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Moments from past gatherings."
            lead="Dokumentasi resmi IT Community Gathering 2024: pembicara, peserta, area pameran, networking, dan kegiatan komunitas di luar ruangan."
          />
        </Reveal>
        <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={p.f} delay={(i % 4) * 70} className={`group overflow-hidden rounded-2xl ${p.cls}`}>
              <img
                src={`/images/event/itcg-${p.f}-md.webp`}
                alt={p.alt}
                width={800}
                height={533}
                loading="lazy"
                className={`h-full w-full object-cover ${p.pos} transition-transform duration-700 ease-smooth group-hover:scale-105`}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
