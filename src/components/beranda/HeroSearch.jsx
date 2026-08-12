import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from './beranda.module.css';

const FILTER_LABELS = ['Semua', 'Destinasi', 'Kuliner', 'Penginapan', 'Budaya'];

export default function HeroSearch() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (activeFilter !== 'Semua') params.set('category', activeFilter);
    navigate(`/jelajah?${params.toString()}`);
  };

  return (
    <div className={styles.heroSearchWrapper}>
      <div className={styles.heroSearchInner}>
        <h1 className={styles.heroGreeting}>
          Halo, {user?.name ?? 'Pelancong'}! Mau ke mana hari ini?
        </h1>
        <form onSubmit={handleSearch} className={styles.heroSearchBar}>
          <div className={styles.heroSearchInputWrap}>
            <Search size={18} color="var(--accent)" />
            <input
              type="text"
              placeholder="Cari destinasi, kuliner, kota..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.heroSearchInput}
            />
          </div>
          <button type="submit" className={styles.heroSearchBtn}>Cari</button>
        </form>
        <div className={styles.heroFilterBar}>
          {FILTER_LABELS.map((label) => (
            <button
              key={label}
              className={activeFilter === label ? styles.heroChipActive : styles.heroChip}
              onClick={() => setActiveFilter(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
