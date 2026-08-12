import { useNavigate } from 'react-router-dom';
import ImagePlaceholder from '../common/ImagePlaceholder';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './favorite.module.css';

export default function FavoriteCard({ destination }) {
  const navigate = useNavigate();
  const { removeFavorite } = useFavorites();

  const destId = destination._id || destination.id;

  const handleRemove = (e) => {
    e.stopPropagation();
    removeFavorite(destId);
  };

  return (
    <div className={styles.favCard} onClick={() => navigate(`/destinasi/${destId}`)}>
      <div className={styles.favImageWrap}>
        <ImagePlaceholder placeholder={destination.name} category={destination.category} />
        <span className={styles.favCategoryBadge}>{destination.category}</span>
        <button className={styles.favRemoveBtn} onClick={handleRemove} title="Hapus dari Favorit">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        <div className={styles.favBookmarkIcon}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent)" stroke="var(--accent)" strokeWidth="2">
            <path d="M5 3h14v18l-7-5-7 5V3z" />
          </svg>
        </div>
      </div>
      <div className={styles.favCardBody}>
        <div className={styles.favCardName}>{destination.name}</div>
        <div className={styles.favCardRating}>
          <span className={styles.favCardStar}>★</span>
          <span className={styles.favCardRatingVal}>{destination.rating}</span>
          <span className={styles.favCardReviews}>· {destination.reviews} ulasan</span>
        </div>
        <div className={styles.favCardCity}>{destination.city}</div>
        <div className={styles.favCardPrice}>{destination.priceLabel}</div>
      </div>
    </div>
  );
}
