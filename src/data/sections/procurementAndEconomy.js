import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const procurementAndEconomy = {
  name: t('Procurement & Economy', 'الشراء العام والاقتصاد'),
  icon: 'document',
  pages: [
    {
      name: t('Administrations Directory', 'دليل الإدارات العامة'),
      url: siteUrl('administrations'),
      subpages: [],
    },
    {
      name: t('Commercial Register', 'السجل التجاري'),
      url: siteUrl('shinmimlam'),
      subpages: [{ name: t('Table view', 'العرض الجدولي'), url: siteUrl('shinmimlam/2') }],
    },
    {
      name: t('Public Contracts', 'عقود الإدارات'),
      url: siteUrl('contractors'),
      subpages: [
        { name: t('Top entities & figures', 'أبرز الجهات والأرقام'), url: siteUrl('contractors#s/blocks') },
        { name: t('Search the contracts', 'ابحث في العقود'), url: siteUrl('contractors#s/explore') },
        { name: t('Contract value by administration', 'قيمة العقود حسب الإدارة'), url: siteUrl('contractors#s/c0') },
        { name: t('Contract value by service type', 'قيمة العقود حسب نوع الخدمة'), url: siteUrl('contractors#s/c1') },
        { name: t('Contract count by contract type', 'عدد العقود حسب نوع العقد'), url: siteUrl('contractors#s/c2') },
        { name: t('Contract value by funding source', 'قيمة العقود حسب مصدر التمويل'), url: siteUrl('contractors#s/c3') },
      ],
    },
    {
      name: t('Company Registration', 'تسجيل الشركات'),
      url: siteUrl('companies-registration'),
      subpages: [
        { name: t('Charts', 'الرسوم البيانية'), url: siteUrl('companies-registration#s/charts') },
        { name: t('Commercial-registry map', 'خريطة أقلام السجل التجاري'), url: siteUrl('companies-registration#s/geo') },
        {
          name: t('Registered companies by legal type', 'الشركات المسجّلة حسب الشكل القانوني'),
          url: siteUrl('companies-registration#s/explore'),
        },
        {
          name: t('Registrations by commercial registry (regions)', 'التسجيلات حسب قلم السجل التجاري (المناطق)'),
          url: siteUrl('companies-registration#s/records'),
        },
      ],
    },
    {
      name: t('Customs & Trade', 'الجمارك والتجارة'),
      url: siteUrl('customs'),
      subpages: [
        { name: t('World trade map', 'خريطة العالم التجارية'), url: siteUrl('customs#s/map') },
        { name: t('Main partner countries', 'أهم الدول الشريكة'), url: siteUrl('customs#s/countries') },
        { name: t('Most valuable commodities', 'أكثر السلع قيمةً'), url: siteUrl('customs#s/items') },
        { name: t('Trend over the years', 'الاتجاه عبر السنوات'), url: siteUrl('customs#s/trend') },
        { name: t('Countries we barely trade with', 'دول خارج تجارتنا'), url: siteUrl('customs#s/none') },
      ],
    },
    {
      name: t('Real-Estate Stats', 'الإحصاءات العقارية'),
      url: siteUrl('real-estate'),
      subpages: [
        { name: t('Total Fees', 'إجمالي الرسوم'), url: siteUrl('real-estate#i/total-fees') },
        {
          name: t('Total Number of Properties', 'إجمالي عدد العقارات'),
          url: siteUrl('real-estate#i/total-number-of-properties'),
        },
        { name: t('Municipal Fees', 'الرسوم البلدية'), url: siteUrl('real-estate#i/municipal-fees') },
        { name: t('Total Stamp Fees', 'إجمالي رسوم الطابع'), url: siteUrl('real-estate#i/total-stamp-fees') },
        {
          name: t('Total Debts and Secured Loans Payment', 'إجمالي الديون وتسديد القروض المضمونة'),
          url: siteUrl('real-estate#i/total-debts-and-secured-loans-payment'),
        },
        {
          name: t('Total Transactions & Contracts', 'إجمالي المعاملات والعقود'),
          url: siteUrl('real-estate#i/total-transactions-contracts'),
        },
        {
          name: t('Total Amounts Subject to Fees in Sales Contracts', 'إجمالي المبالغ الخاضعة للرسوم في عقود البيع'),
          url: siteUrl('real-estate#i/total-amounts-subject-to-fees-in-sales-contracts'),
        },
      ],
    },
  ],
};
