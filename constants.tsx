
import { Property, Service, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Properties', path: '/properties' },
  { name: 'Investment', path: '/investment' },
  { name: 'Joint Ventures', path: '/jv' },
  { name: 'Contact', path: '/contact' },
];

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Dynasty Penthouse',
    location: 'Maitama, Abuja',
    price: '₦850,000,000',
    beds: 5,
    baths: 6,
    sqft: 1200,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    category: 'Sales',
  },
  {
    id: '2',
    title: 'Aura Waterfront Villa',
    location: 'Jabi, Abuja',
    price: '₦420,000,000',
    beds: 4,
    baths: 4,
    sqft: 850,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    category: 'Sales',
  },
  {
    id: '3',
    title: 'Guzape Heights Estate',
    location: 'Guzape, Abuja',
    price: '₦1,200,000,000',
    beds: 7,
    baths: 8,
    sqft: 2400,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    category: 'Development',
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Lands & Large-Scale Projects',
    description: 'Ideal for developers and institutions seeking land for estates, commercial projects, or infrastructure.',
    icon: 'Map',
  },
  {
    id: '2',
    title: 'Residential Properties',
    description: 'Carefully selected homes for purchase at competitive market prices.',
    icon: 'Home',
  },
  {
    id: '3',
    title: 'Commercial Properties',
    description: 'Warehouses, fuel stations, hotels, hospitals, gardens, and other income-generating assets.',
    icon: 'Building2',
  },
  {
    id: '4',
    title: 'Joint Venture Partnerships',
    description: 'Structured partnerships that align landowners and investors for mutual growth.',
    icon: 'Users',
  },
  {
    id: '5',
    title: 'Investment Advisory',
    description: 'Market insights, risk assessment, and location analysis for Abuja property trends.',
    icon: 'TrendingUp',
  },
  {
    id: '6',
    title: 'Rentals & Property Acquisition',
    description: 'Assistance with secure rental options and seamless acquisition processes.',
    icon: 'Key',
  }
];
