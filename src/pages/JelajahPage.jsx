import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import FilterBar from '../components/jelajah/FilterBar';
import KatalogGrid from '../components/jelajah/KatalogGrid';
import { api } from '../services/api';

const PAGE_SIZE = 9;

export default function JelajahPage() {
  const [searchParams] = useSearchParams();
  const [allDestinations, setAllDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'Semua');
  const [wilayah, setWilayah] = useState('Semua');
  const [ratingFilter, setRatingFilter] = useState('Semua');
  const [priceFilter, setPriceFilter] = useState('Semua');
  const [sortBy, setSortBy] = useState('populer');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    api.get('/destinations?limit=100')
      .then(({ destinations }) => { setAllDestinations(destinations ?? []); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, []);

  const hasActiveFilters = !!(
    searchQuery || activeCategory !== 'Semua' || wilayah !== 'Semua' ||
    ratingFilter !== 'Semua' || priceFilter !== 'Semua' || sortBy !== 'populer'
  );

  const handleReset = () => {
    setSearchQuery('');
    setActiveCategory('Semua');
    setWilayah('Semua');
    setRatingFilter('Semua');
    setPriceFilter('Semua');
    setSortBy('populer');
    setVisibleCount(PAGE_SIZE);
  };

  const filtered = useMemo(() => {
    let list = allDestinations.filter((d) => {
      const q = searchQuery.toLowerCase();
      if (q && !d.name.toLowerCase().includes(q) && !d.city.toLowerCase().includes(q)) return false;
      if (activeCategory !== 'Semua' && d.category !== activeCategory) return false;
      if (wilayah !== 'Semua' && d.region !== wilayah) return false;
      if (ratingFilter !== 'Semua' && d.rating < parseFloat(ratingFilter)) return false;
      if (priceFilter === 'gratis' && d.price !== 0) return false;
      if (priceFilter === '10-50' && (d.price < 10000 || d.price > 50000)) return false;
      if (priceFilter === '50+' && d.price <= 50000) return false;
      return true;
    });

    if (sortBy === 'rating') return list.slice().sort((a, b) => b.rating - a.rating);
    if (sortBy === 'az') return list.slice().sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'terbaru') return list.slice().reverse();
    return list.slice().sort((a, b) => b.reviews - a.reviews);
  }, [allDestinations, searchQuery, activeCategory, wilayah, ratingFilter, priceFilter, sortBy]);

  return (
    <div style={{ background: '#ffffff' }}>
      <Navbar />
      <FilterBar
        searchQuery={searchQuery} onSearchChange={setSearchQuery}
        activeCategory={activeCategory} onCategoryChange={setActiveCategory}
        wilayah={wilayah} onWilayahChange={setWilayah}
        ratingFilter={ratingFilter} onRatingChange={setRatingFilter}
        priceFilter={priceFilter} onPriceChange={setPriceFilter}
        sortBy={sortBy} onSortChange={setSortBy}
        hasActiveFilters={hasActiveFilters} onReset={handleReset}
      />
      <KatalogGrid
        destinations={filtered.slice(0, visibleCount)}
        totalCount={filtered.length}
        visibleCount={Math.min(visibleCount, filtered.length)}
        onLoadMore={() => setVisibleCount((v) => v + PAGE_SIZE)}
        loading={loading}
      />
    </div>
  );
}
