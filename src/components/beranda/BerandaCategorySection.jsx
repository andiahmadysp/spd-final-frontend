import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useScrollReveal from '../../hooks/useScrollReveal';
import { api } from '../../services/api';
import styles from './beranda.module.css';

const ICONS = {
  Alam: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dark)" strokeWidth="2">
      <path d="M3 20l6-11 4 7 3-5 5 9H3z" />
    </svg>
  ),
  Kuliner: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dark)" strokeWidth="2">
      <path d="M6 2v8a3 3 0 006 0V2M9 10v12M17 2v8a2 2 0 002 2 2 2 0 002-2c0-4-4-8-4-8v18" />
    </svg>
  ),
  Penginapan: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dark)" strokeWidth="2">
      <path d="M3 18V6M3 12h18v6M7 12V9a2 2 0 012-2h6a2 2 0 012 2v3M3 21h18" />
    </svg>
  ),
  Budaya: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-dark)" strokeWidth="2">
      <path d="M4 21h16M6 21V9l6-5 6 5v12M9 21v-6h6v6" />
    </svg>
  ),
};

const LABELS = {
  Alam: 'Destinasi Alam',
  Kuliner: 'Kuliner Lokal',
  Penginapan: 'Penginapan',
  Budaya: 'Budaya & Sejarah',
};

export default function BerandaCategorySection() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const { ref, revealed } = useScrollReveal();

  useEffect(() => {
    api.get('/categories')
      .then(({ categories: cats }) => setCategories(cats))
      .catch(() => {});
  }, []);

  if (!categories.length) return null;

  return (
    <section ref={ref} className={`${styles.bCatSection} reveal ${revealed ? 'revealed' : ''}`}>
      <div className={styles.sectionHead}>
        <span className="sectionEyebrow">Kategori</span>
        <h2 className={styles.bCatHeading}>Jelajahi Kategori</h2>
      </div>
      <div className={styles.bCatGrid}>
        {categories.map((item) => (
          <div
            key={item.id}
            className={styles.bCatCard}
            onClick={() => navigate(`/jelajah?category=${item.name}`)}
          >
            <div className={styles.bCatIconWrap}>{ICONS[item.name] || null}</div>
            <div>
              <div className={styles.bCatLabel}>{LABELS[item.name] || item.name}</div>
              <div className={styles.bCatCount}>{item.count} tempat</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
