import { LANG, t } from '../i18n.js';
import { siteUrl } from './site.js';

/**
 * Pictures that take turns in the banner, in the same order as on elgherbal.org.
 * Each picture has an English and an Arabic version in public/images/hero:
 * <slug>-en.jpg and <slug>-ar.jpg. The page shows the one for its language.
 */
function slide(slug, name, url = siteUrl(slug)) {
  return { name, url, image: `/images/hero/${slug}-${LANG}.jpg` };
}

export const heroSlides = [
  slide('civil-status', t('Civil Status', 'الأحوال الشخصية')),
  slide('elections', t('Elections', 'الانتخابات')),
  slide('political-properties', t('Political Properties', 'العقار السياسي')),
  slide('foreign-ownership', t('Foreign Ownership', 'تملّك الأجانب')),
  slide('contractors', t('Public Contracts', 'عقود الإدارات')),
  slide('banks', t('Bank Ownership', 'ملكية المصارف')),
  slide('mof-indicators', t('MoF Indicators', 'مؤشرات وزارة المالية')),
  slide('bdl-indicators', t('BDL Indicators', 'مؤشرات مصرف لبنان')),
  slide('administrations', t('Administrations Directory', 'دليل الإدارات العامة')),
  slide('grains', t('Grains: Articles', 'قمح: مقالات')),
  slide('monaqasa', t('Monaqasa', 'مناقصة'), `https://www.monaqasa.org/${LANG}`),
];
