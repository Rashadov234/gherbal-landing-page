import { siteUrl } from './site.js';

/** Picture cards. A platform without a `url` is shown but cannot be clicked. */
export const platforms = [
  {
    name: 'Monaqasa',
    description: "Lebanon's public-procurement platform: bids, contracts and contractors.",
    url: 'https://monaqasa.org',
    image: '/images/monaqasa.jpg',
    color: 'var(--teal)',
  },
  {
    name: 'ElJaride',
    description: "Lebanon's Official Gazette, indexed and searchable: 827K+ decisions.",
    url: 'https://eljaride.org',
    image: '/images/eljaride.jpg',
    color: 'var(--orange)',
  },
  {
    name: 'Houkoumi',
    description: 'Your guide to all Lebanese government decisions.',
    url: 'https://houkoumi.org',
    image: '/images/houkoumi.jpg',
    color: 'var(--red)',
  },
  {
    name: 'Leb Aid Monitor',
    description: 'Tracking international aid flows into Lebanon.',
    // Copied as it is on the current site. The double "m" may be a typo.
    url: 'https://lebaidmmonitor.org/',
    image: '/images/lebaid.jpg',
    color: 'var(--purple)',
  },
  {
    name: 'Gherbal Academy',
    description: "Gherbal's training arm for transparency and open data.",
    image: '/images/academy.jpg',
    color: 'var(--orange)',
    badge: 'Soon',
  },
];

/** Text cards under the platforms. */
export const collections = [
  {
    name: 'Lebanese politicians on X',
    description: "A ready-made list of politicians' accounts. Follow it in one click.",
    url: 'https://x.com/i/lists/1040201644498141184',
    linkText: 'Open the list',
    color: 'var(--teal)',
  },
  {
    name: 'Adopted reform laws',
    description: 'A folder collecting the texts of reform laws adopted in Lebanon.',
    url: 'https://drive.google.com/drive/folders/1f7G5wRef9gv28zCLE20nzDQSW1EyUGxi',
    linkText: 'Open the folder',
    color: 'var(--green)',
  },
  {
    name: 'Gherbal in the Courts',
    description: "The initiative's access-to-information challenges, with the full decision texts.",
    url: siteUrl('gherbal-in-courts'),
    linkText: 'Read the decisions',
    color: 'var(--orange)',
  },
];
