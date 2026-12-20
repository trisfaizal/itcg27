import React from 'react';
import { Cpu, Factory, Handshake, Users } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const highlights = [
  {
    icon: Cpu,
    title: 'Technology',
    text: 'Keynotes from Platinum Technology Partners on industrial AI, IoT and cybersecurity, with live demos at the exhibition.',
    tag: 'AI · IoT · Cyber',
  },
  {
    icon: Factory,
    title: 'Industry',
    text: 'An executive panel of IT leaders from industrial estates shares what works on real production floors.',
    tag: 'Executive Panel',
  },
  {
    icon: Handshake,
    title: 'Networking',
    text: 'Structured networking, shared meals and open exhibition hours give attendees time to meet peers and partners.',
    tag: 'Meet & Connect',
  },
  {
    icon: Users,
    title: 'Community',
    text: 'Built on the CONNECT values of collaboration, ownership, networking, noble impact, excellence, continuous learning and trust.',
    tag: 'KOMITKABE',
  },
];

export default function HighlightsSection() {
  return (
    <section id="highlights" className="section section-dark overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-0 h-full w-72 -skew-x-[28deg] bg-itcg-blue/15" aria-hidden="true" />
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Event Highlights"
            title="Four experiences, two days."
            lead="Everything at ITCG 2027 is designed around practical exchange between the people who run industrial technology."
          />
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={i * 90}>
              <article className="card-dark group h-full p-7 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08]">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-itcg-red text-white">
                    <h.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-sm font-black text-white/30">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-heading text-2xl font-black text-white">{h.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{h.text}</p>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-itcg-blue-light/80">{h.tag}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
