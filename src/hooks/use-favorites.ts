'use client';
import { useState, useEffect, useCallback } from 'react';
import type { Adventure } from '@/lib/types';

const FAVORITES_KEY = 'adventure-weaver-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Adventure[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const items = window.localStorage.getItem(FAVORITES_KEY);
      if (items) {
        setFavorites(JSON.parse(items));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  const saveFavorites = (newFavorites: Adventure[]) => {
    try {
      setFavorites(newFavorites);
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage', error);
    }
  };

  const addFavorite = useCallback(
    (adventure: Adventure) => {
      setFavorites(prevFavorites => {
        if (prevFavorites.some(fav => fav.id === adventure.id)) {
          return prevFavorites;
        }
        const newFavorites = [adventure, ...prevFavorites];
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
        return newFavorites;
      });
    },
    []
  );

  const removeFavorite = useCallback(
    (adventureId: string) => {
      setFavorites(prevFavorites => {
        const newFavorites = prevFavorites.filter(fav => fav.id !== adventureId);
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
        return newFavorites;
      });
    },
    []
  );

  const isFavorite = useCallback(
    (adventureId: string | undefined) => {
      if (!adventureId) return false;
      return favorites.some(fav => fav.id === adventureId);
    },
    [favorites]
  );

  return { favorites, addFavorite, removeFavorite, isFavorite, isLoaded };
}
