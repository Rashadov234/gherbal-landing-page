import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const localGovernance = {
  name: t('Local Governance & Population', 'الحوكمة المحلية والسكان'),
  icon: 'location',
  pages: [
    {
      name: t('Municipalities', 'منصة البلديات'),
      url: siteUrl('villages'),
      subpages: [],
    },
    {
      name: t('Civil Status', 'الأحوال الشخصية'),
      url: siteUrl('civil-status'),
      subpages: [
        { name: t('Civil-status map by caza', 'خريطة الأحوال الشخصية حسب القضاء'), url: siteUrl('civil-status#s/geo') },
        { name: t('Births by year', 'الولادات حسب السنة'), url: siteUrl('civil-status#s/c0') },
        { name: t('Deaths by year', 'الوفيات حسب السنة'), url: siteUrl('civil-status#s/c1') },
        { name: t('Marriages by year', 'الزيجات حسب السنة'), url: siteUrl('civil-status#s/c2') },
        { name: t('Divorces by year', 'حالات الطلاق حسب السنة'), url: siteUrl('civil-status#s/c3') },
        { name: t('Civil-status table', 'جدول الأحوال الشخصية'), url: siteUrl('civil-status#s/explore') },
      ],
    },
    {
      name: t('Elections', 'الانتخابات'),
      url: siteUrl('elections'),
      subpages: [
        {
          name: t('The results as they happened: ballot to seat', 'النتائج كما جرت: من الصندوق إلى المقعد'),
          url: siteUrl('elections#s/resultsx'),
        },
        { name: t('Every candidate', 'كل المرشحين'), url: siteUrl('elections#s/explore') },
        { name: t('Find your village', 'ابحثوا عن بلدتكم'), url: siteUrl('elections#s/records') },
        { name: t('Diaspora voting around the world', 'اقتراع المغتربين حول العالم'), url: siteUrl('elections#s/wmap') },
        { name: t('Diaspora voting: 2018 vs 2022', 'اقتراع المغتربين: 2018 مقابل 2022'), url: siteUrl('elections#s/b0') },
        { name: t('Results & turnout by district', 'النتائج ونسبة الاقتراع حسب الدائرة'), url: siteUrl('elections#s/b1') },
        { name: t('Registered voters by caza', 'الناخبون المسجّلون حسب القضاء'), url: siteUrl('elections#s/geo') },
        { name: t('2018 vs 2022: candidacies', 'الترشيحات: 2018 مقابل 2022'), url: siteUrl('elections#s/c0') },
        { name: t('Turnout: registered vs voters', 'نسبة الاقتراع: المسجّلون مقابل المقترعين'), url: siteUrl('elections#s/c1') },
        { name: t('Candidates by sect', 'المرشحون حسب الطائفة'), url: siteUrl('elections#s/c2') },
        { name: t('Candidates by gender', 'المرشحون حسب الجنس'), url: siteUrl('elections#s/c3') },
        { name: t('Candidates by district', 'المرشحون حسب الدائرة'), url: siteUrl('elections#s/c4') },
        { name: t('Preferential votes by district', 'الأصوات التفضيلية حسب الدائرة'), url: siteUrl('elections#s/c5') },
        { name: t('Preferential votes by sect', 'الأصوات التفضيلية حسب الطائفة'), url: siteUrl('elections#s/c6') },
        { name: t('Preferential votes by candidate gender', 'الأصوات التفضيلية حسب جنس المرشح'), url: siteUrl('elections#s/c7') },
        { name: t('Ballots: valid, white, cancelled', 'أوراق الاقتراع: الصحيحة والبيضاء والملغاة'), url: siteUrl('elections#s/c8') },
      ],
    },
    {
      name: t('Detailed Election Results', 'نتائج انتخابية تفصيلية'),
      url: siteUrl('elections-details'),
      subpages: [],
    },
    {
      name: t('Prisons', 'السجون'),
      url: siteUrl('prisons'),
      subpages: [
        { name: t('Prison population by caza', 'عدد السجناء حسب القضاء'), url: siteUrl('prisons#s/geo') },
        { name: t('Prisons table', 'جدول السجون'), url: siteUrl('prisons#s/explore') },
        { name: t('Top entities & figures', 'أبرز الجهات والأرقام'), url: siteUrl('prisons#s/blocks') },
      ],
    },
  ],
};
