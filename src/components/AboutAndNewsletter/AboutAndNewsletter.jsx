import { siteUrl } from '../../data/site.js';
import { t } from '../../i18n.js';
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
          {t(
            'A Lebanese non-profit using the right-to-information law to pry state records loose and publish them as received — documents, sources and all — as public property.',
            'جمعية لبنانية غير ربحية تستخدم قانون الحق في الوصول إلى المعلومات لانتزاع سجلات الدولة ونشرها كما وصلت — بمستنداتها ومصادرها — ملكاً عاماً.',
          )}
        </p>
        <a className="about__contact" href={siteUrl('contact')}>
          {t('Contact us', 'تواصلوا معنا')}
        </a>
      </div>

      <form className="newsletter" onSubmit={handleSubmit}>
        <h2 className="newsletter__title">{t('Subscribe to our newsletter', 'اشتركوا في نشرتنا الإخبارية')}</h2>
        <p className="newsletter__text">
          {t('Stay up to date with our latest news and data releases.', 'ابقوا على اطّلاع على آخر أخبارنا وما ننشره من بيانات.')}
        </p>
        <div className="newsletter__row">
          <input
            className="newsletter__input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t('Enter your email address', 'أدخلوا بريدكم الإلكتروني')}
            aria-label={t('Email address', 'البريد الإلكتروني')}
          />
          <button className="newsletter__submit" type="submit">
            {t('Subscribe', 'اشتراك')}
          </button>
        </div>
      </form>
    </section>
  );
}
