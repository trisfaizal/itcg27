import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  as?: 'h2' | 'h1';
  action?: React.ReactNode;
}

export default function SectionHeading({ eyebrow, title, lead, tone = 'light', align = 'left', as: H = 'h2', action }: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${align === 'center' ? 'items-center text-center md:flex-col md:items-center' : ''}`}>
      <div className="max-w-3xl">
        <p className={`eyebrow ${dark ? 'eyebrow-light' : ''}`}>{eyebrow}</p>
        <H className={`section-title mt-4 ${dark ? 'section-title-light' : ''}`}>{title}</H>
        {lead && <p className={`section-lead ${dark ? 'section-lead-light' : ''} ${align === 'center' ? 'mx-auto' : ''}`}>{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
