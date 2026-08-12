import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ImagePlaceholder from '../common/ImagePlaceholder';
import useScrollReveal from '../../hooks/useScrollReveal';
import { api } from '../../services/api';
import styles from './beranda.module.css';

export default function EditorPick() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState(null);
  const { ref, revealed } = useScrollReveal();

  useEffect(() => {
    api.get('/destinations/popular')
      .then(({ destinations }) => {
        const sorted = destinations.slice().sort((a, b) => b.rating - a.rating);
        setFeatured(sorted[0] || null);
      })
      .catch(() => {});
  }, []);

  // Section always renders so ref attaches on mount — content fills in when data loads
  return (
    <section ref={ref} className={`${styles.editorSection} reveal ${revealed ? 'revealed' : ''}`}>
      {featured && (
        <>
          <div className={styles.sectionHead}>
            <span className="sectionEyebrow">Pilihan Editor</span>
            <h2 className={styles.editorHeading}>Pilihan Editor Hari Ini</h2>
          </div>
          <div className={styles.editorCard}>
            <div className={styles.editorImageCol}>
              <ImagePlaceholder placeholder={featured.name} category={featured.category} />
            </div>
            <div className={styles.editorInfoCol}>
              <span className={styles.editorBadge}>{featured.category}</span>
              <div className={styles.editorName}>{featured.name}</div>
              <p className={styles.editorDesc}>{featured.city}</p>
              <div className={styles.editorRating}>
                <span className={styles.editorStar}>★</span>
                <span className={styles.editorRatingVal}>{featured.rating}</span>
                <span className={styles.editorReviewCount}>({featured.reviews} ulasan)</span>
              </div>
              <div className={styles.editorCity}>{featured.city}</div>
              <button
                className={styles.editorBtn}
                onClick={() => navigate(`/destinasi/${featured._id}`)}
              >
                Lihat Detail
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
