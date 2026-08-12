import styles from './detail.module.css';

const STAR_LABELS = [5, 4, 3, 2, 1];

export default function ReviewsSection({ rating, reviewCount, ratingBreakdown, reviews }) {
  const safeBreakdown = (ratingBreakdown?.length === 5 && ratingBreakdown.some((v) => v > 0))
    ? ratingBreakdown
    : null;

  return (
    <>
      <span className="sectionEyebrow">Komunitas</span>
      <h2 className={styles.sectionTitle}>Ulasan Pengguna</h2>
      <div className={styles.reviewSummary}>
        <div className={styles.reviewScore}>
          <div className={styles.reviewScoreNum}>{rating}</div>
          <div className={styles.reviewScoreStars}>★★★★★</div>
          <div className={styles.reviewScoreCount}>{reviewCount} ulasan</div>
        </div>
        {safeBreakdown && (
          <div className={styles.reviewBars}>
            {safeBreakdown.map((pct, i) => (
              <div key={STAR_LABELS[i]} className={styles.reviewBarRow}>
                <span className={styles.reviewBarLabel}>{STAR_LABELS[i]}</span>
                <div className={styles.reviewBarTrack}>
                  <div className={styles.reviewBarFill} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {reviews?.length > 0 && (
        <div className={styles.reviewList}>
          {reviews.map((rev) => (
            <div key={rev._id || rev.id} className={styles.reviewItem}>
              <div className={styles.reviewItemHeader}>
                <div className={styles.reviewAvatar}>{rev.initials}</div>
                <div>
                  <div className={styles.reviewerName}>{rev.name}</div>
                  <div className={styles.reviewDate}>{rev.date}</div>
                </div>
                <div className={styles.reviewStars}>{'★'.repeat(rev.stars)}</div>
              </div>
              <p className={styles.reviewText}>{rev.text}</p>
            </div>
          ))}
        </div>
      )}

      <div className={styles.reviewActions}>
        <button className={styles.headerBtnOutline}>Lihat Semua Ulasan</button>
        <button className={styles.headerBtnPrimary}>Tulis Ulasan</button>
      </div>
    </>
  );
}
