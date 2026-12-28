import { sections } from '../data/sections/index.js';

const MAX_SUGGESTIONS = 6;

/**
 * Lowercases, and evens out Arabic spelling so "اداره" finds "إدارة":
 * drops short vowels and tatweel, and treats أ إ آ as ا, ة as ه, ى as ي.
 */
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

/** True when `text` contains `query`, ignoring capitals, Arabic spelling variants and spaces around the query. */
function includesText(text, query) {
  return normalize(text).includes(normalize(query.trim()));
}

/** All pages, followed by all subpages, each with the name of what it belongs to. */
const allLinks = [
  ...sections.flatMap((section) =>
    section.pages.map(({ name, url }) => ({ name, url, parentName: section.name })),
  ),
  ...sections
    .flatMap((section) => section.pages)
    .flatMap((page) =>
      page.subpages.map(({ name, url }) => ({ name, url, parentName: page.name })),
    ),
];

/** Pages and subpages to suggest under the search field in the banner. */
export function findSuggestions(query) {
  if (query.trim() === '') return [];

  return allLinks
    .filter((link) => includesText(link.name, query) || includesText(link.parentName, query))
    .slice(0, MAX_SUGGESTIONS);
}

/**
 * Keeps what matches `query` in the "Every section" list:
 * - the section name matches: all its pages stay
 * - a page name matches: the page stays with all its subpages
 * - only a subpage matches: the page stays with just the matching subpages
 *
 * An empty query keeps everything. The components also get:
 * - section.totalPages, page.totalSubpages: counts before filtering
 * - page.position: place of the page in its section before filtering
 * - page.matchedBySubpage: true in the third case above
 */
export function filterSections(allSections, query) {
  return allSections
    .map((section) => {
      const sectionMatches = includesText(section.name, query);

      const pages = section.pages
        .map((page, position) => {
          const pageMatches = sectionMatches || includesText(page.name, query);
          const matchingSubpages = page.subpages.filter(({ name }) => includesText(name, query));

          return {
            ...page,
            position,
            totalSubpages: page.subpages.length,
            subpages: pageMatches ? page.subpages : matchingSubpages,
            matchedBySubpage: !pageMatches && matchingSubpages.length > 0,
            isVisible: pageMatches || matchingSubpages.length > 0,
          };
        })
        .filter((page) => page.isVisible);

      return { ...section, totalPages: section.pages.length, pages };
    })
    .filter((section) => section.pages.length > 0);
}
