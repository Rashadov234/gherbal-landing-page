import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const propertyAndOwnership = {
  name: t('Property & Ownership', 'العقار والملكية'),
  icon: 'building',
  pages: [
    {
      name: t('Political Properties', 'العقار السياسي'),
      url: siteUrl('political-properties'),
      subpages: [
        { name: t('By politician', 'حسب السياسي'), url: siteUrl('political-properties/politicians') },
        { name: t('By political force', 'حسب القوة السياسية'), url: siteUrl('political-properties/parties') },
        { name: t('By caza', 'حسب القضاء'), url: siteUrl('political-properties/cazas') },
      ],
    },
    {
      name: t('Rented Buildings', 'المباني المستأجرة'),
      url: siteUrl('rented-buildings'),
      subpages: [
        { name: t('Map of rented buildings', 'خريطة المباني المستأجرة'), url: siteUrl('rented-buildings#s/map') },
        { name: t('All rented buildings', 'كل المباني المستأجرة'), url: siteUrl('rented-buildings#s/explore') },
      ],
    },
    {
      name: t('Foreign Ownership', 'تملّك الأجانب'),
      url: siteUrl('foreign-ownership'),
      subpages: [
        { name: t('Charts', 'الرسوم البيانية'), url: siteUrl('foreign-ownership#s/charts') },
        { name: t('Foreign ownership by caza', 'تملّك الأجانب حسب القضاء'), url: siteUrl('foreign-ownership#s/geo') },
        { name: t('Foreign-ownership table', 'جدول تملّك الأجانب'), url: siteUrl('foreign-ownership#s/explore') },
      ],
    },
    {
      name: t("Banks' Real Estate", 'عقارات المصارف'),
      url: siteUrl('bank-properties'),
      subpages: [
        { name: t("Banks' real-estate map", 'خريطة عقارات المصارف'), url: siteUrl('bank-properties#s/map') },
        { name: t("Banks' properties table", 'جدول عقارات المصارف'), url: siteUrl('bank-properties#s/explore') },
        { name: t('Top entities & figures', 'أبرز الجهات والأرقام'), url: siteUrl('bank-properties#s/blocks') },
      ],
    },
  ],
};
