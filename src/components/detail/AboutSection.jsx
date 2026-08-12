import styles from './detail.module.css';

export default function AboutSection({ about, howToGet }) {
  if (!about?.length && !howToGet) return null;

  return (
    <>
      {about?.length > 0 && (
        <>
          <span className="sectionEyebrow">Deskripsi</span>
          <h2 className={styles.sectionTitle}>Tentang</h2>
          {about.map((para, i) => (
            <p key={i} className={styles.aboutPara}>{para}</p>
          ))}
        </>
      )}
      {howToGet && (
        <>
          <span className="sectionEyebrow">Akses</span>
          <h2 className={styles.sectionTitle}>Cara Menuju ke Sana</h2>
          <p className={styles.howToGetPara}>{howToGet}</p>
        </>
      )}
    </>
  );
}
