import { useNavigate } from 'react-router-dom';
import ImagePlaceholder from '../common/ImagePlaceholder';
import { categories } from '../../data/categories';
import styles from './landing.module.css';

export default function CategoryGrid() {
  const navigate = useNavigate();

  return (
    <section className={styles.catSection}>
      <span className="sectionEyebrow">Kategori</span>
      <h2 className={styles.catHeading}>Jelajahi Berdasarkan Kategori</h2>
      <div className={styles.catGrid}>
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={styles.catCard}
            onClick={() => navigate(`/jelajah?category=${cat.name}`)}
          >
            <div className={styles.catImageWrap}>
              <ImagePlaceholder placeholder={cat.name} category={cat.name} />
            </div>
            <div className={styles.catBody}>
              <div className={styles.catName}>{cat.name}</div>
              <div className={styles.catCount}>{cat.count} destinasi</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
