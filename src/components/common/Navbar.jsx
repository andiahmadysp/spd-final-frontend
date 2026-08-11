import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './common.module.css';

const NAV_LINKS = [
  { label: 'Beranda', to: '/beranda' },
  { label: 'Jelajah', to: '/jelajah' },
  { label: 'Favorit', to: '/favorite' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.navLogo} onClick={() => navigate('/')}>
        Jelajah<span className={styles.navLogoAccent}>.</span>
      </div>
      {user ? (
        <div className={styles.navLinks}>
          {NAV_LINKS.map(({ label, to }) => (
            <a
              key={to}
              href="#"
              onClick={(e) => { e.preventDefault(); navigate(to); }}
              className={location.pathname === to ? styles.navLinkActive : styles.navLink}
            >
              {label}
            </a>
          ))}
        </div>
      ) : (
        <div />
      )}
      {user ? (
        <div className={styles.navUserArea}>
          <div className={styles.navAvatar} onClick={() => setMenuOpen((v) => !v)}>
            {user.initials}
          </div>
          {menuOpen && (
            <div className={styles.navDropdown}>
              <a
                href="#"
                className={styles.navDropItemDanger}
                onClick={(e) => { e.preventDefault(); handleLogout(); }}
              >
                Keluar
              </a>
            </div>
          )}
        </div>
      ) : (
        <div className={styles.navActions}>
          <button className={styles.navBtnGhost} onClick={() => navigate('/login')}>Masuk</button>
          <button className={styles.navBtnPrimary} onClick={() => navigate('/register')}>Daftar</button>
        </div>
      )}
    </nav>
  );
}
