    import { useParams, useNavigate } from 'react-router-dom';
    import { useState } from 'react';
    import { ArrowLeft, MapPin, Clock, Users, Heart } from 'lucide-react';
    import { useAttraction } from '../hooks/useAttraction';
    import { useCart } from '../hooks/useCart';
    import { useFavorites } from '../hooks/useFavorites';
    import { useToast } from '../hooks/useToast';
    import { Button } from '../components/common/Button';
    import { Badge } from '../components/common/Badge';
    import { Skeleton } from '../components/common/Skeleton';
    import { InteractiveMap } from '../components/features/map/InteractiveMap';

    interface EnrichedAttractionData {
    description?: string;
    wikiUrl?: string;
    }

    export const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();
    const { showToast } = useToast();

    const { attraction, loading, error } = useAttraction(id || '');

    const [reviewCount] = useState(() => 1000 + Math.floor(Math.random() * 9000));

    const handleAddToCart = () => {
        if (!attraction) return;

        addItem({
        id: attraction.id,
        title: attraction.name,
        price: 15.0,
        image: attraction.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
        });

        showToast('¡Añadido al carrito!', 'success');
    };

    const handleToggleFavorite = () => {
        if (!attraction) return;

        const isCurrentlyFavorite = isFavorite(attraction.id);

        if (isCurrentlyFavorite) {
        removeFavorite(attraction.id);
        showToast('Eliminado de favoritos', 'info');
        } else {
        addFavorite({
            id: attraction.id,
            name: attraction.name,
            category: attraction.category || 'attraction',
            location: attraction.location,
            image: attraction.image,
            addedAt: Date.now(),
        });
        showToast('¡Añadido a favoritos!', 'success');
        }
    };

    if (loading) {
        return (
        <div className="min-h-screen bg-cream">
            <div className="relative h-96">
            <Skeleton variant="rectangular" className="w-full h-full" />
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                <Skeleton variant="text" className="h-10 w-3/4" />
                <Skeleton variant="text" className="h-6 w-1/2" />
                <Skeleton variant="text" className="h-32 w-full" />
                </div>

                <div className="lg:col-span-1">
                <Skeleton variant="rectangular" className="h-64 w-full rounded-lg" />
                </div>
            </div>
            </div>
        </div>
        );
    }

    if (error || !attraction) {
        return (
        <div className="min-h-screen bg-cream flex items-center justify-center">
            <div className="text-center max-w-md px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {error || 'Atracción no encontrada'}
            </h2>
            <Button onClick={() => navigate('/shop')} variant="primary">
                Volver a explorar
            </Button>
            </div>
        </div>
        );
    }

    const isInFavorites = isFavorite(attraction.id);

    const getCategoryDisplay = (category: string) => {
        const categoryMap: Record<string, string> = {
        'tourism.attraction': 'Atracción Turística',
        'entertainment.museum': 'Museo',
        'building.place_of_worship': 'Lugar de Culto',
        'building.historic': 'Edificio Histórico',
        'entertainment.culture': 'Cultural',
        'leisure': 'Ocio',
        'leisure.park': 'Parque',
        };
        return categoryMap[category] || category;
    };

    const enrichedData = attraction as typeof attraction & EnrichedAttractionData;
    const attractionDescription = enrichedData.description || 'Descubre esta increíble atracción turística. Una experiencia única que no te puedes perder.';
    const attractionWikiUrl = enrichedData.wikiUrl;

    return (
        <div className="min-h-screen bg-cream">

        <div className="relative h-96">
            <img
            src={attraction.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200'}
            alt={attraction.name}
            className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />


            <button
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 bg-white/90 hover:bg-white text-gray-900 px-4 py-2 
            rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg">
            <ArrowLeft className="w-5 h-5" />
            Volver
            </button>

            <button
            onClick={handleToggleFavorite}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white p-3 rounded-full transition-all 
            shadow-md hover:shadow-lg"
            >
            <Heart
                className={`w-6 h-6 ${
                isInFavorites ? 'fill-red-500 text-red-500' : 'text-gray-700'
                }`}
            />
            </button>
        </div>


        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
                {attraction.category && (
                    <Badge variant="ocean" className="mb-3">
                    {getCategoryDisplay(attraction.category)}
                    </Badge>
                )}

                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    {attraction.name}
                </h1>

                {attraction.rating && (
                    <div className="flex items-center gap-2 mb-4">
                    <span className="text-sun-400 text-xl">⭐</span>
                    <span className="text-2xl font-bold text-gray-900">
                        {attraction.rating.toFixed(1)}
                    </span>
                    <span className="text-gray-600">
                        ({reviewCount.toLocaleString()} reseñas)
                    </span>
                    </div>
                )}

                {attraction.location && (
                    <div className="flex items-start gap-2 text-gray-600">
                    <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-ocean-600" />
                    <span>
                        {attraction.location.address ||
                        `${attraction.location.city || ''}, ${attraction.location.country || ''}`.trim()}
                    </span>
                    </div>
                )}
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Descripción</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {attractionDescription}
                </p>

                {attractionWikiUrl && (
                    <a
                    href={attractionWikiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-ocean-600 hover:text-ocean-700 font-medium transition-colors"
                    >
                    Leer más en Wikipedia →
                    </a>
                )}
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Lo más destacado
                </h2>
                <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-gray-700">
                    <span className="text-nature-600 text-xl">✓</span>
                    Guía profesional incluida
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                    <span className="text-nature-600 text-xl">✓</span>
                    Cancelación gratuita hasta 24 horas antes
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                    <span className="text-nature-600 text-xl">✓</span>
                    Entrada sin colas
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                    <span className="text-nature-600 text-xl">✓</span>
                    Disponible en varios idiomas
                    </li>
                </ul>
                </div>

                {attraction.location?.lat && attraction.location?.lon && (
                <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-6 h-6 text-ocean-600" />
                    Ubicación
                    </h2>
                    
                    <InteractiveMap
                    lat={attraction.location.lat}
                    lon={attraction.location.lon}
                    markerTitle={attraction.name}
                    className="h-96 w-full rounded-lg border border-gray-300 shadow-sm"
                    />
                    
                    {attraction.location.address && (
                    <div className="mt-4 p-4 bg-cream rounded-lg">
                        <p className="text-gray-700 text-sm flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-ocean-600" />
                        <span className="font-medium">{attraction.location.address}</span>
                        </p>
                    </div>
                    )}
                </div>
                )}
            </div>

            <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4 border border-gray-200">
                <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">€15.00</span>
                    <span className="text-gray-600">por persona</span>
                    </div>
                </div>

                <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3 text-gray-700">
                    <Clock className="w-5 h-5 text-ocean-600" />
                    <div>
                        <div className="font-medium">Duración:</div>
                        <div className="text-sm text-gray-600">2-3 horas</div>
                    </div>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700">
                    <Users className="w-5 h-5 text-ocean-600" />
                    <div>
                        <div className="font-medium">Disponibilidad:</div>
                        <div className="text-sm text-nature-600 font-medium">Disponible</div>
                    </div>
                    </div>
                </div>

                <Button
                    onClick={handleAddToCart}
                    className="w-full mb-4 bg-sunset-500 hover:bg-sunset-600 text-white"
                    size="lg"
                >
                    🛒 Agregar al carrito
                </Button>

                <div className="border-t pt-4 space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                    <span className="text-nature-600">✓</span>
                    Envío gratis en pedidos superiores a €50
                    </div>
                    <div className="flex items-center gap-2">
                    <span className="text-nature-600">✓</span>
                    Devoluciones gratis en 30 días
                    </div>
                    <div className="flex items-center gap-2">
                    <span className="text-nature-600">✓</span>
                    Pago seguro con cifrado SSL
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
    };

    export default ProductDetail;