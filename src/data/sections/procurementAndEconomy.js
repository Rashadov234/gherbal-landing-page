import { siteUrl } from '../site.js';

export const procurementAndEconomy = {
  name: 'Procurement & Economy',
  icon: 'document',
  pages: [
    {
      name: 'Administrations Directory',
      url: siteUrl('administrations'),
      subpages: [],
    },
    {
      name: 'Commercial Register',
      url: siteUrl('shinmimlam'),
      subpages: [{ name: 'Table view', url: siteUrl('shinmimlam/2') }],
    },
    {
      name: 'Public Contracts',
      url: siteUrl('contractors'),
      subpages: [
        { name: 'Top entities & figures', url: siteUrl('contractors#s/blocks') },
        { name: 'Search the contracts', url: siteUrl('contractors#s/explore') },
        { name: 'Contract value by administration', url: siteUrl('contractors#s/c0') },
        { name: 'Contract value by service type', url: siteUrl('contractors#s/c1') },
        { name: 'Contract count by contract type', url: siteUrl('contractors#s/c2') },
        { name: 'Contract value by funding source', url: siteUrl('contractors#s/c3') },
      ],
    },
    {
      name: 'Company Registration',
      url: siteUrl('companies-registration'),
      subpages: [
        { name: 'Charts', url: siteUrl('companies-registration#s/charts') },
        { name: 'Commercial-registry map', url: siteUrl('companies-registration#s/geo') },
        {
          name: 'Registered companies by legal type',
          url: siteUrl('companies-registration#s/explore'),
        },
        {
          name: 'Registrations by commercial registry (regions)',
          url: siteUrl('companies-registration#s/records'),
        },
      ],
    },
    {
      name: 'Customs & Trade',
      url: siteUrl('customs'),
      subpages: [
        { name: 'World trade map', url: siteUrl('customs#s/map') },
        { name: 'Main partner countries', url: siteUrl('customs#s/countries') },
        { name: 'Most valuable commodities', url: siteUrl('customs#s/items') },
        { name: 'Trend over the years', url: siteUrl('customs#s/trend') },
        { name: 'Countries we barely trade with', url: siteUrl('customs#s/none') },
      ],
    },
    {
      name: 'Real-Estate Stats',
      url: siteUrl('real-estate'),
      subpages: [
        { name: 'Total Fees', url: siteUrl('real-estate#i/total-fees') },
        {
          name: 'Total Number of Properties',
          url: siteUrl('real-estate#i/total-number-of-properties'),
        },
        { name: 'Municipal Fees', url: siteUrl('real-estate#i/municipal-fees') },
        { name: 'Total Stamp Fees', url: siteUrl('real-estate#i/total-stamp-fees') },
        {
          name: 'Total Debts and Secured Loans Payment',
          url: siteUrl('real-estate#i/total-debts-and-secured-loans-payment'),
        },
        {
          name: 'Total Transactions & Contracts',
          url: siteUrl('real-estate#i/total-transactions-contracts'),
        },
        {
          name: 'Total Amounts Subject to Fees in Sales Contracts',
          url: siteUrl('real-estate#i/total-amounts-subject-to-fees-in-sales-contracts'),
        },
      ],
    },
  ],
};
