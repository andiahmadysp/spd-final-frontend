import { useNavigate } from 'react-router-dom';
import styles from './landing.module.css';

export default function CtaSection() {
  const navigate = useNavigate();

  return (
    <div className={styles.cta}>
      <h2 className={styles.ctaHeading}>Mulai Rencanakan Perjalananmu</h2>
      <p className={styles.ctaSub}>Gratis selamanya, tanpa kartu kredit, tanpa iklan mengganggu.</p>
      <button className={styles.ctaBtn} onClick={() => navigate('/register')}>
        Daftar Sekarang
      </button>
    </div>
  );
}
