import { useNavigate } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';
import ImagePlaceholder from './ImagePlaceholder';
import styles from './common.module.css';

export default function DestinationCard({ destination, imageHeight = 200 }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const destId = destination._id || destination.id;
  const saved = isFavorite(destId);

  const handleToggle = (e) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    toggleFavorite(destination);
  };

  return (
    <div className={styles.destCard} onClick={() => navigate(`/destinasi/${destId}`)}>
      <div className={styles.destImageWrap} style={{ height: imageHeight }}>
        <ImagePlaceholder
          placeholder={destination.name}
          category={destination.category}
          src={destination.thumbnail || destination.images?.[0]}
        />
        <button
          className={styles.destBookmarkBtn}
          onClick={handleToggle}
          aria-label={saved ? 'Hapus dari favorit' : 'Simpan ke favorit'}
        >
          <Bookmark
            size={16}
            fill={saved ? 'var(--accent)' : 'none'}
            color={saved ? 'var(--accent)' : '#1a1a1a'}
          />
        </button>
      </div>
      <div className={styles.destBody}>
        <div className={styles.destTitleRow}>
          <div className={styles.destName}>{destination.name}</div>
          <span className={styles.destBadge}>{destination.category}</span>
        </div>
        <div className={styles.destRating}>
          <span className={styles.destStar}>★</span>
          <span className={styles.destRatingVal}>{destination.rating}</span>
          <span className={styles.destReviewCount}>({destination.reviews} ulasan)</span>
        </div>
        <div className={styles.destFooter}>
          <span className={styles.destCity}>{destination.city}</span>
          <span className={styles.destPrice}>{destination.priceLabel}</span>
        </div>
      </div>
    </div>
  );
}
