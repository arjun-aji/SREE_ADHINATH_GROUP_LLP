import type { IconName } from './icons';

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
  active?: boolean;
}

export interface BrandOverviewItem {
  title: string;
  subtitle: string;
  icon: Extract<IconName, 'plane-route' | 'coins'>;
  href: string;
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  tag: string;
  extraTag: string;
  description: string;
  alt: string;
  imageKey: 'manali' | 'munnar' | 'nepal' | 'lakshadweep' | 'dubai' | 'bali';
}

export interface ForexFeature {
  id: string;
  title: string;
  subtitle: string;
  icon: Extract<IconName, 'currency-exchange' | 'card' | 'rate-arrows' | 'shield'>;
}

export interface AboutPillar {
  id: string;
  title: string;
  description: string;
  icon: Extract<IconName, 'target' | 'diamond'>;
}

export interface ContactItem {
  id: string;
  icon: Extract<IconName, 'phone' | 'whatsapp' | 'mail' | 'pin'>;
  label: string;
  displayValue: string;
  href?: string;
  external?: boolean;
}

export const siteConfig = {
  companyName: 'SREE ADHINATH GROUP LLP',
  companyLines: ['SREE ADHINATH', 'GROUP LLP'] as const,
  tagline: 'Travel & Tour Solutions',
  siteUrl: 'https://sreeadhinathgroup.com',
  seo: {
    title: 'SREE ADHINATH GROUP LLP — Travel & Tour Solutions',
    description:
      'Your one-stop partner for seamless travel experiences — covering travel, tour packages, ticketing, visa assistance, hotel reservations, and foreign exchange services worldwide.',
    keywords:
      'Sree Adhinath Group LLP, Travel and Tour Solutions, Flight Ticket Booking, Holiday Packages, Visa Assistance, Foreign Exchange, Gayathri Forex Services, Cloud to Cloud Travel and Tours, Varkala Kerala',
  },
  nav: [
    { label: 'Home', href: '#home', sectionId: 'home', active: true },
    { label: 'Services', href: '#services', sectionId: 'services' },
    { label: 'Tours', href: '#tours', sectionId: 'tours' },
    { label: 'Forex', href: '#forex', sectionId: 'forex' },
    { label: 'About', href: '#about', sectionId: 'about' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ] satisfies NavItem[],
  headerCta: {
    label: 'Get in Touch',
    href: '#contact',
  },
  hero: {
    headingLines: ['Travel & Tour', 'Solutions'] as const,
    description:
      'Your one-stop partner for seamless travel experiences — covering travel, tour packages, ticketing, visa assistance, and foreign exchange services for leisure and business travellers, worldwide.',
    primaryCta: {
      label: 'Plan Your Journey',
      href: '#tours',
    },
    secondaryCta: {
      label: 'Contact Us',
      href: '#contact',
    },
    overviewBar: [
      {
        title: 'Cloud to Cloud',
        subtitle: 'Travel and Tours',
        icon: 'plane-route',
        href: '#tours',
      },
      {
        title: 'Gayathri',
        subtitle: 'Forex Services',
        icon: 'coins',
        href: '#forex',
      },
    ] satisfies BrandOverviewItem[],
    images: {
      lagoonAlt:
        'Turquoise tropical lagoon surrounded by lush limestone cliffs with a traditional wooden longtail boat',
      wingAlt:
        'Airplane wing soaring above soft clouds during a golden sunset',
    },
  },
  servicesSection: {
    heading: 'Our Services',
    subtitle:
      'Comprehensive travel and forex solutions, thoughtfully designed for a smooth, safe, and hassle-free journey.',
  },
  toursSection: {
    eyebrow: 'YOUR JOURNEY',
    headingLine1Prefix: 'Discover',
    headingLine1Italic: 'Our Most',
    headingLine2Italic: 'Popular',
    headingLine2Suffix: 'Tours',
    viewMoreLabel: 'View More Tours',
    exploreLabel: 'Explore',
    items: [
      {
        id: 'manali-trip',
        title: 'Manali Trip',
        duration: '5 Days',
        tag: '4N / 5D',
        extraTag: 'Hills & Snow',
        description:
          'Explore snow-draped Himalayan valleys, Solang slopes, and charming riverside trails in Manali.',
        alt: 'Snow-capped Himalayan peaks and cedar forests in Manali, Himachal Pradesh',
        imageKey: 'manali',
      },
      {
        id: 'munnar-trip',
        title: 'Munnar Trip',
        duration: '4 Days',
        tag: '3N / 4D',
        extraTag: 'Tea Hills',
        description:
          'Unwind amidst emerald tea estates, misty viewpoints, and cascading waterfalls across Munnar.',
        alt: 'Emerald-green terraced tea gardens and misty hills in Munnar, Kerala',
        imageKey: 'munnar',
      },
      {
        id: 'nepal-trip',
        title: 'Nepal Trip',
        duration: '6 Days',
        tag: '5N / 6D',
        extraTag: 'Himalayas',
        description:
          'Discover tranquil Pokhara lakes, Kathmandu heritage temples, and dramatic Himalayan panoramas.',
        alt: 'Colorful wooden boats on Phewa Lake with snow-dusted Annapurna peaks in Nepal',
        imageKey: 'nepal',
      },
      {
        id: 'lakshadweep-trip',
        title: 'Lakshadweep Trip',
        duration: '4 Days',
        tag: '3N / 4D',
        extraTag: 'Coral Reefs',
        description:
          'Sail across crystal turquoise lagoons, untouched coral reefs, and palm-fringed island beaches.',
        alt: 'Turquoise coral lagoon, white sand beach, and coconut palms in Lakshadweep',
        imageKey: 'lakshadweep',
      },
      {
        id: 'dubai-trip',
        title: 'Dubai Trip',
        duration: '5 Days',
        tag: '4N / 5D',
        extraTag: 'City & Desert',
        description:
          'Discover iconic Burj Khalifa views, thrilling desert safaris, and waterfront dining in Dubai.',
        alt: 'Iconic Dubai skyline featuring Burj Khalifa and downtown waterfront',
        imageKey: 'dubai',
      },
      {
        id: 'bali-trip',
        title: 'Bali Trip',
        duration: '5 Days',
        tag: '4N / 5D',
        extraTag: 'Temples & Beaches',
        description:
          'Experience tranquil Balinese lakeside temples, lush rice terraces, and coastal island sunsets.',
        alt: 'Scenic lakeside Balinese temple surrounded by lush tropical hills',
        imageKey: 'bali',
      },
    ] satisfies TourPackage[],
  },
  forexSection: {
    headingLines: ['Gayathri', 'Forex Services'] as const,
    description: 'Your trusted partner for foreign exchange and travel currency solutions.',
    cta: {
      label: 'Enquire Now',
      href: '#contact',
    },
    imageAlt: 'International passport beside fanned foreign currency notes for Gayathri Forex Services',
    features: [
      {
        id: 'currency-exchange',
        title: 'Currency Exchange',
        subtitle: 'Buy & sell foreign currency',
        icon: 'currency-exchange',
      },
      {
        id: 'travel-card',
        title: 'Travel Card Assistance',
        subtitle: 'Prepaid forex & travel cards',
        icon: 'card',
      },
      {
        id: 'competitive-rates',
        title: 'Competitive Rates',
        subtitle: 'Best exchange rates',
        icon: 'rate-arrows',
      },
      {
        id: 'trusted-secure',
        title: 'Trusted & Secure',
        subtitle: 'Safe and reliable transactions',
        icon: 'shield',
      },
    ] satisfies ForexFeature[],
  },
  aboutSection: {
    heading: 'About Us',
    description:
      'SREE ADHINATH GROUP LLP brings together travel, tour, and foreign exchange services under one trusted brand. With a customer-first approach, we make your travel planning, ticketing, visa, and forex requirements simple, reliable, and convenient.',
    imageAlt: 'Airplane wing flying above sunlit clouds at sunset',
    pillars: [
      {
        id: 'our-vision',
        title: 'Our Vision',
        description: 'To be a trusted travel and forex partner for travellers worldwide.',
        icon: 'target',
      },
      {
        id: 'our-promise',
        title: 'Our Promise',
        description: 'Reliable service, transparent process, and complete travel support.',
        icon: 'diamond',
      },
    ] satisfies AboutPillar[],
  },
  contactSection: {
    heading: 'Get in Touch',
    description:
      "Have a travel plan or service requirement? Reach out to us anytime — we're happy to help!",
    channels: [
      {
        id: 'phone',
        icon: 'phone',
        label: 'Phone',
        displayValue: '+91 70341 69495',
        href: 'tel:+917034169495',
      },
      {
        id: 'whatsapp',
        icon: 'whatsapp',
        label: 'WhatsApp',
        displayValue: '+91 70341 69495',
        href: 'https://wa.me/917034169495',
        external: true,
      },
      {
        id: 'email',
        icon: 'mail',
        label: 'Email',
        displayValue: 'vimod.gayathriofficial@gmail.com',
        href: 'mailto:vimod.gayathriofficial@gmail.com',
      },
      {
        id: 'location',
        icon: 'pin',
        label: 'Location',
        displayValue: 'Jawaharpark Jn, Opp. Mangala Hospital, Varkala PO, Trivandrum - 695141',
      },
    ] satisfies ContactItem[],
    form: {
      namePlaceholder: 'Your Name',
      phonePlaceholder: 'Phone Number',
      emailPlaceholder: 'Email Address',
      messagePlaceholder: 'Your Enquiry',
      submitLabel: 'Send Enquiry',
      whatsappNumber: '917034169495',
    },
  },
  footer: {
    partnerName: 'Vimod Mohanan',
    partnerRole: 'Designated Partner',
    phoneDisplay: '+91 70341 69495',
    phoneHref: 'tel:+917034169495',
    whatsappNumber: '917034169495',
    whatsappHref: 'https://wa.me/917034169495',
    email: 'vimod.gayathriofficial@gmail.com',
    addressLine1: 'Jawaharpark Jn, Opp. Mangala Hospital',
    addressLine2: 'Varkala PO, Trivandrum, PIN: 695141',
    divisions: [
      {
        name: 'Cloud To Cloud — Travel and Tours',
        tagline: 'Your Journey, Our Cloud.',
      },
      {
        name: 'Gayathri Money Exchange',
        tagline: 'Your Trusted Money Exchange Partner · Fast · Safe · Transparent · Best Rate · Zero Hidden Charges',
      },
    ] as const,
    cardServices: [
      'Flight Booking',
      'Train Ticket',
      'Hotel Bookings',
      'Travel Insurance',
      'Home Stays',
      'House Boat Services',
      'Vehicle Rental',
      'Money Exchange',
      'All Type Of Package Tours',
    ] as const,
    copyright: '© 2025 SREE ADHINATH GROUP LLP. All Rights Reserved.',
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.footer.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
