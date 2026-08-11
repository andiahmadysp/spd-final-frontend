import styles from './common.module.css';

export default function SkeletonCard({ imageHeight = 200 }) {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonImage} style={{ height: imageHeight }} />
      <div className={styles.skeletonBody}>
        <div className={styles.skeletonLine} style={{ width: '72%' }} />
        <div className={styles.skeletonLine} style={{ width: '44%', height: 12, marginTop: 8 }} />
        <div className={styles.skeletonLine} style={{ width: '58%', height: 12, marginTop: 6 }} />
      </div>
    </div>
  );
}
