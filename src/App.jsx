import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BerandaPage from './pages/BerandaPage';
import DetailDestinasiPage from './pages/DetailDestinasiPage';
import FavoritePage from './pages/FavoritePage.jsx';
import JelajahPage from './pages/JelajahPage';

export default function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/beranda" element={<ProtectedRoute><BerandaPage /></ProtectedRoute>} />
          <Route path="/destinasi/:id" element={<DetailDestinasiPage />} />
          <Route path="/favorite" element={<ProtectedRoute><FavoritePage /></ProtectedRoute>} />
          <Route path="/jelajah" element={<JelajahPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </FavoritesProvider>
    </AuthProvider>
  );
}
