import { t } from '../i18n.js';
import { siteUrl } from './site.js';

/** Picture cards. A platform without a `url` is shown but cannot be clicked. */
export const platforms = [
  {
    name: t('Monaqasa', 'مناقصة'),
    description: t("Lebanon's public-procurement platform: bids, contracts and contractors.", 'منصّة الشراء العام في لبنان: المناقصات والعقود والمتعهّدون.'),
    url: 'https://monaqasa.org',
    image: '/images/monaqasa.jpg',
    color: 'var(--teal)',
  },
  {
    name: t('ElJaride', 'الجريدة'),
    description: t("Lebanon's Official Gazette, indexed and searchable: 827K+ decisions.", 'الجريدة الرسمية اللبنانية، مفهرسة وقابلة للبحث: أكثر من 827 ألف قرار.'),
    url: 'https://eljaride.org',
    image: '/images/eljaride.jpg',
    color: 'var(--orange)',
  },
  {
    name: t('Houkoumi', 'حكومي'),
    description: t('Your guide to all Lebanese government decisions.', 'دليلكم إلى كل قرارات الحكومة اللبنانية.'),
    url: 'https://houkoumi.org',
    image: '/images/houkoumi.jpg',
    color: 'var(--red)',
  },
  {
    name: t('Leb Aid Monitor', 'مرصد المساعدات إلى لبنان'),
    description: t('Tracking international aid flows into Lebanon.', 'تتبّع تدفّق المساعدات الدولية إلى لبنان.'),
    // Copied as it is on the current site. The double "m" may be a typo.
    url: 'https://lebaidmmonitor.org/',
    image: '/images/lebaid.jpg',
    color: 'var(--purple)',
  },
  {
    name: t('Gherbal Academy', 'أكاديمية غربال'),
    description: t("Gherbal's training arm for transparency and open data.", 'ذراع غربال التدريبية في الشفافية والبيانات المفتوحة.'),
    image: '/images/academy.jpg',
    color: 'var(--orange)',
    badge: t('Soon', 'قريباً'),
  },
];

/** Text cards under the platforms. */
export const collections = [
  {
    name: t('Lebanese politicians on X', 'السياسيون اللبنانيون على إكس'),
    description: t("A ready-made list of politicians' accounts. Follow it in one click.", 'قائمة جاهزة بحسابات السياسيين. تابعوها بنقرة واحدة.'),
    url: 'https://x.com/i/lists/1040201644498141184',
    linkText: t('Open the list', 'افتحوا القائمة'),
    color: 'var(--teal)',
  },
  {
    name: t('Adopted reform laws', 'القوانين الإصلاحية المُقرّة'),
    description: t('A folder collecting the texts of reform laws adopted in Lebanon.', 'مجلّد يجمع نصوص القوانين الإصلاحية التي أُقرّت في لبنان.'),
    url: 'https://drive.google.com/drive/folders/1f7G5wRef9gv28zCLE20nzDQSW1EyUGxi',
    linkText: t('Open the folder', 'افتحوا المجلّد'),
    color: 'var(--green)',
  },
  {
    name: t('Gherbal in the Courts', 'مراجعات غربال أمام القضاء'),
    description: t("The initiative's access-to-information challenges, with the full decision texts.", 'مراجعات المبادرة في قضايا الحق في الوصول إلى المعلومات، مع النصوص الكاملة للقرارات.'),
    url: siteUrl('gherbal-in-courts'),
    linkText: t('Read the decisions', 'اقرأوا القرارات'),
    color: 'var(--orange)',
  },
];
