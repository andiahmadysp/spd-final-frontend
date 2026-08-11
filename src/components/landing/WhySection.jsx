import styles from './landing.module.css';

const features = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
        <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Informasi Terpercaya',
    desc: 'Setiap destinasi diverifikasi tim kami sebelum tampil, jadi kamu bisa berencana dengan yakin.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
        <path d="M3 12a9 9 0 0115-6.7M21 12a9 9 0 01-15 6.7" />
        <path d="M18 3v4h-4M6 21v-4h4" />
      </svg>
    ),
    title: 'Selalu Diperbarui',
    desc: 'Jam operasional, harga, dan ulasan diperbarui rutin supaya informasinya selalu akurat.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
        <rect x="2" y="7" width="20" height="5" />
        <path d="M4 12v8h16v-8" />
        <path d="M12 7v13" />
        <path d="M12 7S9 2 6.5 3.5 8 7 12 7z" />
        <path d="M12 7s3-5 5.5-3.5S16 7 12 7z" />
      </svg>
    ),
    title: 'Gratis Selamanya',
    desc: 'Semua fitur pencarian, ulasan, dan penyimpanan destinasi bisa dipakai tanpa biaya apa pun.',
  },
];

export default function WhySection() {
  return (
    <section className={styles.whySection}>
      <span className="sectionEyebrow">Keunggulan</span>
      <h2 className={styles.whyHeading}>Mengapa Jelajah</h2>
      <div className={styles.whyGrid}>
        {features.map((f) => (
          <div key={f.title} className={styles.whyItem}>
            <div className={styles.whyIconWrap}>{f.icon}</div>
            <div className={styles.whyTitle}>{f.title}</div>
            <p className={styles.whyDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
