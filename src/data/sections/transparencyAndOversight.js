import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const transparencyAndOversight = {
  name: t('Transparency & Oversight', 'الشفافية والرقابة'),
  icon: 'magnifier',
  pages: [
    {
      name: t('Legal Library', 'المكتبة القانونية'),
      url: siteUrl('library'),
      subpages: [],
    },
    {
      name: t('Hotline', 'الخط الساخن'),
      url: siteUrl('hotline'),
      subpages: [
        { name: t('Filter the requests', 'تصفية الطلبات'), url: siteUrl('hotline#s/explore') },
        { name: t('Requests & their trail', 'سجل الطلبات ومسارها'), url: siteUrl('hotline#s/reqfeed') },
        { name: t('Requests filed year by year', 'الطلبات المقدّمة سنة بعد سنة'), url: siteUrl('hotline#s/c0') },
        { name: t('Top administrations: received vs answered', 'أبرز الإدارات: الطلبات الواردة مقابل المُجاب عنها'), url: siteUrl('hotline#s/c1') },
        { name: t('Requests by topic', 'الطلبات حسب الموضوع'), url: siteUrl('hotline#s/c2') },
        { name: t('Outcomes: answered vs ignored', 'النتيجة: مُجاب عنها مقابل متجاهَلة'), url: siteUrl('hotline#s/c3') },
        { name: t('Average response time by administration', 'متوسط مدة الرد حسب الإدارة'), url: siteUrl('hotline#s/b0') },
        { name: t('How long did each reply take?', 'كم استغرق كل رد؟'), url: siteUrl('hotline#s/b1') },
        { name: t('Answer rate by administration', 'نسبة الرد حسب الإدارة'), url: siteUrl('hotline#s/b2') },
      ],
    },
    {
      name: t('Requests of Information', 'طلبات المعلومات'),
      url: siteUrl('requests'),
      subpages: [
        { name: t('All requests in a table', 'كل الطلبات في جدول'), url: siteUrl('requests/table') },
        { name: t('Map of municipalities', 'خريطة البلديات'), url: siteUrl('requests/map') },
      ],
    },
    {
      name: t('Gherbal in the Courts', 'مراجعات غربال أمام القضاء'),
      url: siteUrl('gherbal-in-courts'),
      subpages: [
        {
          name: t('What did these rulings give us?', 'ماذا أعطتنا هذه الأحكام؟'),
          url: siteUrl('gherbal-in-courts#s/courtsGains'),
        },
        { name: t('The challenges, in time', 'المراجعات عبر الزمن'), url: siteUrl('gherbal-in-courts#s/courtsTimeline') },
        { name: t('The full record', 'السجل الكامل'), url: siteUrl('gherbal-in-courts#s/explore') },
      ],
    },
    {
      name: t('Parliament Observatory', 'مرصد عمل البرلمان'),
      url: siteUrl('parliament-observatory'),
      subpages: [
        { name: t('Representatives by bloc', 'النواب حسب الكتلة'), url: siteUrl('parliament-observatory#s/explore') },
        { name: t('Activity log', 'سجل النشاط'), url: siteUrl('parliament-observatory#s/records') },
        { name: t('Others', 'آخرون'), url: siteUrl('parliament-observatory#s/x0') },
        { name: t('Future Movement', 'تيار المستقبل'), url: siteUrl('parliament-observatory#s/x1') },
        { name: t('Free Patriotic Movement', 'التيار الوطني الحر'), url: siteUrl('parliament-observatory#s/x2') },
        { name: t('Lebanese Forces', 'القوات اللبنانية'), url: siteUrl('parliament-observatory#s/x3') },
        { name: t('Hizbullah', 'حزب الله'), url: siteUrl('parliament-observatory#s/x4') },
        { name: t('Amal Movement', 'حركة أمل'), url: siteUrl('parliament-observatory#s/x5') },
        { name: t('Progressive Socialist Party', 'الحزب التقدمي الاشتراكي'), url: siteUrl('parliament-observatory#s/x6') },
        { name: t('Change MPs', 'نواب التغيير'), url: siteUrl('parliament-observatory#s/x7') },
        { name: t('Kataeb', 'الكتائب'), url: siteUrl('parliament-observatory#s/x8') },
        { name: t('Marada Movement', 'تيار المردة'), url: siteUrl('parliament-observatory#s/x9') },
        { name: t('Syrian Social National Party', 'الحزب السوري القومي الاجتماعي'), url: siteUrl('parliament-observatory#s/x10') },
        { name: t('Zahle MPs Bloc', 'كتلة نواب زحلة'), url: siteUrl('parliament-observatory#s/x11') },
        { name: t('Tashnaq', 'الطاشناق'), url: siteUrl('parliament-observatory#s/x12') },
        { name: t('Baath Party', 'حزب البعث'), url: siteUrl('parliament-observatory#s/x13') },
        { name: t('Popular Bloc', 'الكتلة الشعبية'), url: siteUrl('parliament-observatory#s/x14') },
      ],
    },
    {
      name: t('Big Data Dashboards', 'لوحات البيانات الضخمة'),
      url: siteUrl('dashboards'),
      subpages: [
        {
          name: t('Court experts, bankruptcy trustees and settlement supervisors', 'جدول الخبراء ووكلاء التفليسة ومراقبي الصلح الاحتياطي'),
          url: siteUrl('dashboards/experts'),
        },
        { name: t('The Port of Beirut in numbers', 'ميناء بيروت بالأرقام'), url: siteUrl('dashboards/port') },
        {
          name: t('What the administrations told the Anti-Corruption Commission', 'ماذا أبلغت الإدارات الهيئة الوطنية لمكافحة الفساد؟'),
          url: siteUrl('dashboards/ATI'),
        },
        { name: t('Tripoli cracked buildings registry', 'سجلّ الأبنية المتصدّعة في طرابلس'), url: siteUrl('dashboards/1') },
        { name: t('Licensed tourism establishments registry', 'سجلّ المنشآت السياحية المرخّصة'), url: siteUrl('dashboards/2') },
        { name: t('BDL real-estate portfolio', 'المحفظة العقارية لمصرف لبنان'), url: siteUrl('dashboards/3') },
        {
          name: t('Commanders and chiefs of staff of the Lebanese Army', 'قادة الجيش اللبناني ورؤساء الأركان'),
          url: siteUrl('dashboards/4'),
        },
        { name: t('Customs duties on imported cars', 'رسوم الجمارك على السيارات المستوردة'), url: siteUrl('dashboards/car-customs') },
        {
          name: t('Quarries & crushers: environmental degradation cost orders', 'المقالع والكسارات: أوامر تحصيل كلفة التدهور البيئي'),
          url: siteUrl('dashboards/quarries'),
        },
        { name: t('Private generator subscription tariff', 'تسعيرة اشتراكات المولّدات الخاصة'), url: siteUrl('dashboards/generators') },
      ],
    },
  ],
};
