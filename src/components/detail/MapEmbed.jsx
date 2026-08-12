import styles from './detail.module.css';

export default function MapEmbed({ lat, lng, name }) {
  if (!lat || !lng) return null;

  const delta = 0.05;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

  return (
    <>
      <span className="sectionEyebrow">Lokasi</span>
      <h2 className={styles.sectionTitle}>Peta Lokasi</h2>
      <div className={styles.mapContainer}>
        <iframe
          src={src}
          title={`Peta lokasi ${name}`}
          width="100%"
          height="380"
          style={{ border: 'none', borderRadius: 12 }}
          loading="lazy"
          allowFullScreen
        />
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mapOpenBtn}
        >
          Buka di Google Maps ↗
        </a>
      </div>
    </>
  );
}
