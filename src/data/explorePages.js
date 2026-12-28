import { siteUrl } from './site.js';

/** Cards of the "Explore the data" section. */
export const explorePages = [
  {
    name: 'State Budget',
    description: 'The budget lines of all public administrations, and how their allocations change',
    url: siteUrl('state-budget'),
    image: '/images/budget.jpg',
    color: 'var(--teal)',
  },
  {
    name: 'International Loans & Grants',
    description: 'What the Lebanese Republic has received',
    url: siteUrl('loans-grants'),
    image: '/images/loans.jpg',
    color: 'var(--green)',
  },
  {
    name: 'BDL Indicators',
    description: 'The statistics of the central bank',
    url: siteUrl('bdl-indicators'),
    image: '/images/bdl.jpg',
    color: 'var(--teal)',
  },
  {
    name: 'Bank Ownership',
    description: 'Lebanese banks and who owns them',
    url: siteUrl('banks'),
    image: '/images/bank.jpg',
    color: 'var(--orange)',
  },
  {
    name: 'Municipalities',
    description: 'Allocations from the Independent Municipal Fund',
    url: siteUrl('villages'),
    image: '/images/municipal.jpg',
    color: 'var(--red)',
  },
  {
    name: 'Civil Status',
    description: 'Births compared with deaths',
    url: siteUrl('civil-status'),
    image: '/images/civil.jpg',
    color: 'var(--purple)',
  },
];
