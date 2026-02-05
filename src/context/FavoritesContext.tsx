    import { createContext, useState, useEffect } from 'react';
    import type { ReactNode } from 'react';
    import type { FavoriteItem } from '../types/favorites.types';

    interface FavoritesContextValue {
    favorites: FavoriteItem[];
    addFavorite: (item: FavoriteItem) => void;
    removeFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
    clearFavorites: () => void;
    }

    export const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

    export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
    const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
        try {
        const stored = localStorage.getItem('tripspot_favorites');
        if (!stored) return [];
        const parsed = JSON.parse(stored);
        
        if (Array.isArray(parsed)) {
            return parsed;
        }
        
        return [];
        } catch (error) {
        console.error('Error al cargar favoritos:', error);
        return [];
        }
    });

    useEffect(() => {
        try {
        localStorage.setItem('tripspot_favorites', JSON.stringify(favorites));
        console.log('✅ Favoritos guardados:', favorites.length); // Debug
        } catch (error) {
        console.error('Error al guardar favoritos:', error);
        }
    }, [favorites]);

    const addFavorite = (item: FavoriteItem) => {
        setFavorites((prev) => {

        if (prev.some(fav => fav.id === item.id)) {
            console.log('⚠️ Ya existe en favoritos:', item.name);
            return prev;
        }
        console.log('✅ Añadido a favoritos:', item.name);
        return [...prev, { ...item, addedAt: Date.now() }];
        });
    };

    const removeFavorite = (id: string) => {
        setFavorites((prev) => {
        const filtered = prev.filter((fav) => fav.id !== id);
        console.log('🗑️ Eliminado de favoritos');
        return filtered;
        });
    };

    const isFavorite = (id: string) => {
        return favorites.some((fav) => fav.id === id);
    };

    const clearFavorites = () => {
        setFavorites([]);
    };

    const value: FavoritesContextValue = {
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        clearFavorites,
    };

    return (
        <FavoritesContext.Provider value={value}>
        {children}
        </FavoritesContext.Provider>
    );
    };