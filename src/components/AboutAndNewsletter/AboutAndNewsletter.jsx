import { siteUrl } from '../../data/site.js';
import './AboutAndNewsletter.css';

/** Who Gherbal is on one side, newsletter sign-up on the other. */
export default function AboutAndNewsletter() {
  function handleSubmit(event) {
    event.preventDefault();
    // TODO: send the email address to the newsletter service.
  }

  return (
    <section className="container about">
      <div>
        <p className="about__text">
          A Lebanese non-profit using the right-to-information law to pry state records loose and
          publish them as received — documents, sources and all — as public property.
        </p>
        <a className="about__contact" href={siteUrl('contact')}>
          Contact us
        </a>
      </div>

      <form className="newsletter" onSubmit={handleSubmit}>
        <h2 className="newsletter__title">Subscribe to our newsletter</h2>
        <p className="newsletter__text">Stay up to date with our latest news and data releases.</p>
        <div className="newsletter__row">
          <input
            className="newsletter__input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email address"
            aria-label="Email address"
          />
          <button className="newsletter__submit" type="submit">
            Subscribe
          </button>
        </div>
      </form>
    </section>
  );
}
