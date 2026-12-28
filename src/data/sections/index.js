import { publicFinance } from './publicFinance.js';
import { procurementAndEconomy } from './procurementAndEconomy.js';
import { localGovernance } from './localGovernance.js';
import { propertyAndOwnership } from './propertyAndOwnership.js';
import { transparencyAndOversight } from './transparencyAndOversight.js';
import { guides } from './guides.js';
import { storiesAndArticles } from './storiesAndArticles.js';
import { aboutAndContact } from './aboutAndContact.js';

/**
 * The "Every section" list, in the order shown on the page.
 *
 * Each section has a name, an icon (see components/shared/Icon.jsx) and pages.
 * Each page has a name, a url and subpages. Use `subpages: []` when there are none:
 * the page is then shown without a dropdown arrow.
 */
export const sections = [
  publicFinance,
  procurementAndEconomy,
  localGovernance,
  propertyAndOwnership,
  transparencyAndOversight,
  guides,
  storiesAndArticles,
  aboutAndContact,
];
