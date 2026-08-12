import styles from './detail.module.css';

export default function VideoEmbed({ videoUrl }) {
  if (!videoUrl) return null;

  return (
    <>
      <span className="sectionEyebrow">Video</span>
      <h2 className={styles.sectionTitle}>Video Destinasi</h2>
      <div className={styles.videoContainer}>
        <iframe
          src={videoUrl}
          title="Video destinasi"
          width="100%"
          height="380"
          style={{ border: 'none', borderRadius: 12 }}
          loading="lazy"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      </div>
    </>
  );
}
