import type { IconName } from './icons';

export type TourImageKey =
  | 'manali'
  | 'munnar'
  | 'nepal'
  | 'lakshadweep'
  | 'dubai'
  | 'bali'
  | 'coral'
  | 'lighthouse'
  | 'lagoon'
  | 'wing'
  | 'mountains'
  | 'honeymoon';

export interface TourOverviewFeature {
  label: string;
  icon: IconName;
}

export interface TourHighlightCard {
  title: string;
  imageKey: TourImageKey;
  alt: string;
}

export interface TourDayPlan {
  day: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface TourDetail {
  slug: string;
  breadcrumbLabel: string;
  heroTitleLines: [string, string];
  heroSubtitle: string;
  durationLabel: string;
  categoryLabel: string;
  themeLabel: string;
  heroImageKey: TourImageKey;
  heroImageAlt: string;
  aboutHeading: string;
  aboutDescription: string;
  gallery: [
    { imageKey: TourImageKey; alt: string },
    { imageKey: TourImageKey; alt: string },
    { imageKey: TourImageKey; alt: string },
  ];
  overviewFeatures: TourOverviewFeature[];
  inclusions: string[];
  highlights: [TourHighlightCard, TourHighlightCard, TourHighlightCard];
  itineraryHeading: string;
  itinerary: TourDayPlan[];
}

export const tourDetails: TourDetail[] = [
  {
    slug: 'lakshadweep-trip',
    breadcrumbLabel: 'Lakshadweep Package',
    heroTitleLines: ['Lakshadweep', 'Tour Package'],
    heroSubtitle: 'Discover the Untouched Paradise',
    durationLabel: '3 Nights / 4 Days',
    categoryLabel: 'Island Getaway',
    themeLabel: 'Beach & Marine Life',
    heroImageKey: 'honeymoon',
    heroImageAlt: 'Turquoise Lakshadweep ocean lagoon with wooden island jetty and clear skies',
    aboutHeading: 'Lakshadweep Getaway',
    aboutDescription:
      'A scenic island escape to Lakshadweep, known for its crystal-clear waters, pristine beaches and vibrant marine life. Enjoy a well-planned 3 Nights / 4 Days tour with comfortable stays, exciting activities and complete travel support.',
    gallery: [
      {
        imageKey: 'coral',
        alt: 'Sea turtle swimming over colorful coral reef gardens in Lakshadweep',
      },
      {
        imageKey: 'lakshadweep',
        alt: 'White sand lagoon shoreline lined with coconut palm trees in Lakshadweep',
      },
      {
        imageKey: 'lighthouse',
        alt: 'Red-and-white coastal lighthouse rising above tropical palms in Lakshadweep',
      },
    ],
    overviewFeatures: [
      { label: 'Flight & Ship Travel', icon: 'plane' },
      { label: 'Premium Rooms', icon: 'hotel' },
      { label: 'All Days Foods', icon: 'utensils' },
      { label: 'Activities & Experiences', icon: 'mask' },
      { label: 'PCC & Document Preparation', icon: 'doc' },
    ],
    inclusions: [
      'Flight & ship tickets',
      'Airport pick up & drop off',
      'Hotels / Stayhomes',
      'All days foods (Breakfast, Lunch & Dinner)',
      'Activities (Snorkeling, Scuba, Water Sports etc.)',
      'PCC & documents preparation',
    ],
    highlights: [
      {
        title: 'Explore Marine Life',
        imageKey: 'coral',
        alt: 'Vibrant coral gardens and tropical reef fish',
      },
      {
        title: 'Pristine Beaches',
        imageKey: 'lakshadweep',
        alt: 'Clean white sandy island beach and turquoise water',
      },
      {
        title: 'Scenic Islands',
        imageKey: 'lighthouse',
        alt: 'Island lighthouse surrounded by coconut palms',
      },
    ],
    itineraryHeading: '3 Nights / 4 Days Itinerary',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival & Transfer',
        description: 'Flight to Lakshadweep and transfer to your stay. Check-in and relax.',
        icon: 'plane',
      },
      {
        day: 'Day 2',
        title: 'Island Exploration',
        description:
          'Explore the islands, enjoy beach time and try exciting water activities.',
        icon: 'mask',
      },
      {
        day: 'Day 3',
        title: 'Marine Experience',
        description:
          'Experience the vibrant marine life with snorkeling / scuba (available).',
        icon: 'boat',
      },
      {
        day: 'Day 4',
        title: 'Return Journey',
        description:
          'Check-out and transfer to the airport / ship for your return journey.',
        icon: 'plane',
      },
    ],
  },
  {
    slug: 'munnar-trip',
    breadcrumbLabel: 'Munnar Package',
    heroTitleLines: ['Munnar', 'Tour Package'],
    heroSubtitle: 'Emerald Tea Hills & Misty Valleys',
    durationLabel: '3 Nights / 4 Days',
    categoryLabel: 'Hill Station Retreat',
    themeLabel: 'Tea Gardens & Nature',
    heroImageKey: 'munnar',
    heroImageAlt: 'Rolling emerald tea plantations and morning mist across Munnar hills',
    aboutHeading: 'Munnar Hill Escape',
    aboutDescription:
      'Unwind amidst lush green tea estates, mist-kissed viewpoints, and serene waterfalls in Kerala’s iconic hill station. Enjoy a curated 3 Nights / 4 Days itinerary with private vehicle transfers, handpicked resorts, and complete assistance.',
    gallery: [
      {
        imageKey: 'munnar',
        alt: 'Sunlit terraced tea estates in Munnar',
      },
      {
        imageKey: 'mountains',
        alt: 'Misty Western Ghats mountain ridges at dawn',
      },
      {
        imageKey: 'lagoon',
        alt: 'Scenic Kerala backwaters and lush tropical greenery',
      },
    ],
    overviewFeatures: [
      { label: 'Flight / Train Travel', icon: 'plane' },
      { label: 'Scenic Hill Resorts', icon: 'hotel' },
      { label: 'Breakfast & Dinners', icon: 'utensils' },
      { label: 'Private Sightseeing', icon: 'car' },
      { label: '24/7 Trip Support', icon: 'headset' },
    ],
    inclusions: [
      'Cochin Airport / Railway Station pick up & drop off',
      'Private A/C cab for all sightseeing transfers',
      'Comfortable hill-view resort or homestay',
      'Daily breakfast & curated local dining assistance',
      'Guided visits to Eravikulam, Tea Museum & Mattupetty',
      'Dedicated Cloud To Cloud on-trip support',
    ],
    highlights: [
      {
        title: 'Rolling Tea Estates',
        imageKey: 'munnar',
        alt: 'Green tea gardens winding across Munnar hills',
      },
      {
        title: 'Misty Ridge Views',
        imageKey: 'mountains',
        alt: 'Layered misty mountain ranges at sunrise',
      },
      {
        title: 'Waterfalls & Lakes',
        imageKey: 'lagoon',
        alt: 'Calm tropical waters and lush nature',
      },
    ],
    itineraryHeading: '3 Nights / 4 Days Itinerary',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival & Scenic Drive',
        description:
          'Pick-up from Kochi and scenic uphill drive past Cheeyappara waterfalls. Check-in and relax.',
        icon: 'car',
      },
      {
        day: 'Day 2',
        title: 'Tea Gardens & Dams',
        description:
          'Visit Mattupetty Dam, Echo Point, Kundala Lake, and the Tata Tea Museum.',
        icon: 'mountain',
      },
      {
        day: 'Day 3',
        title: 'National Park & Top Station',
        description:
          'Morning visit to Eravikulam National Park followed by panoramic Top Station vistas.',
        icon: 'palm',
      },
      {
        day: 'Day 4',
        title: 'Return Transfer',
        description:
          'Check-out after breakfast with a comfortable drop-off at Kochi airport or station.',
        icon: 'plane',
      },
    ],
  },
  {
    slug: 'nepal-trip',
    breadcrumbLabel: 'Nepal Package',
    heroTitleLines: ['Nepal', 'Tour Package'],
    heroSubtitle: 'Lakes, Heritage & Himalayan Horizons',
    durationLabel: '5 Nights / 6 Days',
    categoryLabel: 'Himalayan Cultural Tour',
    themeLabel: 'Temples & Mountains',
    heroImageKey: 'nepal',
    heroImageAlt: 'Colorful wooden boats on Phewa Lake facing snow-dusted Annapurna peaks in Nepal',
    aboutHeading: 'Kathmandu & Pokhara Discovery',
    aboutDescription:
      'Experience the spiritual charm of Kathmandu and the serene lakeside beauty of Pokhara framed by the Annapurna Himalayas. Enjoy a seamless 5 Nights / 6 Days journey covering flights, transfers, heritage tours, and foreign exchange support.',
    gallery: [
      {
        imageKey: 'nepal',
        alt: 'Phewa Lake boats with snow-covered Himalayan mountains in Pokhara',
      },
      {
        imageKey: 'mountains',
        alt: 'Layered Himalayan foothill ridges bathed in morning mist',
      },
      {
        imageKey: 'manali',
        alt: 'Crisp snow-dusted high-altitude mountain peaks',
      },
    ],
    overviewFeatures: [
      { label: 'Flight Ticketing', icon: 'plane' },
      { label: '3-Star / 4-Star Stays', icon: 'hotel' },
      { label: 'Daily Breakfast', icon: 'utensils' },
      { label: 'City & Lake Tours', icon: 'mountain' },
      { label: 'Forex & Travel Docs', icon: 'coins' },
    ],
    inclusions: [
      'Round-trip flight booking & airport transfers',
      'Private vehicle between Kathmandu & Pokhara',
      'Handpicked hotels in Kathmandu & Lakeside Pokhara',
      'Daily breakfast & welcome dinner options',
      'Guided Pashupatinath, Boudhanath, Swayambhunath & Sarangkot tours',
      'Gayathri Money Exchange currency support',
    ],
    highlights: [
      {
        title: 'Phewa Lake & Boats',
        imageKey: 'nepal',
        alt: 'Calm Phewa Lake with traditional wooden boats',
      },
      {
        title: 'Sarangkot Sunrise',
        imageKey: 'mountains',
        alt: 'Misty mountain ridges glowing at dawn',
      },
      {
        title: 'Himalayan Peaks',
        imageKey: 'manali',
        alt: 'Snow-capped Himalayan skyline',
      },
    ],
    itineraryHeading: '5 Nights / 6 Days Itinerary',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrive Kathmandu',
        description:
          'Airport welcome, hotel check-in, and evening stroll through vibrant Thamel.',
        icon: 'plane',
      },
      {
        day: 'Day 2',
        title: 'Kathmandu Heritage',
        description:
          'Guided visits to Pashupatinath Temple, Boudhanath Stupa, and Swayambhunath.',
        icon: 'home',
      },
      {
        day: 'Day 3',
        title: 'Drive to Pokhara',
        description:
          'Scenic riverside drive to Pokhara with optional Manakamana cable car stop.',
        icon: 'car',
      },
      {
        day: 'Day 4',
        title: 'Sarangkot & Lakes',
        description:
          'Early sunrise over Annapurna range, Phewa Lake boating, and Davis Falls.',
        icon: 'boat',
      },
      {
        day: 'Day 5',
        title: 'Return to Kathmandu',
        description:
          'Fly or drive back to Kathmandu for local craft shopping and leisure.',
        icon: 'mountain',
      },
      {
        day: 'Day 6',
        title: 'Departure Transfer',
        description:
          'Breakfast at hotel followed by timely drop-off at Tribhuvan International Airport.',
        icon: 'plane',
      },
    ],
  },
  {
    slug: 'manali-trip',
    breadcrumbLabel: 'Manali Package',
    heroTitleLines: ['Manali', 'Tour Package'],
    heroSubtitle: 'Snow Peaks, Pine Valleys & Adventure',
    durationLabel: '4 Nights / 5 Days',
    categoryLabel: 'Mountain Adventure',
    themeLabel: 'Snow & Valleys',
    heroImageKey: 'manali',
    heroImageAlt: 'Snow-capped Himalayan peaks above evergreen cedar valleys in Manali',
    aboutHeading: 'Kullu – Manali Himalayan Retreat',
    aboutDescription:
      'Breathe in crisp mountain air across Solang Valley, Atal Tunnel, and cedar-lined Old Manali. This 4 Nights / 5 Days itinerary balances thrilling snow activities with cozy riverside stays and hassle-free travel arrangements.',
    gallery: [
      {
        imageKey: 'manali',
        alt: 'Himalayan snow peaks and winding valley road in Manali',
      },
      {
        imageKey: 'mountains',
        alt: 'Misty mountain ridges at sunrise',
      },
      {
        imageKey: 'wing',
        alt: 'Scenic flight above golden sunset clouds toward northern India',
      },
    ],
    overviewFeatures: [
      { label: 'Flight & Volvo Cab', icon: 'plane' },
      { label: 'Mountain Resorts', icon: 'hotel' },
      { label: 'Breakfast & Dinner', icon: 'utensils' },
      { label: 'Solang & Rohtang', icon: 'mountain' },
      { label: 'Insurance & Support', icon: 'shield' },
    ],
    inclusions: [
      'Flight / Volvo & Chandigarh / Delhi pick-up transfers',
      'Private cab for Kullu, Manali & Solang Valley',
      '4 nights in mountain-view hotel or boutique cottage',
      'Daily breakfast & warm dinner buffet',
      'Sightseeing to Hadimba Temple, Vashisht & Atal Tunnel',
      'Travel insurance & 24/7 trip assistance',
    ],
    highlights: [
      {
        title: 'Snow-Draped Peaks',
        imageKey: 'manali',
        alt: 'High Himalayan mountain range in Manali',
      },
      {
        title: 'Misty Pine Ridges',
        imageKey: 'mountains',
        alt: 'Evergreen mountain ridges under soft morning mist',
      },
      {
        title: 'Highland Journeys',
        imageKey: 'wing',
        alt: 'View above golden clouds en route to the Himalayas',
      },
    ],
    itineraryHeading: '4 Nights / 5 Days Itinerary',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Manali',
        description:
          'Scenic drive along the Beas River, check into your mountain resort, and evening Mall Road walk.',
        icon: 'car',
      },
      {
        day: 'Day 2',
        title: 'Manali Local Sightseeing',
        description:
          'Explore Hadimba Devi Temple, Club House, Tibetan Monastery, and Vashisht Hot Springs.',
        icon: 'home',
      },
      {
        day: 'Day 3',
        title: 'Solang Valley & Atal Tunnel',
        description:
          'Full day in Solang snow meadows with cable car, paragliding, and Sissu excursion.',
        icon: 'mountain',
      },
      {
        day: 'Day 4',
        title: 'Kullu & Naggar Castle',
        description:
          'Optional river rafting at Kullu, shawl factory visit, and historic Naggar Castle.',
        icon: 'palm',
      },
      {
        day: 'Day 5',
        title: 'Return Journey',
        description:
          'Morning check-out and transfer toward airport / Volvo boarding point.',
        icon: 'plane',
      },
    ],
  },
  {
    slug: 'dubai-trip',
    breadcrumbLabel: 'Dubai Package',
    heroTitleLines: ['Dubai', 'Tour Package'],
    heroSubtitle: 'Skyline Wonders & Desert Adventures',
    durationLabel: '4 Nights / 5 Days',
    categoryLabel: 'International City Tour',
    themeLabel: 'Luxury & Desert Safari',
    heroImageKey: 'dubai',
    heroImageAlt: 'Downtown Dubai skyline featuring Burj Khalifa and waterfront promenade',
    aboutHeading: 'Dubai Signature Experience',
    aboutDescription:
      'Step into a dazzling blend of futuristic architecture, golden desert dunes, and waterfront dining. Our 4 Nights / 5 Days Dubai package includes visa assistance, flights, central stays, and Gayathri Money Exchange AED forex.',
    gallery: [
      {
        imageKey: 'dubai',
        alt: 'Burj Khalifa and modern towers in Downtown Dubai',
      },
      {
        imageKey: 'wing',
        alt: 'International flight cruising over golden sunset clouds',
      },
      {
        imageKey: 'honeymoon',
        alt: 'Sunlit luxury waterfront relaxation',
      },
    ],
    overviewFeatures: [
      { label: 'Return Flights', icon: 'plane' },
      { label: '4-Star City Hotels', icon: 'hotel' },
      { label: 'Dhow & Desert BBQ', icon: 'utensils' },
      { label: 'UAE Visa Support', icon: 'passport' },
      { label: 'AED Forex Ready', icon: 'coins' },
    ],
    inclusions: [
      'Return international flight tickets & UAE Tourist Visa',
      'Dubai International Airport private pick up & drop off',
      '4 nights stay in central Dubai with daily breakfast',
      'Half-day Dubai City Tour & Burj Khalifa 124th Floor entry',
      'Evening Desert Safari with BBQ dinner & Marina Dhow Cruise',
      'Competitive AED currency exchange via Gayathri Money Exchange',
    ],
    highlights: [
      {
        title: 'Burj Khalifa & Downtown',
        imageKey: 'dubai',
        alt: 'Iconic Burj Khalifa tower and Dubai Fountain lake',
      },
      {
        title: 'Seamless Flights',
        imageKey: 'wing',
        alt: 'Smooth international air travel above sunset clouds',
      },
      {
        title: 'Waterfront Evenings',
        imageKey: 'honeymoon',
        alt: 'Calm turquoise waterfront resort scenery',
      },
    ],
    itineraryHeading: '4 Nights / 5 Days Itinerary',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival & Marina Cruise',
        description:
          'Arrive in Dubai, check into your hotel, and enjoy an evening Dhow Cruise with dinner.',
        icon: 'plane',
      },
      {
        day: 'Day 2',
        title: 'City Tour & Burj Khalifa',
        description:
          'Visit Jumeirah Beach, Dubai Frame, Dubai Mall, and Burj Khalifa observation deck.',
        icon: 'hotel',
      },
      {
        day: 'Day 3',
        title: 'Desert Safari Adventure',
        description:
          'Afternoon 4x4 dune bashing, camel ride, sunset photos, and traditional BBQ camp.',
        icon: 'car',
      },
      {
        day: 'Day 4',
        title: 'Miracle Garden / Abu Dhabi',
        description:
          'Optional Abu Dhabi Sheikh Zayed Mosque tour or Global Village & shopping leisure.',
        icon: 'palm',
      },
      {
        day: 'Day 5',
        title: 'Departure Transfer',
        description:
          'Check-out after breakfast and private transfer to Dubai airport.',
        icon: 'plane',
      },
    ],
  },
  {
    slug: 'bali-trip',
    breadcrumbLabel: 'Bali Package',
    heroTitleLines: ['Bali', 'Tour Package'],
    heroSubtitle: 'Temples, Rice Terraces & Island Sunsets',
    durationLabel: '4 Nights / 5 Days',
    categoryLabel: 'Tropical Island Escape',
    themeLabel: 'Culture & Beaches',
    heroImageKey: 'bali',
    heroImageAlt: 'Traditional Balinese lakeside temple surrounded by lush hills and calm water',
    aboutHeading: 'Ubud & Seminyak Island Getaway',
    aboutDescription:
      'Immerse yourself in Bali’s serene water temples, emerald rice terraces, and golden ocean cliffs. Our 4 Nights / 5 Days package combines Ubud nature stays and coastal resorts with visa, flight, and currency guidance.',
    gallery: [
      {
        imageKey: 'bali',
        alt: 'Ulun Danu lakeside temple reflected in calm mountain water in Bali',
      },
      {
        imageKey: 'lagoon',
        alt: 'Turquoise tropical bay with limestone cliffs and wooden boat',
      },
      {
        imageKey: 'honeymoon',
        alt: 'Overwater tropical villa above clear turquoise waters',
      },
    ],
    overviewFeatures: [
      { label: 'Flight Ticketing', icon: 'plane' },
      { label: 'Villa & Resort Stays', icon: 'hotel' },
      { label: 'Daily Breakfast', icon: 'utensils' },
      { label: 'Water & Island Tours', icon: 'boat' },
      { label: 'Visa & Forex Help', icon: 'passport' },
    ],
    inclusions: [
      'Round-trip flight booking & Bali airport transfers',
      '4 nights split between Ubud & Kuta / Seminyak',
      'Private air-conditioned car with English-speaking driver',
      'Daily breakfast & curated sunset dinner options',
      'Kintamani Volcano, Tegalalang Terrace, Tanah Lot & Nusa Penida tour',
      'Visa-on-arrival checklist & travel forex assistance',
    ],
    highlights: [
      {
        title: 'Sacred Water Temples',
        imageKey: 'bali',
        alt: 'Balinese multi-tiered temple reflected on lake',
      },
      {
        title: 'Nusa Penida Bays',
        imageKey: 'lagoon',
        alt: 'Turquoise tropical cliffs and clear lagoon waters',
      },
      {
        title: 'Tropical Stays',
        imageKey: 'honeymoon',
        alt: 'Relaxing island villa over turquoise water',
      },
    ],
    itineraryHeading: '4 Nights / 5 Days Itinerary',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Bali',
        description:
          'Ngurah Rai airport pickup, check-in at your resort, and relax by the beach or pool.',
        icon: 'plane',
      },
      {
        day: 'Day 2',
        title: 'Ubud & Kintamani Highlands',
        description:
          'Visit Tegenungan Waterfall, Tegalalang Rice Terraces, Bali Swing, and Mount Batur views.',
        icon: 'palm',
      },
      {
        day: 'Day 3',
        title: 'Nusa Penida Day Trip',
        description:
          'Speedboat crossing to Kelingking Beach, Broken Beach, and Angel’s Billabong.',
        icon: 'boat',
      },
      {
        day: 'Day 4',
        title: 'Bedugul & Tanah Lot Sunset',
        description:
          'Explore Ulun Danu Beratan Temple followed by dramatic sunset at Tanah Lot.',
        icon: 'home',
      },
      {
        day: 'Day 5',
        title: 'Departure Transfer',
        description:
          'Free morning for local crafts before private drop-off at Denpasar airport.',
        icon: 'plane',
      },
    ],
  },
];
