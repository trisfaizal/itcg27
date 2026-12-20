'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { EVENT, NAV_LINKS } from '@/lib/event';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  // Transparent over the homepage hero only; every other page uses the solid bar.
  const solid = scrolled || !isHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => !href.includes('#') && pathname === href;

  const linkClass = (href: string) =>
    `relative px-1 py-2 font-heading text-[13px] font-bold tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-itcg-blue rounded ${
      solid ? 'text-itcg-navy hover:text-itcg-blue' : 'text-white/90 hover:text-white'
    } ${isActive(href) ? (solid ? '!text-itcg-blue' : '!text-white') : ''}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
        solid ? 'bg-white/95 shadow-[0_8px_30px_-16px_rgba(13,43,107,0.35)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6 sm:h-20">
        <Link
          href="/"
          aria-label="ITCG 2027 home"
          className={`flex shrink-0 items-center rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-itcg-blue ${
            solid ? 'p-1' : 'bg-white px-3 py-2 shadow-lg'
          }`}
        >
          <img src="/images/itcg-logo.png" alt="ITCG - IT Community Gathering" width={777} height={235} className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={isActive(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={EVENT.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary !min-h-[42px] !px-4 !py-2 text-xs sm:!px-5 sm:text-[13px]"
          >
            Register
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className={`rounded-lg p-2.5 transition-colors lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-itcg-blue ${
              solid ? 'text-itcg-navy hover:bg-itcg-gray-light' : 'text-white hover:bg-white/10'
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-itcg-gray bg-white lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href} className="border-b border-itcg-gray/70 last:border-0">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`flex min-h-[52px] items-center justify-between font-heading text-base font-bold ${
                    isActive(l.href) ? 'text-itcg-blue' : 'text-itcg-navy'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="grid grid-cols-2 gap-3 pt-4">
              <a href={EVENT.registrationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Register
              </a>
              <Link href={EVENT.sponsorshipPath} onClick={() => setOpen(false)} className="btn btn-outline">
                Sponsor
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
