export type ProjectType =
  | 'Domestic'
  | 'Commercial'
  | 'Temporary Roof'
  | 'Tower Hire & Sales'
  | 'Suspended Access'
  | 'New Build';

export const PROJECT_TYPES: readonly ProjectType[] = [
  'Domestic',
  'Commercial',
  'Temporary Roof',
  'Tower Hire & Sales',
  'Suspended Access',
  'New Build',
] as const;

export const BUSINESS = {
  name: 'COMING FAST SCAFFOLDING',
  shortName: 'Coming Fast Scaffolding',
  phoneDisplay: '07807 854 703',
  phoneHref: 'tel:+447807854703',
  email: 'comingfastscaffolding@gmail.com',
  emailHref: 'mailto:comingfastscaffolding@gmail.com',
  hours: 'Open 24 Hours',
  address: 'Star Rock Lane, Chipstead, Coulsdon, CR5 3QD',
  postcode: 'CR5 3QD',
  ratingScore: '5.0',
  reviewCount: 16,
  heroImage: '/src/assets/images/hero_uk_scaffolding_1797689224768.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Areas', href: '#areas' },
  { label: 'Quote', href: '#quote' },
] as const;

export interface CredentialItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'shield' | 'award' | 'filecheck' | 'clock';
}

export const CREDENTIALS: readonly CredentialItem[] = [
  {
    id: 'cisrs',
    title: 'CISRS Accredited',
    subtitle: 'Listed Industry Standards',
    icon: 'shield',
  },
  {
    id: 'nvq',
    title: 'NVQ Level 2 Qualified',
    subtitle: 'Trained Scaffolding Team',
    icon: 'award',
  },
  {
    id: 'insured',
    title: 'Public Liability Insured',
    subtitle: 'Peace of Mind on Site',
    icon: 'filecheck',
  },
  {
    id: 'hours',
    title: 'Open 24 Hours',
    subtitle: 'Flexible & Fast Turnaround',
    icon: 'clock',
  },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  projectType: ProjectType;
  categoryLabel?: string;
  ctaLabel?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  highlights: readonly string[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'domestic',
    number: '01',
    title: 'Domestic & Residential Scaffolding',
    description:
      'Safe, tidy access for extensions, guttering, roof maintenance, painting, and tricky layouts including bridging glass conservatories without risk.',
    projectType: 'Domestic',
    image: '/src/assets/images/service_domestic_bridge_1797689224689.jpg',
    imageAlt:
      'Galvanised steel scaffolding bridging cleanly over a residential glass conservatory on a brick home',
    featured: true,
    highlights: ['Conservatory bridging', 'Guttering & painting', 'Home extensions'],
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial & New-Build Support',
    description:
      'Reliable multi-lift scaffolding structures erected on programme for builders, shopfronts, commercial renovations, and Surrey developments.',
    projectType: 'Commercial',
    image: '/src/assets/images/service_commercial_build_1797689225592.jpg',
    imageAlt:
      'Multi-lift commercial scaffolding wrapping a modern brick new-build development',
    featured: true,
    highlights: ['Builders & contractors', 'Retail & shopfronts', 'New-build sites'],
  },
  {
    id: 'temporary-roof',
    number: '03',
    title: 'Temporary Roof Installations',
    description:
      'Weatherproof tin-hat and corrugated roofing canopies to keep loft conversions, re-roofs, and exposed properties completely dry year-round.',
    projectType: 'Temporary Roof',
    image: '/src/assets/images/service_temporary_roof_1797689225100.jpg',
    imageAlt:
      'Corrugated weatherproof temporary roof mounted atop scaffolding over a Surrey house',
    featured: true,
    highlights: ['Weatherproof canopies', 'Loft conversions', 'Full roof replacements'],
  },
  {
    id: 'tower-hire',
    number: '04',
    title: 'Scaffold Tower & Access Hire/Sales',
    description:
      'Flexible short and long-term access towers and equipment available for hire or purchase, delivered directly across Coulsdon and Surrey.',
    projectType: 'Tower Hire & Sales',
    highlights: ['Short & long-term hire', 'Trade & DIY towers', 'Direct local delivery'],
  },
  {
    id: 'suspended-access',
    number: '05',
    title: 'Suspended Access Platforms',
    description:
      'Specialist access solutions engineered for awkward, narrow, or hard-to-reach elevations where standard ground-supported lifts are restricted.',
    projectType: 'Suspended Access',
    highlights: ['Restricted ground footprints', 'Hard-to-reach elevations', 'Bespoke rigging'],
  },
  {
    id: 'traditional',
    number: '06',
    title: 'Traditional Scaffolding',
    description:
      'Safe, fully compliant tube-and-fitting scaffolding tailored cleanly to period properties, chimney stacks, bay windows, and complex rooflines.',
    projectType: 'Domestic',
    categoryLabel: 'Tube & Fitting',
    ctaLabel: 'Quote for Traditional Scaffolding',
    highlights: ['Tube-and-fitting precision', 'Chimney & roofline access', 'Full edge protection'],
  },
] as const;

export interface ReviewItem {
  id: string;
  quote: string;
  reviewer: string;
  location: string;
  workType: string;
  rating: number;
}

export const REVIEWS: readonly ReviewItem[] = [
  {
    id: 'conservatory-bridge',
    quote:
      'Needed gutter repairs above our mid-terrace glass conservatory and worried about the access. Billy and his crew bridged cleanly over the conservatory roof with zero hassle, left not a mark behind, and took it down right on time.',
    reviewer: 'Homeowner',
    location: 'Coulsdon, CR5',
    workType: 'Conservatory Bridge & Gutter Access',
    rating: 5,
  },
  {
    id: 'speed-manners-tidy',
    quote:
      'Brilliant service from start to finish. Billy and the lads turned up promptly, got the whole house scaffolded quickly, and were genuinely polite and respectful of our garden and neighbours. Everything was left spotless.',
    reviewer: 'Residential Client',
    location: 'Chipstead, Surrey',
    workType: 'Full Exterior Painting Scaffold',
    rating: 5,
  },
  {
    id: 'scheduling-pricing',
    quote:
      'Very accommodating around our roofer’s changing dates and completely fair on price with no hidden extras. Easily the most reliable scaffolding team we have worked with across Coulsdon and Surrey.',
    reviewer: 'Property Owner',
    location: 'Purley & Banstead',
    workType: 'Extension & Roof Works',
    rating: 5,
  },
] as const;

export interface AreaItem {
  name: string;
  postcodePrefix: string;
  detail: string;
}

export const SERVICE_AREAS: readonly AreaItem[] = [
  { name: 'Chipstead', postcodePrefix: 'CR5', detail: 'Local Yard Base' },
  { name: 'Coulsdon', postcodePrefix: 'CR5', detail: 'Same-Day Surveys' },
  { name: 'Purley', postcodePrefix: 'CR8', detail: 'Domestic & Trade' },
  { name: 'Banstead', postcodePrefix: 'SM7', detail: 'Residential & Roofs' },
  { name: 'Croydon', postcodePrefix: 'CR0 / CR2', detail: 'Commercial & Homes' },
  { name: 'Caterham', postcodePrefix: 'CR3', detail: 'Full Access Support' },
  { name: 'Redhill', postcodePrefix: 'RH1', detail: 'Builders & New Builds' },
  { name: 'Sutton', postcodePrefix: 'SM1 / SM2', detail: 'Fast Turnaround' },
] as const;
