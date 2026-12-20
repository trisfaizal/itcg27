import React from 'react';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { formatCategoryLabel } from '@/lib/schedule';
import type { ScheduleSessionItem } from '@/lib/data';

const SPEAKER_CATEGORIES = ['KEYNOTE_SPEECH', 'PLATINUM_KEYNOTE', 'EXECUTIVE_PANEL', 'CLOSING', 'CLOSING_CEREMONY'];
const isPlaceholder = (n?: string | null) => !n || /to be announced|tba/i.test(n);

function initials(name: string) {
  return name
    .replace(/\b(Ir|Dr|Prof|M\.?T|S\.?T|M\.?Kom)\.?,?/gi, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
}

const ACCENTS = ['bg-itcg-navy', 'bg-itcg-blue', 'bg-itcg-red'];

export default function SpeakersSection({ sessions }: { sessions: ScheduleSessionItem[] }) {
  const relevant = sessions.filter((s) => SPEAKER_CATEGORIES.includes((s.category || '').toUpperCase()));
  const named = relevant.filter((s) => !isPlaceholder(s.speakerName));
  const tbaCount = relevant.filter((s) => isPlaceholder(s.speakerName)).length;

  return (
    <section id="speakers" className="section section-tint">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Speakers"
            title="Voices shaping smart industry."
            lead="Keynote speakers, panelists and Platinum Technology Partners. The line-up updates as sessions are confirmed."
            action={
              <Link href="/#schedule" className="btn btn-outline">
                See full schedule
              </Link>
            }
          />
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {named.map((s, i) => {
            const confirmed = s.status === 'CONFIRMED';
            return (
              <Reveal as="li" key={s.id} delay={(i % 3) * 90}>
                <article className="card card-hover group h-full overflow-hidden">
                  <div className={`relative aspect-[4/5] overflow-hidden ${ACCENTS[i % 3]}`}>
                    {s.speakerPhotoUrl ? (
                      <img
                        src={s.speakerPhotoUrl}
                        alt={`Portrait of ${s.speakerName}${s.companyName ? `, ${s.companyName}` : ''}`}
                        width={640}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center" role="img" aria-label={`${s.speakerName} (photo not available)`}>
                        <div className="absolute -right-6 top-0 h-full w-24 -skew-x-[28deg] bg-white/10" aria-hidden="true" />
                        <svg viewBox="0 0 96 96" className="absolute bottom-0 h-3/4 w-3/4 text-white/15" fill="currentColor" aria-hidden="true">
                          <circle cx="48" cy="32" r="18" />
                          <path d="M8 96c0-22 18-36 40-36s40 14 40 36z" />
                        </svg>
                        <span className="relative font-heading text-5xl font-black text-white" aria-hidden="true">
                          {initials(s.speakerName || '') || 'IT'}
                        </span>
                      </div>
                    )}
                    <span
                      className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest ${
                        confirmed ? 'bg-white text-itcg-navy' : 'bg-itcg-navy/70 text-white backdrop-blur'
                      }`}
                    >
                      {confirmed ? 'Confirmed' : 'To be confirmed'}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-black text-itcg-navy">{s.speakerName}</h3>
                    {(s.companyName || s.speakerRole) && (
                      <p className="mt-1 text-sm font-semibold text-itcg-blue">{s.companyName || s.speakerRole}</p>
                    )}
                    <p className="mt-5 border-t border-itcg-gray pt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-itcg-red">
                      {formatCategoryLabel(s.category)}
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-itcg-navy">{s.title}</p>
                    <p className="mt-1 text-xs text-itcg-navy/60">{s.day} &middot; {s.timeSlot}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {tbaCount > 0 && (
            <Reveal as="li" delay={180}>
              <article className="flex h-full flex-col justify-between rounded-2xl border-2 border-dashed border-itcg-navy/25 bg-white/60 p-6">
                <div>
                  <p className="font-heading text-6xl font-black text-itcg-navy/15">{tbaCount}</p>
                  <h3 className="mt-3 font-heading text-xl font-black text-itcg-navy">More speakers to be announced</h3>
                  <p className="mt-2 text-sm leading-relaxed text-itcg-navy/65">
                    Platinum Technology Partner keynotes are confirmed with sponsors and published here once speakers are named.
                  </p>
                </div>
                <Link href="/sponsors" className="mt-6 inline-flex text-sm font-extrabold text-itcg-red hover:underline">
                  Partner with ITCG &rarr;
                </Link>
              </article>
            </Reveal>
          )}
        </ul>
      </div>
    </section>
  );
}
