import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!user) { setFavorites([]); return; }
    api.get('/favorites')
      .then(({ favorites: favs }) => setFavorites(favs))
      .catch(() => {});
  }, [user]);

  const isFavorite = (id) => favorites.some((f) => f.id === id || f._id === id);

  const addFavorite = async (dest) => {
    const destId = dest._id || dest.id;
    if (isFavorite(destId)) return;
    await api.post(`/favorites/${destId}`);
    setFavorites((prev) => [dest, ...prev]);
  };

  const removeFavorite = async (id) => {
    await api.delete(`/favorites/${id}`);
    setFavorites((prev) => prev.filter((f) => f.id !== id && f._id !== id));
  };

  const toggleFavorite = async (dest) => {
    const destId = dest._id || dest.id;
    if (isFavorite(destId)) {
      await removeFavorite(destId);
    } else {
      await addFavorite(dest);
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
