import { useNavigate } from 'react-router-dom';
import styles from './favorite.module.css';

export default function EmptyState() {
  const navigate = useNavigate();

  return (
    <div className={styles.favEmpty}>
      <div className={styles.favEmptyIcon}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dark)" strokeWidth="2">
          <path d="M5 3h14v18l-7-5-7 5V3z" />
        </svg>
      </div>
      <h2 className={styles.favEmptyTitle}>Belum Ada Destinasi Tersimpan</h2>
      <p className={styles.favEmptyDesc}>
        Temukan dan simpan destinasi favorit kamu untuk diakses kapan saja.
      </p>
      <button className={styles.favEmptyBtn} onClick={() => navigate('/jelajah')}>
        Mulai Jelajah
      </button>
    </div>
  );
}
