import { footerColumns } from '../../data/categories';
import styles from './common.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <div className={styles.footerBrandName}>
            Jelajah<span className={styles.footerBrandAccent}>.</span>
          </div>
          <p className={styles.footerBrandDesc}>
            Panduan wisata digital untuk menemukan destinasi, kuliner, penginapan, dan budaya lokal Indonesia.
          </p>
        </div>
        {footerColumns.map((col) => (
          <div key={col.title}>
            <div className={styles.footerColTitle}>{col.title}</div>
            <div className={styles.footerColLinks}>
              {col.links.map((link) => (
                <a key={link} href="#" className={styles.footerColLink}>
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.footerBottom}>
        <div className={styles.footerCopyright}>© 2026 Jelajah. Seluruh hak cipta dilindungi.</div>
        <div className={styles.footerSocials}>
          <div className={styles.footerSocialIcon}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" />
            </svg>
          </div>
          <div className={styles.footerSocialIcon}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="1.8">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
          </div>
          <div className={styles.footerSocialIcon}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="1.8">
              <path d="M22 5.8c-.8.4-1.6.6-2.5.8a4 4 0 00-7 2.7v1A9.7 9.7 0 013 4.7s-4 9 5 13a10.5 10.5 0 01-7 2c9 5 20 0 20-11.5 0-.3 0-.6 0-.8A6 6 0 0022 5.8z" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
