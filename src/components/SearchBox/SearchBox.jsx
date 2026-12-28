import { useEffect, useRef, useState } from 'react';
import { findSuggestions } from '../../utils/search.js';
import { t } from '../../i18n.js';
import './SearchBox.css';

/** The two modes of the box, and the wording each one shows. */
const MODES = {
  search: {
    tab: t('Search the records', 'ابحثوا في السجلات'),
    placeholder: t('Administration, contract, MP, village, company…', 'إدارة، عقد، نائب، بلدة، شركة…'),
    button: t('Search', 'بحث'),
    hint: t(
      'Covers pages, administrations and articles across the whole site.',
      'يشمل الصفحات والإدارات والمقالات في الموقع كله.',
    ),
  },
  ask: {
    tab: t('Grain or Hay?', 'قمح أم شعير؟'),
    placeholder: t('Ask about any figure, contract, administration…', 'اسألوا عن أي رقم أو عقد أو إدارة…'),
    button: t('Ask', 'اسألوا'),
    hint: t(
      'Put a claim or a question to the archive. Answers come only from Gherbal data.',
      'اعرضوا ادعاءً أو سؤالاً على الأرشيف. الأجوبة مصدرها بيانات غربال وحدها.',
    ),
  },
};

/** Search field with page suggestions, which switches to the "Grain or Hay?" question field. */
export default function SearchBox() {
  const [mode, setMode] = useState('search');
  const [query, setQuery] = useState('');
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const formRef = useRef(null);

  const text = MODES[mode];
  const suggestions = mode === 'search' ? findSuggestions(query) : [];

  // Close the suggestions on a click outside the form, or on Escape.
  useEffect(() => {
    function handleClick(event) {
      if (!formRef.current.contains(event.target)) setSuggestionsOpen(false);
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setSuggestionsOpen(false);
    }

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function handleQueryChange(event) {
    setQuery(event.target.value);
    setSuggestionsOpen(true);
  }

  function handleSubmit(event) {
    event.preventDefault();
    // TODO: when mode is "search", send `query` to the site search.
    // TODO: when mode is "ask", send `query` to the "Grain or Hay?" service.
  }

  return (
    <>
      <div className="search-modes" role="group" aria-label={t('Search or ask', 'ابحثوا أو اسألوا')}>
        {Object.entries(MODES).map(([modeName, { tab }]) => (
          <button
            key={modeName}
            type="button"
            className="search-modes__button"
            aria-pressed={mode === modeName}
            onClick={() => setMode(modeName)}
          >
            {tab}
          </button>
        ))}
      </div>

      <form className="search-form" ref={formRef} onSubmit={handleSubmit}>
        <div className="search-form__row">
          <input
            id="site-search"
            className="search-form__input"
            type="text"
            autoComplete="off"
            placeholder={text.placeholder}
            aria-label={text.placeholder}
            value={query}
            onChange={handleQueryChange}
            onFocus={() => setSuggestionsOpen(true)}
          />
          <button className="search-form__submit" type="submit">
            {text.button}
          </button>
        </div>

        {suggestionsOpen && suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map(({ name, parentName, url }) => (
              <a key={url} className="suggestions__link" href={url}>
                {name}
                <span className="suggestions__parent">{parentName}</span>
              </a>
            ))}
          </div>
        )}

        <p className="search-form__hint">{text.hint}</p>
      </form>
    </>
  );
}
