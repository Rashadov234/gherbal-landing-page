import { siteUrl } from '../site.js';

export const propertyAndOwnership = {
  name: 'Property & Ownership',
  icon: 'building',
  pages: [
    {
      name: 'Political Properties',
      url: siteUrl('political-properties'),
      subpages: [
        { name: 'By politician', url: siteUrl('political-properties/politicians') },
        { name: 'By political force', url: siteUrl('political-properties/parties') },
        { name: 'By caza', url: siteUrl('political-properties/cazas') },
      ],
    },
    {
      name: 'Rented Buildings',
      url: siteUrl('rented-buildings'),
      subpages: [
        { name: 'Map of rented buildings', url: siteUrl('rented-buildings#s/map') },
        { name: 'All rented buildings', url: siteUrl('rented-buildings#s/explore') },
      ],
    },
    {
      name: 'Foreign Ownership',
      url: siteUrl('foreign-ownership'),
      subpages: [
        { name: 'Charts', url: siteUrl('foreign-ownership#s/charts') },
        { name: 'Foreign ownership by caza', url: siteUrl('foreign-ownership#s/geo') },
        { name: 'Foreign-ownership table', url: siteUrl('foreign-ownership#s/explore') },
      ],
    },
    {
      name: "Banks' Real Estate",
      url: siteUrl('bank-properties'),
      subpages: [
        { name: "Banks' real-estate map", url: siteUrl('bank-properties#s/map') },
        { name: "Banks' properties table", url: siteUrl('bank-properties#s/explore') },
        { name: 'Top entities & figures', url: siteUrl('bank-properties#s/blocks') },
      ],
    },
  ],
};
