    import { Link } from 'react-router-dom';
    import { MapPin } from 'lucide-react';
    import type { Attraction } from '../../../types/attraction.types';
    import { Badge } from '../../common/Badge';
    import { Card } from '../../common/Card';
    import { useAttractionImage } from '../../../hooks/useAttractionImage';
    import { Skeleton } from '../../common/Skeleton';
    import { translateCategory, getCategoryColor } from '../../../utils/translations';

    interface AttractionCardProps {
    attraction: Attraction;
    }

    export const AttractionCard = ({ attraction }: AttractionCardProps) => {
    const categories = attraction.category ? [attraction.category] : ['attraction'];
    const { image, loading: imageLoading } = useAttractionImage(
        attraction.id,
        attraction.name,
        categories,
        attraction.image,
        true
    );

    const formatDistance = (distance?: number) => {
        if (!distance) return null;
        return distance < 1000
        ? `${Math.round(distance)}m`
        : `${(distance / 1000).toFixed(1)}km`;
    };

    return (
        <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-white border border-gray-200 group">
        <Link to={`/product/${attraction.id}`}>

            <div className="relative h-48 overflow-hidden bg-gray-200">
            {imageLoading ? (
                <Skeleton className="w-full h-full" />
            ) : (
                <img
                src={image}
                alt={attraction.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop';
                }}
                loading="lazy"
                />
            )}


            {attraction.category && (
                <div className="absolute top-3 left-3">
                <Badge variant={getCategoryColor(attraction.category)}>
                    {translateCategory(attraction.category)}
                </Badge>
                </div>
            )}


            {attraction.distance && (
                <div className="absolute top-3 right-3 bg-ocean-600/90 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-semibold shadow-md">
                📍 {formatDistance(attraction.distance)}
                </div>
            )}
            </div>


            <div className="p-4">
            <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-900 group-hover:text-ocean-600 transition-colors">
                {attraction.name}
            </h3>


            {attraction.location && (
                <div className="flex items-start gap-2 text-sm text-gray-600 mb-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-ocean-600" />
                <p className="line-clamp-2">
                    {attraction.location.address ||
                    `${attraction.location.city || ''}, ${attraction.location.country || ''}`.trim()}
                </p>
                </div>
            )}

            {attraction.rating && (
                <div className="flex items-center gap-1 text-sm">
                <span className="text-sun-400 font-bold">★</span>
                <span className="font-semibold text-gray-900">
                    {attraction.rating.toFixed(1)}
                </span>
                <span className="text-gray-500">/5</span>
                </div>
            )}
            </div>
        </Link>
        </Card>
    );
    };

    export default AttractionCard;
