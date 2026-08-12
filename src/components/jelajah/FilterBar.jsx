import { Search } from 'lucide-react';
import styles from './jelajah.module.css';

const CATEGORIES = ['Semua', 'Destinasi', 'Kuliner', 'Penginapan', 'Budaya'];

export default function FilterBar({
  searchQuery, onSearchChange,
  activeCategory, onCategoryChange,
  wilayah, onWilayahChange,
  ratingFilter, onRatingChange,
  priceFilter, onPriceChange,
  sortBy, onSortChange,
  hasActiveFilters, onReset,
}) {
  return (
    <div className={styles.filterBar}>
      <div className={styles.filterBarInner}>
        <div className={styles.filterSearchWrap}>
          <span className={styles.filterSearchIcon}>
            <Search size={18} color="#999999" />
          </span>
          <input
            type="text"
            placeholder="Cari destinasi, kuliner, kota..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className={styles.filterSearchInput}
          />
        </div>
        <div className={styles.filterControls}>
          <div className={styles.filterChips}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={activeCategory === cat ? styles.filterChipActive : styles.filterChip}
                onClick={() => onCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <select value={wilayah} onChange={(e) => onWilayahChange(e.target.value)} className={styles.filterSelect}>
            <option value="Semua">Semua Wilayah</option>
            <option value="Jawa">Jawa</option>
            <option value="Bali">Bali</option>
            <option value="Sumatera">Sumatera</option>
            <option value="Kalimantan">Kalimantan</option>
            <option value="Sulawesi">Sulawesi</option>
            <option value="NTB">NTB</option>
            <option value="Papua">Papua</option>
          </select>
          <select value={ratingFilter} onChange={(e) => onRatingChange(e.target.value)} className={styles.filterSelect}>
            <option value="Semua">Semua Rating</option>
            <option value="4">4+</option>
            <option value="4.5">4.5+</option>
          </select>
          <select value={priceFilter} onChange={(e) => onPriceChange(e.target.value)} className={styles.filterSelect}>
            <option value="Semua">Semua Harga</option>
            <option value="gratis">Gratis</option>
            <option value="10-50">Rp10k-50k</option>
            <option value="50+">Rp50k+</option>
          </select>
          <select value={sortBy} onChange={(e) => onSortChange(e.target.value)} className={styles.filterSortSelect}>
            <option value="populer">Populer</option>
            <option value="rating">Rating Tertinggi</option>
            <option value="terbaru">Terbaru</option>
            <option value="az">A-Z</option>
          </select>
          {hasActiveFilters && (
            <button className={styles.filterResetBtn} onClick={onReset}>Reset Filter</button>
          )}
        </div>
      </div>
    </div>
  );
}
