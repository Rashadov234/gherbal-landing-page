import { useEffect, useState } from 'react';
import { heroSlides } from '../../data/heroSlides.js';
import { t } from '../../i18n.js';
import './HeroSlideshow.css';

/** Time each picture stays on screen, as on elgherbal.org. */
const SLIDE_DURATION_MS = 4000;

/**
 * Banner picture that fades to the next one every 4 seconds.
 * The picture links to its page; the dots under it jump to a picture.
 * It pauses while the pointer or keyboard focus is on it.
 */
export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // Bumped by a dot click, so the 4 seconds start again from the chosen picture
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % heroSlides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused, restartKey]);

  function goTo(index) {
    setCurrent(index);
    setRestartKey((key) => key + 1);
  }

  const slide = heroSlides[current];
  const isExternal = !slide.url.startsWith('https://elgherbal.org');

  return (
    <div
      className="slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <a
        className="slideshow__frame"
        href={slide.url}
        {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {heroSlides.map((item, index) => (
          <img
            key={item.image}
            className={index === current ? 'slideshow__image slideshow__image--on' : 'slideshow__image'}
            src={item.image}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        ))}
        <span className="slideshow__caption" aria-live="polite">
          {slide.name}
        </span>
      </a>

      <div className="slideshow__dots" role="group" aria-label={t('Choose a picture', 'اختاروا صورة')}>
        {heroSlides.map((item, index) => (
          <button
            key={item.image}
            type="button"
            className={index === current ? 'slideshow__dot slideshow__dot--on' : 'slideshow__dot'}
            aria-label={item.name}
            aria-current={index === current}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
