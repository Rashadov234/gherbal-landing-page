/** Address of the live site. Every page link on the landing page starts with it. */
export const SITE_URL = 'https://elgherbal.org/en';
export const ARABIC_SITE_URL = 'https://elgherbal.org/ar';

/**
 * Builds a link to a page of the live site.
 *
 * siteUrl()                       -> https://elgherbal.org/en
 * siteUrl('state-budget')         -> https://elgherbal.org/en/state-budget
 * siteUrl('state-budget#s/byYear') -> opens that subpage directly
 */
export function siteUrl(path = '') {
  return path ? `${SITE_URL}/${path}` : SITE_URL;
}
