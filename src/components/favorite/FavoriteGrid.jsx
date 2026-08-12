import FavoriteCard from './FavoriteCard.jsx';
import styles from './favorite.module.css';

export default function FavoriteGrid({ destinations }) {
  if (destinations.length === 0) {
    return <div className={styles.favNoResults}>Tidak ada destinasi tersimpan yang cocok dengan pencarian.</div>;
  }

  return (
    <div className={styles.favGridInner}>
      {destinations.map((dest) => (
        <FavoriteCard key={dest._id || dest.id} destination={dest} />
      ))}
    </div>
  );
}
