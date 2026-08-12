import { useFavorites } from '../../context/FavoritesContext';
import styles from './detail.module.css';

export default function DestinationSidebar({ destination }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const destId = destination._id || destination.id;
  const saved = isFavorite(destId);

  const mapsUrl = destination.lat && destination.lng
    ? `https://www.google.com/maps?q=${destination.lat},${destination.lng}`
    : `https://www.google.com/maps/search/${encodeURIComponent(destination.name + ' ' + destination.city)}`;

  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebarCard}>
        <div className={styles.sidebarTitle}>Informasi Cepat</div>
        <div className={styles.sidebarInfoList}>
          {destination.hours && (
            <div>
              <div className={styles.sidebarInfoLabel}>Jam</div>
              <div className={styles.sidebarInfoValue}>{destination.hours}</div>
            </div>
          )}
          <div>
            <div className={styles.sidebarInfoLabel}>Harga</div>
            <div className={styles.sidebarInfoValue}>{destination.priceLabel}</div>
          </div>
          <div>
            <div className={styles.sidebarInfoLabel}>Lokasi</div>
            <div className={styles.sidebarInfoValue}>{destination.city}</div>
          </div>
          {destination.website && (
            <div>
              <div className={styles.sidebarInfoLabel}>Website</div>
              <div className={styles.sidebarInfoValue}>
                <a href={`https://${destination.website}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                  {destination.website}
                </a>
              </div>
            </div>
          )}
        </div>
        <button
          className={saved ? styles.sidebarBtnSaved : styles.sidebarBtnPrimary}
          onClick={() => toggleFavorite(destination)}
        >
          {saved ? 'Tersimpan' : 'Simpan Destinasi'}
        </button>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.sidebarBtnOutline} style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
          Buka di Google Maps
        </a>
        <a href="#" className={styles.sidebarReport}>Laporkan informasi tidak akurat</a>
      </div>
    </div>
  );
}
