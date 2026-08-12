import { useState, useMemo } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import FavoriteHeader from '../components/favorite/FavoriteHeader.jsx';
import FavoriteGrid from '../components/favorite/FavoriteGrid.jsx';
import EmptyState from '../components/favorite/EmptyState';
import { useFavorites } from '../context/FavoritesContext';
import styles from '../components/favorite/favorite.module.css';

export default function FavoritePage() {
  const { favorites } = useFavorites();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState('terbaru');

  const filtered = useMemo(() => {
    let list = favorites.filter((d) => {
      const q = searchQuery.toLowerCase();
      if (q && !d.name.toLowerCase().includes(q) && !d.city.toLowerCase().includes(q)) return false;
      if (activeCategory !== 'Semua' && d.category !== activeCategory) return false;
      return true;
    });

    if (sortBy === 'az') return list.slice().sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'kategori') return list.slice().sort((a, b) => a.category.localeCompare(b.category));
    return list.slice().sort((a, b) => {
      const idA = a._id || a.id || '';
      const idB = b._id || b.id || '';
      return idB > idA ? 1 : -1;
    });
  }, [favorites, searchQuery, activeCategory, sortBy]);

  return (
    <div style={{ background: '#ffffff' }}>
      <Navbar />
      <div className={styles.favHeader}>
        <div className={styles.favHeaderInner}>
          <span className="sectionEyebrow">Koleksi Saya</span>
          <h1 className={styles.favTitle}>Destinasi Tersimpan</h1>
          <p className={styles.favCount}>{favorites.length} destinasi tersimpan</p>
          <FavoriteHeader
            show={favorites.length > 0}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>
      </div>
      <div className={styles.favGrid}>
        {favorites.length === 0 ? (
          <EmptyState />
        ) : (
          <FavoriteGrid destinations={filtered} />
        )}
      </div>
      <Footer />
    </div>
  );
}
