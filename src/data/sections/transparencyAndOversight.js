import { siteUrl } from '../site.js';

export const transparencyAndOversight = {
  name: 'Transparency & Oversight',
  icon: 'magnifier',
  pages: [
    {
      name: 'Legal Library',
      url: siteUrl('library'),
      subpages: [],
    },
    {
      name: 'Hotline',
      url: siteUrl('hotline'),
      subpages: [
        { name: 'Filter the requests', url: siteUrl('hotline#s/explore') },
        { name: 'Requests & their trail', url: siteUrl('hotline#s/reqfeed') },
        { name: 'Requests filed year by year', url: siteUrl('hotline#s/c0') },
        { name: 'Top administrations: received vs answered', url: siteUrl('hotline#s/c1') },
        { name: 'Requests by topic', url: siteUrl('hotline#s/c2') },
        { name: 'Outcomes: answered vs ignored', url: siteUrl('hotline#s/c3') },
        { name: 'Average response time by administration', url: siteUrl('hotline#s/b0') },
        { name: 'How long did each reply take?', url: siteUrl('hotline#s/b1') },
        { name: 'Answer rate by administration', url: siteUrl('hotline#s/b2') },
      ],
    },
    {
      name: 'Requests of Information',
      url: siteUrl('requests'),
      subpages: [
        { name: 'All requests in a table', url: siteUrl('requests/table') },
        { name: 'Map of municipalities', url: siteUrl('requests/map') },
      ],
    },
    {
      name: 'Gherbal in the Courts',
      url: siteUrl('gherbal-in-courts'),
      subpages: [
        {
          name: 'What did these rulings give us?',
          url: siteUrl('gherbal-in-courts#s/courtsGains'),
        },
        { name: 'The challenges, in time', url: siteUrl('gherbal-in-courts#s/courtsTimeline') },
        { name: 'The full record', url: siteUrl('gherbal-in-courts#s/explore') },
      ],
    },
    {
      name: 'Parliament Observatory',
      url: siteUrl('parliament-observatory'),
      subpages: [
        { name: 'Representatives by bloc', url: siteUrl('parliament-observatory#s/explore') },
        { name: 'Activity log', url: siteUrl('parliament-observatory#s/records') },
        { name: 'Others', url: siteUrl('parliament-observatory#s/x0') },
        { name: 'Future Movement', url: siteUrl('parliament-observatory#s/x1') },
        { name: 'Free Patriotic Movement', url: siteUrl('parliament-observatory#s/x2') },
        { name: 'Lebanese Forces', url: siteUrl('parliament-observatory#s/x3') },
        { name: 'Hizbullah', url: siteUrl('parliament-observatory#s/x4') },
        { name: 'Amal Movement', url: siteUrl('parliament-observatory#s/x5') },
        { name: 'Progressive Socialist Party', url: siteUrl('parliament-observatory#s/x6') },
        { name: 'Change MPs', url: siteUrl('parliament-observatory#s/x7') },
        { name: 'Kataeb', url: siteUrl('parliament-observatory#s/x8') },
        { name: 'Marada Movement', url: siteUrl('parliament-observatory#s/x9') },
        { name: 'Syrian Social National Party', url: siteUrl('parliament-observatory#s/x10') },
        { name: 'Zahle MPs Bloc', url: siteUrl('parliament-observatory#s/x11') },
        { name: 'Tashnaq', url: siteUrl('parliament-observatory#s/x12') },
        { name: 'Baath Party', url: siteUrl('parliament-observatory#s/x13') },
        { name: 'Popular Bloc', url: siteUrl('parliament-observatory#s/x14') },
      ],
    },
    {
      name: 'Big Data Dashboards',
      url: siteUrl('dashboards'),
      subpages: [
        {
          name: 'Court experts, bankruptcy trustees and settlement supervisors',
          url: siteUrl('dashboards/experts'),
        },
        { name: 'The Port of Beirut in numbers', url: siteUrl('dashboards/port') },
        {
          name: 'What the administrations told the Anti-Corruption Commission',
          url: siteUrl('dashboards/ATI'),
        },
        { name: 'Tripoli cracked buildings registry', url: siteUrl('dashboards/1') },
        { name: 'Licensed tourism establishments registry', url: siteUrl('dashboards/2') },
        { name: 'BDL real-estate portfolio', url: siteUrl('dashboards/3') },
        {
          name: 'Commanders and chiefs of staff of the Lebanese Army',
          url: siteUrl('dashboards/4'),
        },
        { name: 'Customs duties on imported cars', url: siteUrl('dashboards/car-customs') },
        {
          name: 'Quarries & crushers: environmental degradation cost orders',
          url: siteUrl('dashboards/quarries'),
        },
        { name: 'Private generator subscription tariff', url: siteUrl('dashboards/generators') },
      ],
    },
  ],
};
