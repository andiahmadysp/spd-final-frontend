import { useNavigate } from 'react-router-dom';
import ImagePlaceholder from '../common/ImagePlaceholder';
import styles from './detail.module.css';

export default function RelatedDestinations({ related }) {
  const navigate = useNavigate();

  if (!related || related.length === 0) return null;

  return (
    <div className={styles.relatedSection}>
      <div className={styles.relatedInner}>
        <span className="sectionEyebrow">Terdekat</span>
        <h2 className={styles.relatedTitle}>Destinasi Terdekat</h2>
        <div className={styles.relatedGrid}>
          {related.map((dest) => (
            <div
              key={dest._id || dest.destinationId}
              className={styles.relatedCard}
              onClick={() => navigate(`/destinasi/${dest.destinationId}`)}
            >
              <div className={styles.relatedImageWrap}>
                <ImagePlaceholder placeholder={dest.name} category="Alam" />
              </div>
              <div className={styles.relatedBody}>
                <div className={styles.relatedName}>{dest.name}</div>
                <div className={styles.relatedRating}>
                  <span className={styles.relatedStar}>★</span>
                  <span className={styles.relatedRatingVal}>{dest.rating}</span>
                  <span className={styles.relatedReviewCount}>({dest.reviews})</span>
                </div>
                <div className={styles.relatedCity}>{dest.city}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
