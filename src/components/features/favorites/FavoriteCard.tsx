    import { Heart, MapPin, Calendar } from 'lucide-react';
    import { Link } from 'react-router-dom';
    import type { Favorite } from '../../../types/favorites.types';

    interface FavoriteCardProps {
    favorite: Favorite;
    onRemove: (id: string) => void;
    }

    export const FavoriteCard = ({ favorite, onRemove }: FavoriteCardProps) => {
    const handleRemove = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onRemove(favorite.id);
    };


    const addedDate = new Date(favorite.addedAt).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });


    const getCategoryDisplay = (category: string) => {
        const categoryMap: Record<string, string> = {
        'tourism.attraction': 'Atracción',
        'entertainment.museum': 'Museo',
        'building.place_of_worship': 'Lugar de Culto',
        'building.historic': 'Histórico',
        'entertainment.culture': 'Cultural',
        'leisure': 'Ocio',
        'leisure.park': 'Parque',
        'attraction': 'Atracción',
        };
        return categoryMap[category] || category;
    };

    return (
        <Link
        to={`/product/${favorite.id}`}
        className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-200 hover:border-ocean-300"
        >

        <div className="relative h-48 overflow-hidden bg-gray-200">
            <img
            src={favorite.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'}
            alt={favorite.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            

            <button
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-white/90 hover:bg-white p-2 rounded-full transition-colors 
            shadow-md hover:shadow-lg"
            aria-label="Quitar de favoritos"
            >
            <Heart className="w-5 h-5 fill-red-500 text-red-500" />
            </button>


            {favorite.category && (
            <div className="absolute bottom-2 left-2">
                <span className="bg-ocean-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                {getCategoryDisplay(favorite.category)}
                </span>
            </div>
            )}
        </div>

        <div className="p-4">
            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-ocean-600 transition-colors line-clamp-2">
            {favorite.name}
            </h3>


            {favorite.location && (
            <div className="flex items-start gap-2 text-sm text-gray-600 mb-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-ocean-600" />
                <span className="line-clamp-1">
                {favorite.location.city && favorite.location.country
                    ? `${favorite.location.city}, ${favorite.location.country}`
                    : favorite.location.address || 'Ubicación no disponible'}
                </span>
            </div>
            )}


            <div className="flex items-center gap-2 text-xs text-gray-500 border-t border-gray-200 pt-3">
            <Calendar className="w-4 h-4" />
            <span>Guardado el {addedDate}</span>
            </div>
        </div>
        </Link>
    );
    };