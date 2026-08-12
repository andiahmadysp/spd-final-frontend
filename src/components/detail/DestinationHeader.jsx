import { useFavorites } from '../../context/FavoritesContext';
import styles from './detail.module.css';

export default function DestinationHeader({ destination }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const destId = destination._id || destination.id;
  const saved = isFavorite(destId);

  const mapsUrl = destination.lat && destination.lng
    ? `https://www.google.com/maps?q=${destination.lat},${destination.lng}`
    : `https://www.google.com/maps/search/${encodeURIComponent(destination.name + ' ' + destination.city)}`;

  return (
    <div className={styles.headerSection}>
      <div className={styles.headerInner}>
        <span className={styles.headerBadge}>{destination.category}</span>
        <h1 className={styles.headerTitle}>{destination.name}</h1>
        <div className={styles.headerMeta}>
          <span className={styles.headerMetaStar}>★</span>
          <span className={styles.headerMetaRating}>{destination.rating}</span>
          <span>· {destination.reviews} ulasan</span>
          {destination.savedCount && <span>· Tersimpan oleh {destination.savedCount} orang</span>}
        </div>
        <div className={styles.headerInfoList}>
          {destination.address && (
            <div className={styles.headerInfoRow}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {destination.address}
            </div>
          )}
          {destination.hours && (
            <div className={styles.headerInfoRow}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
              Buka {destination.hours}{destination.days ? ` · ${destination.days}` : ''}
            </div>
          )}
          {destination.priceLabel && (
            <div className={styles.headerInfoRow}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
                <rect x="3" y="6" width="18" height="13" rx="2" />
                <path d="M3 10h18" />
              </svg>
              Tiket Masuk: {destination.priceLabel}
            </div>
          )}
          {destination.phone && (
            <div className={styles.headerInfoRow}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
                <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 2 .6 3a2 2 0 01-.5 2.1L8 10a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c1 .3 2 .5 3 .6a2 2 0 011.7 2.1z" />
              </svg>
              {destination.phone}
            </div>
          )}
        </div>
        <div className={styles.headerActions}>
          <button
            className={saved ? styles.headerBtnOutline : styles.headerBtnPrimary}
            onClick={() => toggleFavorite(destination)}
          >
            {saved ? 'Tersimpan' : 'Simpan'}
          </button>
          <button className={styles.headerBtnOutline}>Bagikan</button>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.headerBtnOutline}>
            Buka di Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
