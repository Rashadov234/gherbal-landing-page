import { t } from '../../i18n.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__content">
        <b>{t('Gherbal Initiative', 'مبادرة غربال')}</b> — {t('Open Data Portal', 'منصة البيانات المفتوحة')}
      </div>
    </footer>
  );
}
