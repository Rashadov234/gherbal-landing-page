import { t } from '../../i18n.js';
import { siteUrl } from '../site.js';

export const publicFinance = {
  name: t('Public Finance', 'المالية العامة'),
  icon: 'chart',
  pages: [
    {
      name: t('State Budget', 'الموازنة العامة'),
      url: siteUrl('state-budget'),
      subpages: [
        { name: t('The budget tree', 'شجرة الموازنة'), url: siteUrl('state-budget#s/budgetTree') },
        { name: t('Spending over the years', 'الإنفاق عبر السنوات'), url: siteUrl('state-budget#s/byYear') },
        { name: t('Charts', 'الرسوم البيانية'), url: siteUrl('state-budget#s/charts') },
        { name: t('Top entities & figures', 'أبرز الجهات والأرقام'), url: siteUrl('state-budget#s/blocks') },
      ],
    },
    {
      name: t('International Loans & Grants', 'القروض والمنح الدولية'),
      url: siteUrl('loans-grants'),
      subpages: [
        { name: t('Charts', 'الرسوم البيانية'), url: siteUrl('loans-grants#s/charts') },
        { name: t('All agreements', 'كل الاتفاقيات'), url: siteUrl('loans-grants#s/explore') },
      ],
    },
    {
      name: t('Treasury Advances', 'سلف الخزينة'),
      url: siteUrl('treasury-advances'),
      subpages: [
        { name: t('By year', 'حسب السنة'), url: siteUrl('treasury-advances#s/byYear') },
        { name: t('Administrations', 'الإدارات'), url: siteUrl('treasury-advances#s/explore') },
        { name: t('Recipients', 'الجهات المستفيدة'), url: siteUrl('treasury-advances#s/table') },
        { name: t('All operations', 'كل العمليات'), url: siteUrl('treasury-advances#s/records') },
      ],
    },
    {
      name: t('Credit Transfers', 'نقل الاعتمادات'),
      url: siteUrl('transfer-of-credits'),
      subpages: [
        { name: t('By year', 'حسب السنة'), url: siteUrl('transfer-of-credits#s/byYear') },
        { name: t('Administrations', 'الإدارات'), url: siteUrl('transfer-of-credits#s/explore') },
        { name: t('Recipients', 'الجهات المستفيدة'), url: siteUrl('transfer-of-credits#s/table') },
        { name: t('All operations', 'كل العمليات'), url: siteUrl('transfer-of-credits#s/records') },
      ],
    },
    {
      name: t('MoF Indicators', 'مؤشرات وزارة المالية'),
      url: siteUrl('mof-indicators'),
      subpages: [
        {
          name: t('Revenues Vs. Expenditures', 'الإيرادات مقابل النفقات'),
          url: siteUrl('mof-indicators#i/revenues-vs-expenditures'),
        },
        {
          name: t('Revenues (Tax vs. Non-Tax)', 'الإيرادات (الضريبية مقابل غير الضريبية)'),
          url: siteUrl('mof-indicators#i/revenues-tax-vs-non-tax'),
        },
        {
          name: t('Tax Revenues Composition', 'تركيبة الإيرادات الضريبية'),
          url: siteUrl('mof-indicators#i/tax-revenues-composition'),
        },
        {
          name: t('Income Tax Revenues Composition', 'تركيبة إيرادات ضريبة الدخل'),
          url: siteUrl('mof-indicators#i/income-tax-revenues-composition'),
        },
        {
          name: t('Non-Tax Revenues Composition', 'تركيبة الإيرادات غير الضريبية'),
          url: siteUrl('mof-indicators#i/non-tax-revenues-composition'),
        },
        {
          name: t('Resources Vs. Withdrawals', 'الموارد مقابل السحوبات'),
          url: siteUrl('mof-indicators#i/resources-vs-withdrawals'),
        },
        {
          name: t('Resources Decomposition', 'تفصيل الموارد'),
          url: siteUrl('mof-indicators#i/resources-decomposition'),
        },
        {
          name: t('Income from Public Institutions and Government Properties Composition', 'تركيبة الإيرادات من المؤسسات العامة وأملاك الدولة'),
          url: siteUrl(
            'mof-indicators#i/income-from-public-institutions-and-government-properties-composition',
          ),
        },
        {
          name: t('Withdrawals Decomposition', 'تفصيل السحوبات'),
          url: siteUrl('mof-indicators#i/withdrawals-decomposition'),
        },
        {
          name: t('Expenditure Composition (without Debt)', 'تركيبة النفقات (من دون خدمة الدين)'),
          url: siteUrl('mof-indicators#i/expenditure-composition-without-debt'),
        },
        {
          name: t('Interest Payments Decomposition', 'تفصيل مدفوعات الفوائد'),
          url: siteUrl('mof-indicators#i/interest-payments-decomposition'),
        },
        { name: t('Total Deficit/Surplus', 'إجمالي العجز/الفائض'), url: siteUrl('mof-indicators#i/total-deficit-surplus') },
        { name: t('Fuel Imports', 'استيراد المحروقات'), url: siteUrl('mof-indicators#i/fuel-imports') },
        { name: t('Total Debt Composition', 'تركيبة إجمالي الدين'), url: siteUrl('mof-indicators#i/total-debt-composition') },
        {
          name: t('Gross and Net Public Debt as Percentage of GDP', 'الدين العام الإجمالي والصافي كنسبة من الناتج المحلي'),
          url: siteUrl('mof-indicators#i/gross-and-net-public-debt-as-percentage-of-gdp'),
        },
        {
          name: t('Composition of Domestic Debt', 'تركيبة الدين المحلي'),
          url: siteUrl('mof-indicators#i/composition-of-domestic-debt'),
        },
        {
          name: t('Foreign Currency Debt Composition', 'تركيبة الدين بالعملات الأجنبية'),
          url: siteUrl('mof-indicators#i/foreign-currency-debt-composition'),
        },
      ],
    },
    {
      name: t('Public-Sector Staffing', 'عدد موظفي القطاع العام'),
      url: siteUrl('public-sector-staff'),
      subpages: [
        { name: t('Charts', 'الرسوم البيانية'), url: siteUrl('public-sector-staff#s/charts') },
        {
          name: t('Irregular appointments after August 2017', 'التوظيف المخالف بعد آب 2017'),
          url: siteUrl('public-sector-staff#s/b0'),
        },
        {
          name: t('Ministry of Finance: staff and what they cost', 'وزارة المالية: الموظفون وكلفتهم'),
          url: siteUrl('public-sector-staff#s/b1'),
        },
        {
          name: t('Civil Servants’ Cooperative: members by administration', 'تعاونية موظفي الدولة: المنتسبون حسب الإدارة'),
          url: siteUrl('public-sector-staff#s/b2'),
        },
        {
          name: t('Social Security Fund: contract workers in each administration', 'الضمان الاجتماعي: المتعاقدون في كل إدارة'),
          url: siteUrl('public-sector-staff#s/b3'),
        },
        {
          name: t('Central Inspection: appointments after August 2017', 'التفتيش المركزي: التوظيف بعد آب 2017'),
          url: siteUrl('public-sector-staff#s/b4'),
        },
      ],
    },
    {
      name: t('BDL Indicators', 'مؤشرات مصرف لبنان'),
      url: siteUrl('bdl-indicators'),
      subpages: [
        {
          name: t('Deposits in Lebanese Commercial Banks', 'الودائع في المصارف التجارية اللبنانية'),
          url: siteUrl('bdl-indicators#i/deposits-in-lebanese-commercial-banks'),
        },
        {
          name: t('Settled Cheques in Foreign Currencies', 'الشيكات المتقاصّة بالعملات الأجنبية'),
          url: siteUrl('bdl-indicators#i/settled-cheques-in-foreign-currencies'),
        },
        {
          name: t('Settled Cheques in Lebanese Pounds', 'الشيكات المتقاصّة بالليرة اللبنانية'),
          url: siteUrl('bdl-indicators#i/settled-cheques-in-lebanese-pounds'),
        },
        {
          name: t('Requests for Information at the Centrale de Risque', 'طلبات المعلومات لدى مركزية المخاطر'),
          url: siteUrl('bdl-indicators#i/requests-for-information-at-the-centrale-de-risque'),
        },
        { name: t('Construction Permits', 'رخص البناء'), url: siteUrl('bdl-indicators#i/construction-permits') },
        { name: t('Cement Deliveries', 'تسليمات الإسمنت'), url: siteUrl('bdl-indicators#i/cement-deliveries') },
        { name: t('Electricity Production', 'إنتاج الكهرباء'), url: siteUrl('bdl-indicators#i/electricity-production') },
        { name: t('Customs', 'الجمارك'), url: siteUrl('bdl-indicators#i/customs') },
        {
          name: t('Imports of Petroleum Derivatives', 'استيراد المشتقات النفطية'),
          url: siteUrl('bdl-indicators#i/imports-of-petroleum-derivatives'),
        },
        {
          name: t('Flow of Freights at Port of Beirut', 'حركة البضائع في مرفأ بيروت'),
          url: siteUrl('bdl-indicators#i/flow-of-freights-at-port-of-beirut'),
        },
        {
          name: t('Flow of Passengers at Beirut International Airport', 'حركة الركاب في مطار بيروت الدولي'),
          url: siteUrl('bdl-indicators#i/flow-of-passengers-at-beirut-international-airport'),
        },
        { name: t('Gold', 'الذهب'), url: siteUrl('bdl-indicators#i/gold') },
        {
          name: t('Octane, Gas & Diesel Prices', 'أسعار البنزين والغاز والمازوت'),
          url: siteUrl('bdl-indicators#i/octane-gas-diesel-prices'),
        },
        { name: t('Foreign Currencies', 'العملات الأجنبية'), url: siteUrl('bdl-indicators#i/foreign-currencies') },
        { name: t('Assets', 'الموجودات'), url: siteUrl('bdl-indicators#i/assets') },
        { name: t('Loans', 'القروض'), url: siteUrl('bdl-indicators#i/loans') },
        { name: t('Deposits', 'الودائع'), url: siteUrl('bdl-indicators#i/deposits') },
        {
          name: t('Currency in Circulation Outside BDL', 'العملة المتداولة خارج مصرف لبنان'),
          url: siteUrl('bdl-indicators#i/currency-in-circulation-outside-bdl'),
        },
        { name: t('Liabilities', 'المطلوبات'), url: siteUrl('bdl-indicators#i/liabilities') },
        {
          name: t('Foreign Currencies in BDL vs. LBP in circulation outside BDL', 'العملات الأجنبية لدى مصرف لبنان مقابل الليرة المتداولة خارجه'),
          url: siteUrl(
            'bdl-indicators#i/foreign-currencies-in-bdl-vs-lbp-in-circulation-outside-bdl',
          ),
        },
        { name: t('Assets Vs. Liabilities', 'الموجودات مقابل المطلوبات'), url: siteUrl('bdl-indicators#i/assets-vs-liabilities') },
      ],
    },
    {
      name: t('BDL Bi-Monthly Reports', 'تقارير مصرف لبنان نصف الشهرية'),
      url: siteUrl('bdl-bimonthly'),
      subpages: [
        { name: t("Gold on BDL's balance sheet", 'قيمة الذهب في ميزانية مصرف لبنان'), url: siteUrl('bdl-bimonthly#s/c0') },
        { name: t('Gold vs foreign assets', 'الذهب مقابل الأصول الأجنبية'), url: siteUrl('bdl-bimonthly#s/c1') },
        { name: t('Currency in circulation outside BDL', 'العملة المتداولة خارج مصرف لبنان'), url: siteUrl('bdl-bimonthly#s/c2') },
        { name: t('Valuation adjustment: the deferred losses', 'حساب فروقات التقييم: الخسائر المؤجّلة'), url: siteUrl('bdl-bimonthly#s/c3') },
        { name: t('Financial-sector deposits at BDL', 'ودائع القطاع المالي لدى المركزي'), url: siteUrl('bdl-bimonthly#s/c4') },
        { name: t("Size of BDL's balance sheet", 'حجم ميزانية مصرف لبنان'), url: siteUrl('bdl-bimonthly#s/c5') },
        { name: t('All bulletins', 'كل النشرات'), url: siteUrl('bdl-bimonthly#s/records') },
      ],
    },
    {
      name: t('Bank Ownership', 'ملكية المصارف'),
      url: siteUrl('banks'),
      subpages: [
        { name: t('The banks', 'المصارف'), url: siteUrl('banks#s/explore') },
        { name: t('Full ownership register', 'سجل الملكية الكامل'), url: siteUrl('banks#s/records') },
        { name: t('Top entities & figures', 'أبرز الجهات والأرقام'), url: siteUrl('banks#s/blocks') },
      ],
    },
    {
      name: t('Financial Institutions', 'المؤسسات المالية'),
      url: siteUrl('financial-institutions'),
      subpages: [
        { name: t('Exchange Institutions', 'مؤسسات الصرافة'), url: siteUrl('financial-institutions#s/x0') },
        { name: t('Banks', 'المصارف'), url: siteUrl('financial-institutions#s/x1') },
        {
          name: t('Financial Intermediary Institutions', 'مؤسسات الوساطة المالية'),
          url: siteUrl('financial-institutions#s/x2'),
        },
        {
          name: t('Specialized Lending Entities (Comptoirs)', 'مؤسسات الإقراض المتخصصة (الكونتوارات)'),
          url: siteUrl('financial-institutions#s/x3'),
        },
        {
          name: t('Electronic Transfer of Cash Companies', 'شركات التحويل الإلكتروني للأموال'),
          url: siteUrl('financial-institutions#s/x4'),
        },
        { name: t('Financial Institutions', 'المؤسسات المالية'), url: siteUrl('financial-institutions#s/x5') },
      ],
    },
    {
      name: t('Court of Audit Report on Treasury Advances', 'تقرير ديوان المحاسبة حول سلف الخزينة'),
      url: siteUrl('court-of-audit'),
      subpages: [
        { name: t('Advances insights', 'قراءات في السلف'), url: siteUrl('court-of-audit#s/charts') },
        { name: t('Court of Audit decisions', 'قرارات ديوان المحاسبة'), url: siteUrl('court-of-audit#s/explore') },
        { name: t('Recipients', 'الجهات المستفيدة'), url: siteUrl('court-of-audit#s/table') },
        { name: t('Most outstanding unpaid debt', 'أكثر الجهات دَيناً غير مسدَّد'), url: siteUrl('court-of-audit#s/b0') },
        { name: t('Most frequent recipients', 'أكثر الجهات تلقّياً للسلف'), url: siteUrl('court-of-audit#s/b1') },
      ],
    },
    {
      name: t('Lira Exchange Rate', 'سعر صرف الليرة'),
      url: siteUrl('lira'),
      subpages: [],
    },
    {
      name: t('Bank Accounts', 'حسابات المصارف'),
      url: siteUrl('bank-accounts'),
      subpages: [
        { name: t('Number of accounts', 'عدد الحسابات'), url: siteUrl('bank-accounts#s/c0') },
        { name: t('Value of accounts in LBP', 'قيمة الحسابات بالليرة اللبنانية'), url: siteUrl('bank-accounts#s/c1') },
        { name: t('Value of accounts in foreign currencies', 'قيمة الحسابات بالعملات الأجنبية'), url: siteUrl('bank-accounts#s/c2') },
        { name: t('Accounts by bracket', 'الحسابات حسب الشريحة'), url: siteUrl('bank-accounts#s/c3') },
        { name: t('Brackets across the years', 'جدول الشرائح عبر السنين'), url: siteUrl('bank-accounts#s/b0') },
      ],
    },
  ],
};
