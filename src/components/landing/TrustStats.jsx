import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import styles from './landing.module.css';

const STATIC_STATS = [
  { key: 'totalDestinations', label: 'Destinasi', showDivider: true },
  { value: '50+', label: 'Wilayah', showDivider: true },
  { key: 'totalReviews', label: 'Ulasan', showDivider: true },
  { value: 'Setiap Hari', label: 'Diperbarui', showDivider: false },
];

function formatCount(n) {
  return n >= 1000
    ? (n / 1000).toFixed(1).replace('.', ',') + 'rb+'
    : `${n}+`;
}

export default function TrustStats() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get('/stats')
      .then((data) => setStats(data))
      .catch(() => {});
  }, []);

  return (
    <div className={styles.trustWrapper}>
      {STATIC_STATS.map((stat) => {
        const value = stat.key
          ? (stats[stat.key] != null ? formatCount(stats[stat.key]) : '...')
          : stat.value;
        return (
          <div key={stat.label} className={styles.trustItem}>
            <div className={styles.trustStatContent}>
              <div className={styles.trustValue}>{value}</div>
              <div className={styles.trustLabel}>{stat.label}</div>
            </div>
            {stat.showDivider && <div className={styles.trustDivider} />}
          </div>
        );
      })}
    </div>
  );
}
