import { t } from '../i18n.js';
import { siteUrl } from './site.js';

/** The five most visited pages, most visited first. */
export const mostRequestedPages = [
  {
    name: t('Commercial Register', 'السجل التجاري'),
    description: t('Companies, partners and agents, searchable by name', 'الشركات والشركاء والمفوّضون، مع البحث بالاسم'),
    url: siteUrl('shinmimlam'),
    image: '/images/commercial.jpg',
    color: 'var(--teal)',
  },
  {
    name: t('Political Properties', 'العقار السياسي'),
    description: t('Politicians’ property on the map, district by district', 'عقارات السياسيين على الخريطة، قضاءً قضاءً'),
    url: siteUrl('political-properties'),
    image: '/images/political.jpg',
    color: 'var(--purple)',
  },
  {
    name: t('Customs Duties on Imported Cars', 'رسوم الجمارك على السيارات المستوردة'),
    description: t('Work out a car’s duties before importing it', 'احسبوا رسوم السيارة قبل استيرادها'),
    url: siteUrl('dashboards/car-customs'),
    image: '/images/car-customs.jpg',
    color: 'var(--orange)',
  },
  {
    name: t('Lira Exchange Rate', 'سعر صرف الليرة'),
    description: t('The exchange rate day by day, as the market recorded it', 'سعر الصرف يوماً بيوم، كما سجّله السوق'),
    url: siteUrl('lira'),
    image: '/images/lira.jpg',
    color: 'var(--green)',
  },
  {
    name: t('Hotline', 'الخط الساخن'),
    description: t('Every request: its trail, answer and documents', 'كل طلب: مساره وجوابه ومستنداته'),
    url: siteUrl('hotline'),
    image: '/images/hotline.jpg',
    color: 'var(--red)',
  },
];
