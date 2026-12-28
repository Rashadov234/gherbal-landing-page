import { siteUrl } from '../site.js';

export const localGovernance = {
  name: 'Local Governance & Population',
  icon: 'location',
  pages: [
    {
      name: 'Municipalities',
      url: siteUrl('villages'),
      subpages: [],
    },
    {
      name: 'Civil Status',
      url: siteUrl('civil-status'),
      subpages: [
        { name: 'Civil-status map by caza', url: siteUrl('civil-status#s/geo') },
        { name: 'Births by year', url: siteUrl('civil-status#s/c0') },
        { name: 'Deaths by year', url: siteUrl('civil-status#s/c1') },
        { name: 'Marriages by year', url: siteUrl('civil-status#s/c2') },
        { name: 'Divorces by year', url: siteUrl('civil-status#s/c3') },
        { name: 'Civil-status table', url: siteUrl('civil-status#s/explore') },
      ],
    },
    {
      name: 'Elections',
      url: siteUrl('elections'),
      subpages: [
        {
          name: 'The results as they happened: ballot to seat',
          url: siteUrl('elections#s/resultsx'),
        },
        { name: 'Every candidate', url: siteUrl('elections#s/explore') },
        { name: 'Find your village', url: siteUrl('elections#s/records') },
        { name: 'Diaspora voting around the world', url: siteUrl('elections#s/wmap') },
        { name: 'Diaspora voting: 2018 vs 2022', url: siteUrl('elections#s/b0') },
        { name: 'Results & turnout by district', url: siteUrl('elections#s/b1') },
        { name: 'Registered voters by caza', url: siteUrl('elections#s/geo') },
        { name: '2018 vs 2022: candidacies', url: siteUrl('elections#s/c0') },
        { name: 'Turnout: registered vs voters', url: siteUrl('elections#s/c1') },
        { name: 'Candidates by sect', url: siteUrl('elections#s/c2') },
        { name: 'Candidates by gender', url: siteUrl('elections#s/c3') },
        { name: 'Candidates by district', url: siteUrl('elections#s/c4') },
        { name: 'Preferential votes by district', url: siteUrl('elections#s/c5') },
        { name: 'Preferential votes by sect', url: siteUrl('elections#s/c6') },
        { name: 'Preferential votes by candidate gender', url: siteUrl('elections#s/c7') },
        { name: 'Ballots: valid, white, cancelled', url: siteUrl('elections#s/c8') },
      ],
    },
    {
      name: 'Detailed Election Results',
      url: siteUrl('elections-details'),
      subpages: [],
    },
    {
      name: 'Prisons',
      url: siteUrl('prisons'),
      subpages: [
        { name: 'Prison population by caza', url: siteUrl('prisons#s/geo') },
        { name: 'Prisons table', url: siteUrl('prisons#s/explore') },
        { name: 'Top entities & figures', url: siteUrl('prisons#s/blocks') },
      ],
    },
  ],
};
