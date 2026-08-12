import { useState, useEffect } from 'react';
import ImagePlaceholder from '../common/ImagePlaceholder';
import useScrollReveal from '../../hooks/useScrollReveal';
import { api } from '../../services/api';
import styles from './beranda.module.css';

export default function ArticleSection() {
  const [articles, setArticles] = useState([]);
  const { ref, revealed } = useScrollReveal();

  useEffect(() => {
    api.get('/articles?limit=3')
      .then(({ articles: a }) => setArticles(a))
      .catch(() => {});
  }, []);

  return (
    <section ref={ref} className={`${styles.articleSection} reveal ${revealed ? 'revealed' : ''}`}>
      <div className={styles.sectionHead}>
        <span className="sectionEyebrow">Artikel</span>
        <h2 className={styles.articleHeading}>Artikel &amp; Tips Perjalanan</h2>
      </div>
      <div className={styles.articleGrid}>
        {articles.map((art) => (
          <div key={art._id} className={styles.articleCard}>
            <div className={styles.articleImageWrap}>
              {art.thumbnail
                ? <img src={art.thumbnail} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <ImagePlaceholder placeholder={art.title} category={art.category} />
              }
            </div>
            <div className={styles.articleBody}>
              <span className={styles.articleBadge}>{art.category}</span>
              <div className={styles.articleTitle}>{art.title}</div>
              <div className={styles.articleMeta}>{art.author} · {art.date}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.articleCta}>
        <button className={styles.articleBtn}>Semua Artikel</button>
      </div>
    </section>
  );
}
