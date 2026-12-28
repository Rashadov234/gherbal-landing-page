import { siteUrl } from '../site.js';

export const publicFinance = {
  name: 'Public Finance',
  icon: 'chart',
  pages: [
    {
      name: 'State Budget',
      url: siteUrl('state-budget'),
      subpages: [
        { name: 'The budget tree', url: siteUrl('state-budget#s/budgetTree') },
        { name: 'Spending over the years', url: siteUrl('state-budget#s/byYear') },
        { name: 'Charts', url: siteUrl('state-budget#s/charts') },
        { name: 'Top entities & figures', url: siteUrl('state-budget#s/blocks') },
      ],
    },
    {
      name: 'International Loans & Grants',
      url: siteUrl('loans-grants'),
      subpages: [
        { name: 'Charts', url: siteUrl('loans-grants#s/charts') },
        { name: 'All agreements', url: siteUrl('loans-grants#s/explore') },
      ],
    },
    {
      name: 'Treasury Advances',
      url: siteUrl('treasury-advances'),
      subpages: [
        { name: 'By year', url: siteUrl('treasury-advances#s/byYear') },
        { name: 'Administrations', url: siteUrl('treasury-advances#s/explore') },
        { name: 'Recipients', url: siteUrl('treasury-advances#s/table') },
        { name: 'All operations', url: siteUrl('treasury-advances#s/records') },
      ],
    },
    {
      name: 'Credit Transfers',
      url: siteUrl('transfer-of-credits'),
      subpages: [
        { name: 'By year', url: siteUrl('transfer-of-credits#s/byYear') },
        { name: 'Administrations', url: siteUrl('transfer-of-credits#s/explore') },
        { name: 'Recipients', url: siteUrl('transfer-of-credits#s/table') },
        { name: 'All operations', url: siteUrl('transfer-of-credits#s/records') },
      ],
    },
    {
      name: 'MoF Indicators',
      url: siteUrl('mof-indicators'),
      subpages: [
        {
          name: 'Revenues Vs. Expenditures',
          url: siteUrl('mof-indicators#i/revenues-vs-expenditures'),
        },
        {
          name: 'Revenues (Tax vs. Non-Tax)',
          url: siteUrl('mof-indicators#i/revenues-tax-vs-non-tax'),
        },
        {
          name: 'Tax Revenues Composition',
          url: siteUrl('mof-indicators#i/tax-revenues-composition'),
        },
        {
          name: 'Income Tax Revenues Composition',
          url: siteUrl('mof-indicators#i/income-tax-revenues-composition'),
        },
        {
          name: 'Non-Tax Revenues Composition',
          url: siteUrl('mof-indicators#i/non-tax-revenues-composition'),
        },
        {
          name: 'Resources Vs. Withdrawals',
          url: siteUrl('mof-indicators#i/resources-vs-withdrawals'),
        },
        {
          name: 'Resources Decomposition',
          url: siteUrl('mof-indicators#i/resources-decomposition'),
        },
        {
          name: 'Income from Public Institutions and Government Properties Composition',
          url: siteUrl(
            'mof-indicators#i/income-from-public-institutions-and-government-properties-composition',
          ),
        },
        {
          name: 'Withdrawals Decomposition',
          url: siteUrl('mof-indicators#i/withdrawals-decomposition'),
        },
        {
          name: 'Expenditure Composition (without Debt)',
          url: siteUrl('mof-indicators#i/expenditure-composition-without-debt'),
        },
        {
          name: 'Interest Payments Decomposition',
          url: siteUrl('mof-indicators#i/interest-payments-decomposition'),
        },
        { name: 'Total Deficit/Surplus', url: siteUrl('mof-indicators#i/total-deficit-surplus') },
        { name: 'Fuel Imports', url: siteUrl('mof-indicators#i/fuel-imports') },
        { name: 'Total Debt Composition', url: siteUrl('mof-indicators#i/total-debt-composition') },
        {
          name: 'Gross and Net Public Debt as Percentage of GDP',
          url: siteUrl('mof-indicators#i/gross-and-net-public-debt-as-percentage-of-gdp'),
        },
        {
          name: 'Composition of Domestic Debt',
          url: siteUrl('mof-indicators#i/composition-of-domestic-debt'),
        },
        {
          name: 'Foreign Currency Debt Composition',
          url: siteUrl('mof-indicators#i/foreign-currency-debt-composition'),
        },
      ],
    },
    {
      name: 'Public-Sector Staffing',
      url: siteUrl('public-sector-staff'),
      subpages: [
        { name: 'Charts', url: siteUrl('public-sector-staff#s/charts') },
        {
          name: 'Irregular appointments after August 2017',
          url: siteUrl('public-sector-staff#s/b0'),
        },
        {
          name: 'Ministry of Finance: staff and what they cost',
          url: siteUrl('public-sector-staff#s/b1'),
        },
        {
          name: 'Civil Servants’ Cooperative: members by administration',
          url: siteUrl('public-sector-staff#s/b2'),
        },
        {
          name: 'Social Security Fund: contract workers in each administration',
          url: siteUrl('public-sector-staff#s/b3'),
        },
        {
          name: 'Central Inspection: appointments after August 2017',
          url: siteUrl('public-sector-staff#s/b4'),
        },
      ],
    },
    {
      name: 'BDL Indicators',
      url: siteUrl('bdl-indicators'),
      subpages: [
        {
          name: 'Deposits in Lebanese Commercial Banks',
          url: siteUrl('bdl-indicators#i/deposits-in-lebanese-commercial-banks'),
        },
        {
          name: 'Settled Cheques in Foreign Currencies',
          url: siteUrl('bdl-indicators#i/settled-cheques-in-foreign-currencies'),
        },
        {
          name: 'Settled Cheques in Lebanese Pounds',
          url: siteUrl('bdl-indicators#i/settled-cheques-in-lebanese-pounds'),
        },
        {
          name: 'Requests for Information at the Centrale de Risque',
          url: siteUrl('bdl-indicators#i/requests-for-information-at-the-centrale-de-risque'),
        },
        { name: 'Construction Permits', url: siteUrl('bdl-indicators#i/construction-permits') },
        { name: 'Cement Deliveries', url: siteUrl('bdl-indicators#i/cement-deliveries') },
        { name: 'Electricity Production', url: siteUrl('bdl-indicators#i/electricity-production') },
        { name: 'Customs', url: siteUrl('bdl-indicators#i/customs') },
        {
          name: 'Imports of Petroleum Derivatives',
          url: siteUrl('bdl-indicators#i/imports-of-petroleum-derivatives'),
        },
        {
          name: 'Flow of Freights at Port of Beirut',
          url: siteUrl('bdl-indicators#i/flow-of-freights-at-port-of-beirut'),
        },
        {
          name: 'Flow of Passengers at Beirut International Airport',
          url: siteUrl('bdl-indicators#i/flow-of-passengers-at-beirut-international-airport'),
        },
        { name: 'Gold', url: siteUrl('bdl-indicators#i/gold') },
        {
          name: 'Octane, Gas & Diesel Prices',
          url: siteUrl('bdl-indicators#i/octane-gas-diesel-prices'),
        },
        { name: 'Foreign Currencies', url: siteUrl('bdl-indicators#i/foreign-currencies') },
        { name: 'Assets', url: siteUrl('bdl-indicators#i/assets') },
        { name: 'Loans', url: siteUrl('bdl-indicators#i/loans') },
        { name: 'Deposits', url: siteUrl('bdl-indicators#i/deposits') },
        {
          name: 'Currency in Circulation Outside BDL',
          url: siteUrl('bdl-indicators#i/currency-in-circulation-outside-bdl'),
        },
        { name: 'Liabilities', url: siteUrl('bdl-indicators#i/liabilities') },
        {
          name: 'Foreign Currencies in BDL vs. LBP in circulation outside BDL',
          url: siteUrl(
            'bdl-indicators#i/foreign-currencies-in-bdl-vs-lbp-in-circulation-outside-bdl',
          ),
        },
        { name: 'Assets Vs. Liabilities', url: siteUrl('bdl-indicators#i/assets-vs-liabilities') },
      ],
    },
    {
      name: 'BDL Bi-Monthly Reports',
      url: siteUrl('bdl-bimonthly'),
      subpages: [
        { name: "Gold on BDL's balance sheet", url: siteUrl('bdl-bimonthly#s/c0') },
        { name: 'Gold vs foreign assets', url: siteUrl('bdl-bimonthly#s/c1') },
        { name: 'Currency in circulation outside BDL', url: siteUrl('bdl-bimonthly#s/c2') },
        { name: 'Valuation adjustment: the deferred losses', url: siteUrl('bdl-bimonthly#s/c3') },
        { name: 'Financial-sector deposits at BDL', url: siteUrl('bdl-bimonthly#s/c4') },
        { name: "Size of BDL's balance sheet", url: siteUrl('bdl-bimonthly#s/c5') },
        { name: 'All bulletins', url: siteUrl('bdl-bimonthly#s/records') },
      ],
    },
    {
      name: 'Bank Ownership',
      url: siteUrl('banks'),
      subpages: [
        { name: 'The banks', url: siteUrl('banks#s/explore') },
        { name: 'Full ownership register', url: siteUrl('banks#s/records') },
        { name: 'Top entities & figures', url: siteUrl('banks#s/blocks') },
      ],
    },
    {
      name: 'Financial Institutions',
      url: siteUrl('financial-institutions'),
      subpages: [
        { name: 'Exchange Institutions', url: siteUrl('financial-institutions#s/x0') },
        { name: 'Banks', url: siteUrl('financial-institutions#s/x1') },
        {
          name: 'Financial Intermediary Institutions',
          url: siteUrl('financial-institutions#s/x2'),
        },
        {
          name: 'Specialized Lending Entities (Comptoirs)',
          url: siteUrl('financial-institutions#s/x3'),
        },
        {
          name: 'Electronic Transfer of Cash Companies',
          url: siteUrl('financial-institutions#s/x4'),
        },
        { name: 'Financial Institutions', url: siteUrl('financial-institutions#s/x5') },
      ],
    },
    {
      name: 'Court of Audit Report on Treasury Advances',
      url: siteUrl('court-of-audit'),
      subpages: [
        { name: 'Advances insights', url: siteUrl('court-of-audit#s/charts') },
        { name: 'Court of Audit decisions', url: siteUrl('court-of-audit#s/explore') },
        { name: 'Recipients', url: siteUrl('court-of-audit#s/table') },
        { name: 'Most outstanding unpaid debt', url: siteUrl('court-of-audit#s/b0') },
        { name: 'Most frequent recipients', url: siteUrl('court-of-audit#s/b1') },
      ],
    },
    {
      name: 'Lira Exchange Rate',
      url: siteUrl('lira'),
      subpages: [],
    },
    {
      name: 'Bank Accounts',
      url: siteUrl('bank-accounts'),
      subpages: [
        { name: 'Number of accounts', url: siteUrl('bank-accounts#s/c0') },
        { name: 'Value of accounts in LBP', url: siteUrl('bank-accounts#s/c1') },
        { name: 'Value of accounts in foreign currencies', url: siteUrl('bank-accounts#s/c2') },
        { name: 'Accounts by bracket', url: siteUrl('bank-accounts#s/c3') },
        { name: 'Brackets across the years', url: siteUrl('bank-accounts#s/b0') },
      ],
    },
  ],
};
