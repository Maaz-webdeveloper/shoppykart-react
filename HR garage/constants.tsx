
import { ServiceCard, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Service', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceCard[] = [
  {
    id: 'battery',
    name: 'Battery',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800',
    description: 'Expert battery testing, charging, and premium replacement services.'
  },
  {
    id: 'brakes',
    name: 'Brakes',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
    description: 'Precision brake diagnostics, pad replacement, and rotor resurfacing.'
  },
  {
    id: 'electrical',
    name: 'Electrical',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
    description: 'Advanced troubleshooting for wiring, lighting, and computer systems.'
  },
  {
    id: 'oil-change',
    name: 'Oil Change',
    image: 'https://images.unsplash.com/photo-1599256621730-535171e28e50?auto=format&fit=crop&q=80&w=800',
    description: 'Fast, high-quality synthetic and conventional oil changes.'
  },
  {
    id: 'steering',
    name: 'Steering & Suspension',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800',
    description: 'Smooth handling with professional shocks, struts, and steering repair.'
  },
  {
    id: 'diagnostics',
    name: 'Auto Engine Diagnostics',
    image: 'https://images.unsplash.com/photo-1517524008410-d44d662bb6ce?auto=format&fit=crop&q=80&w=800',
    description: 'State-of-the-art computer scanning to pinpoint engine issues instantly.'
  },
  {
    id: 'ac',
    name: 'Air Conditioning',
    image: 'https://images.unsplash.com/photo-1620939511593-333e9d892015?auto=format&fit=crop&q=80&w=800',
    description: 'Recharging and repairing A/C systems to keep you cool year-round.'
  },
  {
    id: 'body',
    name: 'Body & Trim',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
    description: 'Restoring your vehicle\'s exterior beauty with expert body work.'
  },
  {
    id: 'exhaust',
    name: 'Exhaust',
    image: 'https://images.unsplash.com/photo-1563200632-6a7516f46a7f?auto=format&fit=crop&q=80&w=800',
    description: 'Performance exhaust systems and emission control repairs.'
  },
  {
    id: 'transmission',
    name: 'Transmission',
    image: 'https://images.unsplash.com/photo-1621905252507-b35222073bcc?auto=format&fit=crop&q=80&w=800',
    description: 'Comprehensive transmission fluid service and complete rebuilds.'
  },
  {
    id: 'tires',
    name: 'Tires',
    image: 'https://images.unsplash.com/photo-1578844541663-47139a33ca35?auto=format&fit=crop&q=80&w=800',
    description: 'New tire sales, professional balancing, and laser alignment.'
  },
  {
    id: 'tuneup',
    name: 'Engine Tune-Up',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800',
    description: 'Optimizing performance with spark plugs, filters, and fluid checks.'
  }
];
