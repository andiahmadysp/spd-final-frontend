import styles from './detail.module.css';

export default function TipsList({ tips }) {
  if (!tips?.length) return null;

  return (
    <>
      <span className="sectionEyebrow">Tips</span>
      <h2 className={styles.sectionTitle}>Tips Kunjungan</h2>
      <div className={styles.tipsList}>
        {tips.map((tip, i) => (
          <div key={i} className={styles.tipItem}>
            <span className={styles.tipBullet}>•</span>
            {tip}
          </div>
        ))}
      </div>
    </>
  );
}
