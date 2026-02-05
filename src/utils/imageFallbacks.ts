    export const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {

    'tourism.attraction': 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
    'tourism.sights': 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
    

    'entertainment.museum': 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800',
    'entertainment.culture': 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800',
    

    'building.place_of_worship': 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
    'religion': 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    

    'building.historic': 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800',
    'historic': 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800',
    

    'entertainment': 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=800',
    'leisure': 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
    

    'building': 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800',
    'architecture': 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800',
    

    'default': 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
    };

    export const getCategoryFallbackImage = (categories: string[]): string => {
    if (!categories || categories.length === 0) {
        return CATEGORY_FALLBACK_IMAGES['default'];
    }


    for (const category of categories) {
        if (CATEGORY_FALLBACK_IMAGES[category]) {
        return CATEGORY_FALLBACK_IMAGES[category];
        }
    }


    for (const category of categories) {
        const baseCategory = category.split('.')[0];
        if (CATEGORY_FALLBACK_IMAGES[baseCategory]) {
        return CATEGORY_FALLBACK_IMAGES[baseCategory];
        }
    }


    return CATEGORY_FALLBACK_IMAGES['default'];
    };

    export const getImageCacheKey = (attractionId: string): string => {
    return `tripspot_image_${attractionId}`;
    };

    export const CACHE_DURATION = 7 * 24 * 60 * 60 * 1000; 

    interface CachedImage {
    url: string;
    timestamp: number;
    }

    export const getCachedImage = (attractionId: string): string | null => {
    try {
        const cacheKey = getImageCacheKey(attractionId);
        const cached = localStorage.getItem(cacheKey);
        
        if (!cached) return null;

        const { url, timestamp }: CachedImage = JSON.parse(cached);
        

        if (Date.now() - timestamp < CACHE_DURATION) {
        return url;
        }


        localStorage.removeItem(cacheKey);
        return null;
    } catch (error) {
        console.error('Error reading image cache:', error);
        return null;
    }
    };

    export const setCachedImage = (attractionId: string, url: string): void => {
    try {
        const cacheKey = getImageCacheKey(attractionId);
        const cacheData: CachedImage = {
        url,
        timestamp: Date.now(),
        };
        localStorage.setItem(cacheKey, JSON.stringify(cacheData));
    } catch (error) {
        console.error('Error setting image cache:', error);
    }
    };