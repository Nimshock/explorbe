    import { Link } from 'react-router-dom';
    import { Heart, ShoppingBag, Trash2, MapPin } from 'lucide-react';
    import { useFavorites } from '../hooks/useFavorites';
    import { useCart } from '../hooks/useCart';
    import { useToast } from '../hooks/useToast';
    import { Card } from '../components/common/Card';
    import { Badge } from '../components/common/Badge';
    import { translateCategory, getCategoryColor } from '../utils/translations';

    const Favorites = () => {
    const { favorites, removeFavorite } = useFavorites();
    const { addItem } = useCart();
    const { showToast } = useToast();

    const handleAddToCart = (favorite: typeof favorites[0]) => {
    addItem({
        id: favorite.id,
        title: favorite.name,
        price: 15.0,
        image: favorite.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
    });
    showToast('¡Añadido al carrito!', 'success');
    };


    const handleRemove = (id: string, name: string) => {
        removeFavorite(id);
        showToast(`"${name}" eliminado de favoritos`, 'info');
    };


    if (favorites.length === 0) {
        return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
            <div className="text-center max-w-md px-4">
            <div className="mb-6">
                <Heart className="w-24 h-24 mx-auto text-gray-300" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                No tienes favoritos
            </h2>
            <p className="text-gray-600 mb-8">
                Explora nuestras atracciones y guarda tus favoritas aquí para acceder fácilmente más tarde.
            </p>
            <Link
                to="/shop"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold 
                hover:bg-blue-700 transition-colors"
            >
                Explorar Atracciones
            </Link>
            </div>
        </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">

            <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Mis Favoritos
            </h1>
            <p className="text-gray-600">
                Tienes {favorites.length} {favorites.length === 1 ? 'atracción favorita' : 'atracciones favoritas'}
            </p>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((favorite) => (
                <Card key={favorite.id} className="overflow-hidden hover:shadow-xl transition-shadow bg-white border border-gray-200">

                <Link to={`/product/${favorite.id}`} className="block relative h-48 overflow-hidden bg-gray-200">
                    <img
                    src={favorite.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'}
                    alt={favorite.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800';
                    }}
                    />
                    
                    {favorite.category && (
                    <div className="absolute top-3 left-3">
                        <Badge variant={getCategoryColor(favorite.category)}>
                        {translateCategory(favorite.category)}
                        </Badge>
                    </div>
                    )}
                </Link>

                <div className="p-4">
                    <Link to={`/product/${favorite.id}`}>
                    <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-900 hover:text-blue-600 transition-colors">
                        {favorite.name}
                    </h3>
                    </Link>

                    {favorite.location && (
                    <div className="flex items-start gap-2 text-sm text-gray-600 mb-4">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                        <p className="line-clamp-2">
                        {favorite.location.address ||
                            `${favorite.location.city || ''}, ${favorite.location.country || ''}`.trim()}
                        </p>
                    </div>
                    )}

                    <div className="flex gap-2">
                    <button
                        onClick={() => handleAddToCart(favorite)}
                        className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                    >
                        <ShoppingBag className="w-4 h-4" />
                        Añadir
                    </button>
                    <button
                        onClick={() => handleRemove(favorite.id, favorite.name)}
                        className="p-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                        aria-label="Eliminar de favoritos"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    </div>
                </div>
                </Card>
            ))}
            </div>
        </div>
        </div>
    );
    };

    export default Favorites;