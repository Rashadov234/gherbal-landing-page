import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const guides = {
  name: t('Guides', 'الأدلة'),
  icon: 'book',
  pages: [
    {
      name: t('Guide to the Judiciary', 'دليل النظام القضائي'),
      url: siteUrl('judiciary'),
      subpages: [
        { name: t('Civil Justice', 'القضاء المدني'), url: siteUrl('civil-justice') },
        { name: t('Criminal Judiciary', 'القضاء الجزائي'), url: siteUrl('criminal-judiciary') },
        { name: t('Special Courts', 'المحاكم الخاصة'), url: siteUrl('special-courts') },
        { name: t('Administrative Judiciary', 'القضاء الإداري'), url: siteUrl('administrative-judiciary') },
      ],
    },
    {
      name: t('Oversight Bodies Guides', 'أدلة الأجهزة الرقابية'),
      url: siteUrl('oversight-bodies'),
      subpages: [
        { name: t('Central Inspection', 'التفتيش المركزي'), url: siteUrl('central-inspection') },
        { name: t('Civil Service Board', 'مجلس الخدمة المدنية'), url: siteUrl('civil-service-board') },
        { name: t('Higher Disciplinary Council', 'الهيئة العليا للتأديب'), url: siteUrl('higher-disciplinary-council') },
        { name: t('Court of Audit', 'ديوان المحاسبة'), url: siteUrl('court-of-audit-guide') },
      ],
    },
  ],
};
