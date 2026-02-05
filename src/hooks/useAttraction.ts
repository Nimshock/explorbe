    import { useState, useEffect } from 'react';
    import { getAttractionById } from '../services/geoapifyService'; 
    import { unsplashService } from '../services/unplashService';
    import { wikipediaService } from '../services/wikipediaService';
    import type { Attraction } from '../types/attraction.types';

    interface UseAttractionResult {
    attraction: Attraction | null;
    loading: boolean;
    error: string | null;
    }

    interface EnrichedAttraction extends Attraction {
    description?: string;
    image?: string;
    wikiUrl?: string;
    }

    export const useAttraction = (placeId: string): UseAttractionResult => {
    const [attraction, setAttraction] = useState<Attraction | null>(null);
    const [loading, setLoading] = useState(!!placeId);
    const [error, setError] = useState<string | null>(
        placeId ? null : 'No place ID provided'
    );

    useEffect(() => {
        if (!placeId) return;

        let isMounted = true;

        const loadAttraction = async () => {
        try {

            const attractionData = await getAttractionById(placeId); 
            
            if (!attractionData) {
            if (isMounted) {
                setError('Atracción no encontrada');
                setLoading(false);
            }
            return;
            }


            let image: string | undefined;
            try {
            const category = attractionData.category || 'attraction';
            image = await unsplashService.getImageForAttraction(
                attractionData.name,
                category
            );
            } catch (err) {
            console.error('Error loading Unsplash image:', err);
            }


            let description: string | undefined;
            let wikiUrl: string | undefined;
            try {
            const wikiData = await wikipediaService.getWikipediaSummary(attractionData.name);
            if (wikiData) {
                description = wikiData.extract;
                wikiUrl = wikiData.url;

                if (!image && wikiData.thumbnail) {
                image = wikiData.thumbnail;
                }
            }
            } catch (err) {
            console.error('Error loading Wikipedia data:', err);
            }


            if (isMounted) {
            const enrichedAttraction: EnrichedAttraction = {
                ...attractionData,
                image,
                description: description || 'No hay información disponible para esta atracción.',
                wikiUrl,
            };

            setAttraction(enrichedAttraction);
            setLoading(false);
            setError(null);
            }
        } catch (err) {
            console.error('Error loading attraction:', err);
            if (isMounted) {
            setError('Error al cargar la atracción. Por favor, intenta de nuevo.');
            setLoading(false);
            }
        }
        };

        loadAttraction();

        return () => {
        isMounted = false;
        };
    }, [placeId]);

    return { attraction, loading, error };
    };