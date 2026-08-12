import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DestinationCard from '../common/DestinationCard';
import SkeletonCard from '../common/SkeletonCard';
import useScrollReveal from '../../hooks/useScrollReveal';
import { api } from '../../services/api';
import styles from './beranda.module.css';

export default function PopularWeek() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { ref, revealed } = useScrollReveal();

  useEffect(() => {
    api.get('/destinations/popular')
      .then(({ destinations: d }) => { setDestinations(d ?? []); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, []);

  return (
    <section
      ref={ref}
      className={`${styles.popWeekSection} reveal ${revealed ? 'revealed' : ''}`}
    >
      <span className="sectionEyebrow">Tren Pekan Ini</span>
      <h2 className={styles.popWeekHeading}>Populer Minggu Ini</h2>
      <div className={styles.popWeekGrid}>
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} imageHeight={190} />)
          : destinations.map((dest) => (
              <DestinationCard key={dest._id} destination={dest} imageHeight={190} />
            ))
        }
      </div>
      <div className={styles.popWeekCta}>
        <button className={styles.popWeekBtn} onClick={() => navigate('/jelajah')}>
          Lihat Semua
        </button>
      </div>
    </section>
  );
}
