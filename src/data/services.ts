export type ServiceIconName =
  | 'plane'
  | 'palm'
  | 'passport'
  | 'coins'
  | 'hotel'
  | 'headset';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}

export const services: ServiceItem[] = [
  {
    id: 'flight-booking',
    title: 'Flight Ticket Booking',
    description: 'Domestic & International Flights',
    icon: 'plane',
  },
  {
    id: 'holiday-packages',
    title: 'Holiday Packages',
    description: 'Curated Tours & Custom Itineraries',
    icon: 'palm',
  },
  {
    id: 'visa-assistance',
    title: 'Visa Assistance',
    description: 'Guidance & Documentation Support',
    icon: 'passport',
  },
  {
    id: 'foreign-exchange',
    title: 'Foreign Exchange',
    description: 'Currency Exchange at Competitive Rates',
    icon: 'coins',
  },
  {
    id: 'hotel-reservations',
    title: 'Hotel Reservations',
    description: 'Handpicked Stays, Worldwide',
    icon: 'hotel',
  },
  {
    id: 'travel-support',
    title: 'Travel Support',
    description: 'Personalised Assistance Before, During & After Travel',
    icon: 'headset',
  },
];
