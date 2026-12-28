import SearchBox from '../SearchBox/SearchBox.jsx';
import Icon from '../shared/Icon.jsx';
import './Hero.css';

/** Buttons under the banner that scroll down to a section (target = the section's id). */
const JUMP_LINKS = [
  { label: 'Most Requested', target: 'most-requested', icon: 'star' },
  { label: 'Platforms', target: 'platforms', icon: 'layers' },
  { label: 'Every Section', target: 'sections', icon: 'grid' },
];

/** Banner: headline and search on one side, collage picture on the other. */
export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__content">
        <div>
          <h1 className="hero__title">
            {/* &nbsp; keeps the dash on the same line as "withholds" */}
            What the state owns, spends, and withholds&nbsp;— in numbers.
          </h1>
          <p className="hero__intro">
            Official records obtained by the Gherbal Initiative through right-to-information
            requests, published in full and searchable.
          </p>
          <SearchBox />
        </div>

        <div className="hero__picture">
          <img
            src="/images/admin.jpg"
            alt="Collage of the government palace, envelopes and a hand writing an information request"
          />
        </div>
      </div>

      <nav className="container hero__jumps" aria-label="Jump to a section">
        {JUMP_LINKS.map((link) => (
          <a key={link.target} className="hero__jump" href={`#${link.target}`}>
            <span className="hero__jump-title">{link.label}</span>
            <span className="hero__jump-circle">
              <Icon name={link.icon} size={22} />
            </span>
          </a>
        ))}
      </nav>
    </section>
  );
}
