import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DestinationCard from '../common/DestinationCard';
import SkeletonCard from '../common/SkeletonCard';
import { api } from '../../services/api';
import styles from './landing.module.css';

export default function PopularDestinations() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/destinations/landing')
      .then(({ destinations: d }) => { setDestinations(d ?? []); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, []);

  return (
    <section className={styles.popularSection}>
      <span className="sectionEyebrow">Populer</span>
      <h2 className={styles.popularHeading}>Destinasi Populer di Indonesia</h2>
      <div className={styles.popularGrid}>
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} imageHeight={200} />)
          : destinations.map((dest) => (
              <DestinationCard key={dest._id} destination={dest} imageHeight={200} />
            ))
        }
      </div>
      <div className={styles.popularCta}>
        <button className={styles.popularBtnOutline} onClick={() => navigate('/jelajah')}>
          Lihat Semua Destinasi
        </button>
      </div>
    </section>
  );
}
