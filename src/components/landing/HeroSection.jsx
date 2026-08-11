import { useNavigate } from 'react-router-dom';
import ImagePlaceholder from '../common/ImagePlaceholder';
import styles from './landing.module.css';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className={styles.hero}>
      <div className={styles.heroImageBg}>
        <ImagePlaceholder placeholder="Foto lanskap Indonesia" category="Alam" />
      </div>
      <div className={styles.heroOverlay} />
      <div className={styles.heroContent}>
        <h1 className={styles.heroHeading}>Temukan Keindahan Indonesia</h1>
        <p className={styles.heroSub}>
          Panduan wisata terpercaya untuk destinasi, kuliner, penginapan, dan budaya di seluruh Indonesia.
        </p>
        <div className={styles.heroActions}>
          <button className={styles.heroBtnPrimary} onClick={() => navigate('/register')}>
            Mulai Jelajah
          </button>
          <button className={styles.heroBtnOutline} onClick={() => navigate('/login')}>
            Sudah punya akun? Masuk
          </button>
        </div>
      </div>
    </div>
  );
}
