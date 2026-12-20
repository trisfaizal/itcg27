import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import LivePreparationBar from '@/components/LivePreparationBar';
import AboutSection from '@/components/AboutSection';
import CommunityPillars from '@/components/CommunityPillars';
import TrackRecord from '@/components/TrackRecord';
import HighlightsSection from '@/components/HighlightsSection';
import SpeakersSection from '@/components/SpeakersSection';
import InteractiveRundown from '@/components/InteractiveRundown';
import SponsorGrid from '@/components/SponsorGrid';
import ExhibitionSection from '@/components/ExhibitionSection';
import LiveUpdateBoard from '@/components/LiveUpdateBoard';
import GallerySection from '@/components/GallerySection';
import VenueSection from '@/components/VenueSection';
import BallroomFloorPlan from '@/components/BallroomFloorPlan';
import SponsorshipCallout from '@/components/SponsorshipCallout';
import RegistrationCTA from '@/components/RegistrationCTA';
import Footer from '@/components/Footer';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { getLiveUpdates, getSponsorshipTiersWithSponsors, getScheduleSessions } from '@/lib/data';
import { EVENT } from '@/lib/event';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: `${EVENT.name}: ${EVENT.theme}`,
  description: EVENT.tagline,
  startDate: '2027-01-16',
  endDate: '2027-01-17',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: EVENT.venue,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Raya Soreang KM.17 No.10',
      addressLocality: 'Soreang',
      addressRegion: 'Jawa Barat',
      postalCode: '40911',
      addressCountry: 'ID',
    },
  },
  organizer: { '@type': 'Organization', name: 'KOMITKABE', url: EVENT.organizerUrl },
  url: 'https://itcg.komitkabe.id/',
};

export default async function HomePage() {
  const updates = await getLiveUpdates();
  const tiers = await getSponsorshipTiersWithSponsors();
  const scheduleSessions = await getScheduleSessions();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-itcg-red focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-grow">
        <HeroSection />
        <LivePreparationBar updates={updates} />

        <AboutSection />
        <CommunityPillars />
        <TrackRecord />
        <HighlightsSection />
        <SpeakersSection sessions={scheduleSessions} />
        <InteractiveRundown initialSessions={scheduleSessions} />

        <section id="partners" className="section bg-white border-t border-itcg-gray">
          <div className="container-page">
            <Reveal>
              <SectionHeading
                eyebrow="Sponsors & Partners"
                title="The technology ecosystem behind ITCG."
                lead="Penyedia teknologi yang menghadirkan solusi AI industri, IoT enterprise, dan keamanan siber bagi kawasan industri di seluruh Jawa Barat."
                action={
                  <Link href={EVENT.sponsorshipPath} className="btn btn-primary">
                    Sponsorship packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                }
              />
            </Reveal>
            <div className="mt-14">
              <SponsorGrid tiers={tiers} showOpenSlots={true} showQuotaNumbers={false} />
            </div>
          </div>
        </section>

        <ExhibitionSection />
        <div id="updates">
          <LiveUpdateBoard updates={updates} />
        </div>
        <GallerySection />
        <VenueSection />
        <BallroomFloorPlan />
        <SponsorshipCallout />
        <RegistrationCTA />
      </main>
      <Footer />
    </div>
  );
}
