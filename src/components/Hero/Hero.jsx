import SearchBox from '../SearchBox/SearchBox.jsx';
import './Hero.css';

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
    </section>
  );
}
