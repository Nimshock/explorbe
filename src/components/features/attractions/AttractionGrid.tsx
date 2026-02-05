    import AttractionCard from './AttractionCard';
    import type { Attraction } from '../../../types/attraction.types';

    interface AttractionGridProps {
    attractions: Attraction[];
    loading?: boolean;
    }

    const AttractionGrid = ({ attractions, loading = false }: AttractionGridProps) => {
    // Loading state con skeletons
    if (loading) {
        return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-4 animate-pulse border border-gray-200">
                <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                <div className="bg-gray-300 h-4 rounded w-3/4 mb-2"></div>
                <div className="bg-gray-300 h-4 rounded w-1/2"></div>
            </div>
            ))}
        </div>
        );
    }


    if (attractions.length === 0) {
        return (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
            <p className="text-gray-600 text-lg">
            No se encontraron atracciones. Intenta con otra ciudad.
            </p>
        </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {attractions.map((attraction) => (
            <AttractionCard key={attraction.id} attraction={attraction} />
        ))}
        </div>
    );
    };

    export default AttractionGrid;