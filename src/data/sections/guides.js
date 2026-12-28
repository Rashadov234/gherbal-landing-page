import { siteUrl } from '../site.js';

export const guides = {
  name: 'Guides',
  icon: 'book',
  pages: [
    {
      name: 'Guide to the Judiciary',
      url: siteUrl('judiciary'),
      subpages: [
        { name: 'Civil Justice', url: siteUrl('civil-justice') },
        { name: 'Criminal Judiciary', url: siteUrl('criminal-judiciary') },
        { name: 'Special Courts', url: siteUrl('special-courts') },
        { name: 'Administrative Judiciary', url: siteUrl('administrative-judiciary') },
      ],
    },
    {
      name: 'Oversight Bodies Guides',
      url: siteUrl('oversight-bodies'),
      subpages: [
        { name: 'Central Inspection', url: siteUrl('central-inspection') },
        { name: 'Civil Service Board', url: siteUrl('civil-service-board') },
        { name: 'Higher Disciplinary Council', url: siteUrl('higher-disciplinary-council') },
        { name: 'Court of Audit', url: siteUrl('court-of-audit-guide') },
      ],
    },
  ],
};
