import { ARABIC_SITE_URL, siteUrl } from '../../data/site.js';
import Logo from './Logo.jsx';
import './Header.css';

/** Navy bar at the top. On small screens only "Sections" and "العربية" stay visible. */
export default function Header() {
  return (
    <header className="header">
      <div className="container header__content">
        <a className="header__brand" href={siteUrl()}>
          <Logo />
          Gherbal Initiative
        </a>

        <a className="header__link header__link--compact" href="#sections">
          Sections
        </a>

        <nav className="header__nav" aria-label="Main">
          <a className="header__link" href={siteUrl('dashboards')}>
            Dashboards
          </a>
          <a className="header__link" href={siteUrl('hotline')}>
            Hotline
          </a>
          <a className="header__link" href={siteUrl('about')}>
            About
          </a>
        </nav>

        <a className="header__link header__link--compact" href={ARABIC_SITE_URL} lang="ar">
          العربية
        </a>
      </div>
    </header>
  );
}
