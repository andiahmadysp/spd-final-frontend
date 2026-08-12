import { useState } from 'react';
import styles from './detail.module.css';

function GalleryImg({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = `https://picsum.photos/seed/gallery-fallback/800/600`;
      }}
    />
  );
}

export default function HeroGallery({ name, category, images = [], videoUrl }) {
  const [modalOpen, setModalOpen] = useState(false);
  const slug = (name || 'destination').toLowerCase().replace(/\s+/g, '-');

  const getImg = (idx) =>
    images[idx] || `https://picsum.photos/seed/${slug}-${idx + 1}/800/600`;

  const galleryImgs = Array.from({ length: 12 }, (_, i) =>
    images[i] || `https://picsum.photos/seed/${slug}-${i + 1}/800/600`
  );

  const videoSrc = videoUrl || null;

  return (
    <>
      <div className={styles.heroSection}>
        <div className={styles.heroGrid}>
          <div className={styles.heroMain}>
            {videoSrc ? (
              <video
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            ) : (
              <GalleryImg src={getImg(0)} alt={`Foto utama ${name}`} />
            )}
          </div>
          <div className={styles.heroThumbs}>
            <div className={styles.heroThumb}>
              <GalleryImg src={getImg(videoSrc ? 0 : 1)} alt={`${name} foto 1`} />
            </div>
            <div className={styles.heroThumb}>
              <GalleryImg src={getImg(videoSrc ? 1 : 2)} alt={`${name} foto 2`} />
            </div>
            <div className={styles.heroThumb}>
              <GalleryImg src={getImg(videoSrc ? 2 : 3)} alt={`${name} foto 3`} />
            </div>
            <div className={styles.heroThumbLast}>
              <GalleryImg src={getImg(videoSrc ? 3 : 4)} alt={`${name} foto 4`} />
              <button className={styles.heroMoreBtn} onClick={() => setModalOpen(true)}>
                Lihat Semua Foto ({galleryImgs.length})
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className={styles.galleryModal}>
          <button className={styles.galleryModalClose} onClick={() => setModalOpen(false)}>×</button>
          <div className={styles.galleryModalInner}>
            <div className={styles.galleryModalGrid}>
              {galleryImgs.map((src, i) => (
                <div key={i} className={styles.galleryModalItem}>
                  <GalleryImg src={src} alt={`${name} ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
