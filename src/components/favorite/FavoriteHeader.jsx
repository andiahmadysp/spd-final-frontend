import { Search } from 'lucide-react';
import styles from './favorite.module.css';

const CATEGORIES = ['Semua', 'Destinasi', 'Kuliner', 'Penginapan', 'Budaya'];

export default function FavoriteHeader({
  count,
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  show,
}) {
  if (!show) return null;

  return (
    <div className={styles.favControls}>
      <div className={styles.favSearchWrap}>
        <span className={styles.favSearchIcon}>
          <Search size={15} color="#999999" />
        </span>
        <input
          type="text"
          placeholder="Cari dari daftar tersimpan"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.favSearchInput}
        />
      </div>
      <div className={styles.favChips}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? styles.favChipActive : styles.favChip}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className={styles.favSort}
      >
        <option value="terbaru">Terbaru</option>
        <option value="az">A-Z</option>
        <option value="kategori">Per Kategori</option>
      </select>
    </div>
  );
}
