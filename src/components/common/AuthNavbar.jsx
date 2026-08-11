import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './common.module.css';

const NAV_ITEMS = [
  { label: 'Beranda', path: '/beranda' },
  { label: 'Jelajah', path: '/jelajah' },
  { label: 'Favorit', path: '/favorite' },
];

export default function AuthNavbar() {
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
    <nav className={styles.authNav}>
      <div className={styles.authNavLogo} onClick={() => navigate('/beranda')}>
        Jelajah<span className={styles.authNavLogoAccent}>.</span>
      </div>
      <div className={styles.authNavLinks}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.path}
            href="#"
            onClick={(e) => { e.preventDefault(); navigate(item.path); }}
            className={location.pathname === item.path ? styles.authNavLinkActive : styles.authNavLink}
          >
            {item.label}
          </a>
        ))}
      </div>
      <div className={styles.authNavUserArea}>
        <div className={styles.authNavAvatar} onClick={() => setMenuOpen((v) => !v)}>
          {user?.initials ?? 'A'}
        </div>
        {menuOpen && (
          <div className={styles.authNavDropdown}>
            <a href="#" className={styles.authNavDropItem} onClick={(e) => e.preventDefault()}>
              Profil
            </a>
            <a href="#" className={styles.authNavDropItem} onClick={(e) => e.preventDefault()}>
              Pengaturan
            </a>
            <a
              href="#"
              className={styles.authNavDropItemDanger}
              onClick={(e) => { e.preventDefault(); handleLogout(); }}
            >
              Keluar
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
