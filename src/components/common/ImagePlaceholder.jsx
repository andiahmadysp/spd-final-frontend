import styles from './common.module.css';

export default function ImagePlaceholder({ placeholder = 'image', category, style, src }) {
  const seed = encodeURIComponent((placeholder || category || 'travel').toLowerCase().replace(/\s+/g, '-'));
  const imgSrc = src || `https://picsum.photos/seed/${seed}/800/600`;

  return (
    <img
      src={imgSrc}
      alt={placeholder}
      className={styles.imgContainer}
      style={{ objectFit: 'cover', width: '100%', height: '100%', display: 'block', ...style }}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = `https://picsum.photos/seed/fallback-${seed}/800/600`;
      }}
    />
  );
}
