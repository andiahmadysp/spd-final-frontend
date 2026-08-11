import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './auth.module.css';

function calcStrength(pw) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10 && /[A-Z]/.test(pw) && /[0-9]/.test(pw)) s++;
  if (pw.length >= 10 && /[^A-Za-z0-9]/.test(pw) && /[A-Z]/.test(pw) && /[0-9]/.test(pw)) s = 3;
  return Math.min(s, 3);
}

const STRENGTH_COLORS = ['#e8e8e8', '#d64545', '#d89a2e', '#2e9e5b'];
const STRENGTH_LABELS = ['', 'Lemah', 'Sedang', 'Kuat'];

export default function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const score = calcStrength(password);
  const barColor = (idx) => (!password ? '#e8e8e8' : score >= idx ? STRENGTH_COLORS[score] : '#e8e8e8');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPw) { setError('Kata sandi tidak cocok'); return; }
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/beranda');
    } catch (err) {
      setError(err.message || 'Pendaftaran gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authFormInner}>
      <div className={styles.authBrandName}>
        Jelajah<span className={styles.authBrandAccent}>.</span>
      </div>

      <h1 className={styles.authHeading}>Buat Akun Jelajah</h1>
      <p className={styles.authSubHeading}>Gratis selamanya. Tanpa kartu kredit.</p>

      {error && (
        <div style={{ color: '#d64545', fontSize: 13, marginBottom: 12, padding: '8px 12px', background: '#fff0f0', borderRadius: 6 }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.authForm}>
        <div className={styles.authField}>
          <label className={styles.authLabel}>Nama Lengkap</label>
          <input
            type="text"
            placeholder="Nama Anda"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.authInput}
            required
          />
        </div>

        <div className={styles.authField}>
          <label className={styles.authLabel}>Surel</label>
          <input
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.authInput}
            required
          />
        </div>

        <div className={styles.authField}>
          <label className={styles.authLabel}>Kata Sandi</label>
          <input
            type="password"
            placeholder="Buat kata sandi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.authInput}
            required
          />
          <div className={styles.authStrengthBars}>
            <div className={styles.authBar} style={{ background: barColor(1) }} />
            <div className={styles.authBar} style={{ background: barColor(2) }} />
            <div className={styles.authBar} style={{ background: barColor(3) }} />
          </div>
          {password && (
            <div className={styles.authStrengthLabel} style={{ color: STRENGTH_COLORS[score] }}>
              {STRENGTH_LABELS[score]}
            </div>
          )}
        </div>

        <div className={styles.authField}>
          <label className={styles.authLabel}>Konfirmasi Kata Sandi</label>
          <input
            type="password"
            placeholder="Ulangi kata sandi"
            value={confirmPw}
            onChange={(e) => setConfirmPw(e.target.value)}
            className={styles.authInput}
            required
          />
        </div>

        <label className={styles.authCheckboxRow}>
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className={styles.authCheckbox}
            required
          />
          <span className={styles.authCheckboxLabel}>
            Saya setuju dengan{' '}
            <a href="#" className={styles.authTermsLink}>Syarat &amp; Ketentuan</a>
          </span>
        </label>

        <button type="submit" className={styles.authBtnPrimary} disabled={loading}>
          {loading ? 'Memproses...' : 'Daftar Sekarang'}
        </button>
      </form>

      <p className={styles.authSwitchText}>
        Sudah punya akun?{' '}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); navigate('/login'); }}
          className={styles.authSwitchLink}
        >
          Masuk
        </a>
      </p>
    </div>
  );
}
