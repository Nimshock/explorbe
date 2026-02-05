    import { useState, useEffect } from 'react';
    import { unsplashService } from '../services/unplashService';
    import { wikipediaService } from '../services/wikipediaService';
    import {
    getCategoryFallbackImage,
    getCachedImage,
    setCachedImage,
    } from '../utils/imageFallbacks';

    interface UseAttractionImageResult {
    image: string;
    loading: boolean;
    error: boolean;
    }

    export const useAttractionImage = (
    attractionId: string,
    attractionName: string,
    categories: string[],
    existingImage?: string,
    enabled: boolean = true
    ): UseAttractionImageResult => {

    const [image, setImage] = useState<string>(() => 
        existingImage || getCategoryFallbackImage(categories)
    );
    const [loading, setLoading] = useState<boolean>(() => !existingImage && enabled);
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {

        if (!enabled) return;
        if (existingImage) return;
        
        let isMounted = true;

        const loadImage = async () => {
        try {

            const cachedImage = getCachedImage(attractionId);
            if (cachedImage && isMounted) {
            setImage(cachedImage);
            setLoading(false);
            return;
            }

            const category = categories[0] || 'attraction';
            const unsplashImage = await unsplashService.getImageForAttraction(
            attractionName,
            category
            );

            if (unsplashImage && isMounted) {
            setImage(unsplashImage);
            setCachedImage(attractionId, unsplashImage);
            setLoading(false);
            return;
            }

            const wikiSummary = await wikipediaService.getWikipediaSummary(attractionName);
            if (wikiSummary?.thumbnail && isMounted) {
            setImage(wikiSummary.thumbnail);
            setCachedImage(attractionId, wikiSummary.thumbnail);
            setLoading(false);
            return;
            }

            if (isMounted) {
            const fallbackImage = getCategoryFallbackImage(categories);
            setImage(fallbackImage);
            setCachedImage(attractionId, fallbackImage);
            setLoading(false);
            }
        } catch (err) {
            console.error('Error loading attraction image:', err);
            
            if (isMounted) {
            setError(true);
            const fallbackImage = getCategoryFallbackImage(categories);
            setImage(fallbackImage);
            setLoading(false);
            }
        }
        };

        loadImage();

        return () => {
        isMounted = false;
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [attractionId, attractionName, existingImage, enabled]);

    return { image, loading, error };
    };