import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const storiesAndArticles = {
  name: t('Stories & Articles', 'القصص والمقالات'),
  icon: 'article',
  pages: [
    {
      name: t('Grains: Articles', 'قمح: مقالات'),
      url: siteUrl('grains'),
      subpages: [],
    },
    {
      name: t('Hay: Notes', 'شعير: ملاحظات'),
      url: siteUrl('hay'),
      subpages: [],
    },
    {
      name: t('Gherbal Reports', 'تقارير غربال'),
      url: siteUrl('reports'),
      subpages: [],
    },
    {
      name: t('Media Coverage', 'التغطية الإعلامية'),
      url: siteUrl('media-coverage'),
      subpages: [],
    },
    {
      name: t('Media Partnerships', 'شراكات إعلامية'),
      url: siteUrl('media-partnerships'),
      subpages: [],
    },
    {
      name: t('Events & Activities', 'أنشطة ومناسبات'),
      url: siteUrl('events'),
      subpages: [],
    },
    {
      name: t('Videos', 'فيديوهات'),
      url: siteUrl('videos'),
      subpages: [],
    },
    {
      name: t('Gherbal Campaigns', 'حملات غربال'),
      url: siteUrl('campaigns'),
      subpages: [],
    },
  ],
};
