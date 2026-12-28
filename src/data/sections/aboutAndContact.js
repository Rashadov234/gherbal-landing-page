import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const aboutAndContact = {
  name: t('About & Contact', 'المبادرة والتواصل'),
  icon: 'envelope',
  pages: [
    {
      name: t('About Gherbal', 'عن غربال'),
      url: siteUrl('about'),
      subpages: [
        { name: t('Who we are', 'من نحن'), url: siteUrl('about#s0') },
        { name: t('What we do', 'ماذا نفعل'), url: siteUrl('about#s3') },
        { name: t('Follow our journey', 'تابعوا مسيرتنا'), url: siteUrl('about#s6') },
      ],
    },
    {
      name: t('Contact Us', 'تواصل معنا'),
      url: siteUrl('contact'),
      subpages: [],
    },
    {
      name: t('Timeline', 'الخط الزمني'),
      url: siteUrl('timeline'),
      subpages: [],
    },
  ],
};
