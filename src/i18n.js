/**
 * Language of the page, taken from the address: /ar/… is Arabic, /en/… (or anything else) is English.
 * Switching language loads the other address, so the language never changes while a page is open.
 */
export const LANG = /^\/ar(\/|$)/.test(window.location.pathname) ? 'ar' : 'en';
export const IS_ARABIC = LANG === 'ar';
export const OTHER_LANG = IS_ARABIC ? 'en' : 'ar';

/**
 * Picks the text for the current language.
 *
 * t('Search', 'بحث') -> 'Search' on /en/, 'بحث' on /ar/
 */
export function t(english, arabic) {
  return IS_ARABIC ? arabic : english;
}

/** Address of this landing page in the other language, keeping the #section the reader is on. */
export function otherLanguageUrl() {
  return `/${OTHER_LANG}/${window.location.hash}`;
}

/**
 * Runs once on load: sends "/" to "/en/", and sets the page's language, direction and title.
 */
export function applyLanguage() {
  const { pathname, hash, search } = window.location;
  if (!/^\/(en|ar)(\/|$)/.test(pathname)) {
    window.history.replaceState(null, '', `/en/${search}${hash}`);
  }

  const root = document.documentElement;
  root.lang = LANG;
  root.dir = IS_ARABIC ? 'rtl' : 'ltr';

  document.title = t('Gherbal Initiative: Open Data Portal', 'مبادرة غربال: منصة البيانات المفتوحة');
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute(
      'content',
      t(
        'Official Lebanese state records obtained by the Gherbal Initiative through right-to-information requests, published in full and searchable.',
        'سجلات رسمية للدولة اللبنانية حصلت عليها مبادرة غربال عبر طلبات الحق في الوصول إلى المعلومات، منشورة كاملة وقابلة للبحث.',
      ),
    );
}
