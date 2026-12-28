import { siteUrl } from './site.js';

/** The five most visited pages, most visited first. */
export const mostRequestedPages = [
  {
    name: 'Commercial Register',
    description: 'Companies, partners and agents, searchable by name',
    url: siteUrl('shinmimlam'),
    image: '/images/commercial.jpg',
    color: 'var(--teal)',
  },
  {
    name: 'Political Properties',
    description: 'Politicians’ property on the map, district by district',
    url: siteUrl('political-properties'),
    image: '/images/political.jpg',
    color: 'var(--purple)',
  },
  {
    name: 'Customs Duties on Imported Cars',
    description: 'Work out a car’s duties before importing it',
    url: siteUrl('dashboards/car-customs'),
    image: '/images/car-customs.jpg',
    color: 'var(--orange)',
  },
  {
    name: 'Lira Exchange Rate',
    description: 'The exchange rate day by day, as the market recorded it',
    url: siteUrl('lira'),
    image: '/images/lira.jpg',
    color: 'var(--green)',
  },
  {
    name: 'Hotline',
    description: 'Every request: its trail, answer and documents',
    url: siteUrl('hotline'),
    image: '/images/hotline.jpg',
    color: 'var(--red)',
  },
];
