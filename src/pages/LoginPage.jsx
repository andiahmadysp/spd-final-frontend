import ImagePlaceholder from '../components/common/ImagePlaceholder';
import LoginForm from '../components/auth/LoginForm';
import styles from '../components/auth/auth.module.css';

export default function LoginPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.authVisual}>
        <ImagePlaceholder placeholder="Foto destinasi Indonesia" category="Alam" />
        <div className={styles.authOverlay} />
        <div className={styles.authCaptionBox}>
          <div className={styles.authCaptionLabel}>Danau Toba, Sumatera Utara</div>
        </div>
      </div>
      <div className={styles.authFormCol}>
        <LoginForm />
      </div>
    </div>
  );
}
