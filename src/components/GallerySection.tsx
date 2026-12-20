import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const photos = [
  { f: 'stage-group-photo', alt: 'Participants and organisers posing together on stage at ITCG', cls: 'col-span-2 row-span-2', pos: 'object-center' },
  { f: 'speaker-on-stage', alt: 'A speaker presenting tips on stage', cls: '', pos: 'object-center' },
  { f: 'cisco-meraki-booth', alt: 'Attendees visiting the Cisco Meraki exhibition booth', cls: '', pos: 'object-center' },
  { f: 'audience-roundtables', alt: 'Participants seated at round tables during a session', cls: 'col-span-2', pos: 'object-[50%_40%]' },
  { f: 'outdoor-community-group', alt: 'Community group photo at the outdoor gathering', cls: 'col-span-2', pos: 'object-center' },
  { f: 'technology-demo', alt: 'Attendees trying a technology demonstration', cls: '', pos: 'object-center' },
  { f: 'huawei-booth-crowd', alt: 'Crowd at the Huawei partner booth', cls: '', pos: 'object-center' },
  { f: 'outdoor-teamwork', alt: 'Participants working together in an outdoor team activity', cls: '', pos: 'object-center' },
  { f: 'community-smiles', alt: 'Smiling community members at the outdoor gathering', cls: '', pos: 'object-center' },
  { f: 'stage-celebration', alt: 'Winners celebrating on stage', cls: 'col-span-2', pos: 'object-center' },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="section section-tint">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Moments from past gatherings."
            lead="Official photography from IT Community Gathering 2024: speakers, audiences, exhibition floors, networking and outdoor community activities."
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
