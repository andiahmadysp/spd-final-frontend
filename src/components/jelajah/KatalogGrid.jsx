import DestinationCard from '../common/DestinationCard';
import SkeletonCard from '../common/SkeletonCard';
import styles from './jelajah.module.css';

const PAGE_SIZE = 9;

export default function KatalogGrid({ destinations, totalCount, visibleCount, onLoadMore, loading }) {
  if (loading) {
    return (
      <div className={styles.katalogSection}>
        <div className={styles.katalogInner}>
          <div className={styles.katalogGrid}>
            {Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <SkeletonCard key={i} imageHeight={200} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.katalogSection}>
      <div className={styles.katalogInner}>
        <div className={styles.katalogResultCount}>
          Menampilkan {visibleCount} dari {totalCount} destinasi
        </div>
        <div className={styles.katalogGrid}>
          {destinations.map((dest) => (
            <DestinationCard key={dest._id} destination={dest} imageHeight={200} />
          ))}
        </div>
        {visibleCount < totalCount && (
          <div className={styles.katalogLoadMore}>
            <button className={styles.katalogLoadMoreBtn} onClick={onLoadMore}>
              Muat Lebih Destinasi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
