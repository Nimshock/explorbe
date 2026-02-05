    import { useState, useEffect } from 'react';
    import { searchAttractions, POPULAR_CITIES } from '../services/geoapifyService';
    import AttractionGrid from '../components/features/attractions/AttractionGrid';
    import type { Attraction } from '../types/attraction.types';

    export const Shop = () => {
    const [selectedCity, setSelectedCity] = useState<string>(POPULAR_CITIES[0]);
    const [attractions, setAttractions] = useState<Attraction[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadAttractions = async () => {
        setLoading(true);
        setError(null);
        
        try {
            const data = await searchAttractions(selectedCity, 20);
            setAttractions(data);
        } catch (err) {
            console.error('Error cargando atracciones:', err);
            setError('Error al cargar las atracciones. Por favor intenta de nuevo.');
            setAttractions([]);
        } finally {
            setLoading(false);
        }
        };

        loadAttractions();
    }, [selectedCity]);

    return (
        <div className="min-h-screen bg-cream">
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Explorar Atracciones
            </h1>
            <p className="text-xl text-gray-600">
                Descubre lugares increíbles alrededor del mundo
            </p>
            </div>

            <div className="mb-8">
            <div className="flex justify-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {POPULAR_CITIES.map((city) => (
                <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`
                    px-6 py-3 rounded-lg font-semibold whitespace-nowrap 
                    transition-all duration-200 shadow-sm
                    ${selectedCity === city
                        ? 'bg-ocean-600 text-white shadow-lg scale-105 hover:bg-ocean-700'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 hover:border-ocean-300'
                    }
                    `}
                >
                    {city}
                </button>
                ))}
            </div>
            </div>

            {!loading && !error && attractions.length > 0 && (
            <div className="mb-6 text-center">
                <p className="text-gray-600">
                Se {attractions.length === 1 ? 'encontró' : 'encontraron'}{' '}
                <span className="font-semibold text-ocean-600">{attractions.length}</span>{' '}
                {attractions.length === 1 ? 'atracción' : 'atracciones'} en{' '}
                <span className="font-semibold text-gray-900">{selectedCity}</span>
                </p>
            </div>
            )}

            {loading && (
            <div className="text-center py-8">
                <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-lg shadow-sm border border-gray-200">
                <div className="w-5 h-5 border-3 border-ocean-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-600 text-lg">
                    Cargando atracciones de {selectedCity}...
                </p>
                </div>
            </div>
            )}

            {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6 max-w-2xl mx-auto">
                <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                    <h3 className="font-semibold text-red-900 mb-1">Error</h3>
                    <p className="text-red-700">{error}</p>
                    <button
                    onClick={() => setSelectedCity(POPULAR_CITIES[0])}
                    className="mt-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white 
                    rounded-lg text-sm font-medium transition-colors"
                    >
                    Reintentar
                    </button>
                </div>
                </div>
            </div>
            )}

            <AttractionGrid attractions={attractions} loading={loading} />
        </div>
        </div>
    );
    };

    export default Shop;