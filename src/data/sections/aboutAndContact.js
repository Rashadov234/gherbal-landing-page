import { siteUrl } from '../site.js';

export const aboutAndContact = {
  name: 'About & Contact',
  icon: 'envelope',
  pages: [
    {
      name: 'About Gherbal',
      url: siteUrl('about'),
      subpages: [
        { name: 'Who we are', url: siteUrl('about#s0') },
        { name: 'What we do', url: siteUrl('about#s3') },
        { name: 'Follow our journey', url: siteUrl('about#s6') },
      ],
    },
    {
      name: 'Contact Us',
      url: siteUrl('contact'),
      subpages: [],
    },
    {
      name: 'Timeline',
      url: siteUrl('timeline'),
      subpages: [],
    },
  ],
};
