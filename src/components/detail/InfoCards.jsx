import styles from './detail.module.css';

export default function InfoCards({ hours, price, bestTime, duration }) {
  const cards = [
    {
      label: 'Jam Buka',
      value: hours,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
          <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" />
        </svg>
      ),
    },
    {
      label: 'Harga Tiket',
      value: price,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
          <rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" />
        </svg>
      ),
    },
    {
      label: 'Waktu Terbaik',
      value: bestTime,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
        </svg>
      ),
    },
    {
      label: 'Estimasi Durasi',
      value: duration,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
          <path d="M12 6v6l4 2" /><circle cx="12" cy="12" r="9" />
        </svg>
      ),
    },
  ].filter((c) => c.value);

  if (!cards.length) return null;

  return (
    <>
      <span className="sectionEyebrow">Ringkasan</span>
      <h2 className={styles.sectionTitle}>Informasi Penting</h2>
      <div className={styles.infoCards}>
        {cards.map((card) => (
          <div key={card.label} className={styles.infoCard}>
            {card.icon}
            <div className={styles.infoCardLabel}>{card.label}</div>
            <div className={styles.infoCardValue}>{card.value}</div>
          </div>
        ))}
      </div>
    </>
  );
}
