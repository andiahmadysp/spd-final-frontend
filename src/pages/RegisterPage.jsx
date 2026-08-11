import ImagePlaceholder from '../components/common/ImagePlaceholder';
import RegisterForm from '../components/auth/RegisterForm';
import styles from '../components/auth/auth.module.css';

export default function RegisterPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.authVisual}>
        <ImagePlaceholder placeholder="Foto kuliner atau destinasi Indonesia" category="Kuliner" />
        <div className={styles.authOverlay} />
        <div className={styles.authFeaturesBox}>
          <div className={styles.authFeatureItem}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
              <path d="M5 3h14v18l-7-5-7 5V3z" />
            </svg>
            Simpan destinasi favorit
          </div>
          <div className={styles.authFeatureItem}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
              <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Rekomendasi personal
          </div>
          <div className={styles.authFeatureItem}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
              <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.7 21a2 2 0 01-3.4 0" />
            </svg>
            Notifikasi acara lokal
          </div>
        </div>
      </div>
      <div className={styles.authFormCol}>
        <RegisterForm />
      </div>
    </div>
  );
}
