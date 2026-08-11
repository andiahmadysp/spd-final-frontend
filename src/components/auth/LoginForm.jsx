import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from './auth.module.css';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pwVisible, setPwVisible] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/beranda');
    } catch (err) {
      setError(err.message || 'Login gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authFormInner}>
      <div className={styles.authBrandName}>
        Jelajah<span className={styles.authBrandAccent}>.</span>
      </div>
      <div className={styles.authBrandSub}>Panduan wisata digital Indonesia</div>

      <h1 className={styles.authHeading}>Masuk ke Akun Anda</h1>
      <p className={styles.authSubHeading}>Akses semua fitur Jelajah</p>

      {error && (
        <div style={{ color: '#d64545', fontSize: 13, marginBottom: 12, padding: '8px 12px', background: '#fff0f0', borderRadius: 6 }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.authForm}>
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
          <div className={styles.authPasswordWrap}>
            <input
              type={pwVisible ? 'text' : 'password'}
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.authInputPassword}
              required
            />
            <button
              type="button"
              className={styles.authEyeBtn}
              onClick={() => setPwVisible((v) => !v)}
            >
              {pwVisible ? <EyeOff size={19} color="#666666" /> : <Eye size={19} color="#666666" />}
            </button>
          </div>
        </div>

        <div className={styles.authForgotRow}>
          <a href="#" className={styles.authForgotLink}>Lupa kata sandi?</a>
        </div>

        <button type="submit" className={styles.authBtnPrimary} disabled={loading}>
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

      <p className={styles.authSwitchText}>
        Belum punya akun?{' '}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); navigate('/register'); }}
          className={styles.authSwitchLink}
        >
          Daftar sekarang
        </a>
      </p>
    </div>
  );
}
