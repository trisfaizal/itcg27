/** Single source of truth for event facts and external destinations. */
export const EVENT = {
  name: 'IT Community Gathering 2027',
  shortName: 'ITCG 2027',
  edition: '6th',
  theme: 'Intelligence in Motion',
  tagline: 'Driving Smart Industry. Securing the Future.',
  dateLabel: '16-17 January 2027',
  // 16 Jan 2027, 08:30 WIB (UTC+7)
  startsAt: '2027-01-16T08:30:00+07:00',
  venue: 'Sutan Raja Hotel and Convention Centre',
  city: 'Soreang, Bandung',
  mapsUrl: 'https://maps.google.com/?q=Sutan+Raja+Hotel+and+Convention+Centre+Soreang+Bandung',
  registrationUrl: 'https://connect.komitkabe.id/',
  sponsorshipPath: '/sponsors',
  organizerUrl: 'https://komitkabe.id',
  emails: { official: 'official@komitkabe.id', partnership: 'partnership@komitkabe.id' },
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Speakers', href: '/#speakers' },
  { label: 'Schedule', href: '/#schedule' },
  { label: 'Partners', href: '/#partners' },
  { label: 'Exhibition', href: '/#exhibition' },
  { label: 'Venue', href: '/#venue' },
  { label: 'Booths', href: '/booths' },
  { label: 'Contact', href: '/contact' },
] as const;
