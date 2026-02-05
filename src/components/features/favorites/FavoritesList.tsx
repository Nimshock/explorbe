    import { FavoriteCard } from './FavoriteCard';
    import { EmptyFavorites } from './EmptyFavorites';
    import type { Favorite } from '../../../types/favorites.types';

    interface FavoritesListProps {
    favorites: Favorite[];
    onRemoveFavorite: (id: string) => void;
    }

    export const FavoritesList = ({ favorites, onRemoveFavorite }: FavoritesListProps) => {
    if (favorites.length === 0) {
        return <EmptyFavorites />;
    }

    return (
        <div>

        <div className="mb-6 text-center">
            <p className="text-gray-600">
            Tienes{' '}
            <span className="font-semibold text-ocean-600">{favorites.length}</span>{' '}
            {favorites.length === 1 ? 'atracción guardada' : 'atracciones guardadas'}
            </p>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((favorite) => (
            <FavoriteCard
                key={favorite.id}
                favorite={favorite}
                onRemove={onRemoveFavorite}
            />
            ))}
        </div>
        </div>
    );
    };