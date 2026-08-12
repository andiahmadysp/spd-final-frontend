import { useState, useEffect } from 'react';
import DestinationCard from '../common/DestinationCard';
import useScrollReveal from '../../hooks/useScrollReveal';
import { api } from '../../services/api';
import styles from './beranda.module.css';

const TABS = ['Semua', 'Bali', 'Jawa', 'Sumatera', 'Sulawesi', 'NTB', 'Papua'];

export default function RegionSection() {
  const [activeRegion, setActiveRegion] = useState('Semua');
  const [destinations, setDestinations] = useState([]);
  const { ref, revealed } = useScrollReveal();

  useEffect(() => {
    const path = activeRegion === 'Semua'
      ? '/destinations?limit=6'
      : `/destinations/region/${activeRegion}`;
    api.get(path)
      .then((data) => setDestinations(data.destinations || []))
      .catch(() => {});
  }, [activeRegion]);

  return (
    <section ref={ref} className={`${styles.regionSection} reveal ${revealed ? 'revealed' : ''}`}>
      <div className={styles.sectionHead}>
        <span className="sectionEyebrow">Per Wilayah</span>
        <h2 className={styles.regionHeading}>Temukan per Wilayah</h2>
      </div>
      <div className={styles.regionTabs}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveRegion(tab)}
            className={activeRegion === tab ? styles.regionTabActive : styles.regionTab}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className={styles.regionGrid}>
        {destinations.map((dest) => (
          <DestinationCard key={dest._id} destination={dest} imageHeight={190} />
        ))}
      </div>
    </section>
  );
}
