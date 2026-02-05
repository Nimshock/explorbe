    // src/services/unsplashService.ts

    const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
    const BASE_URL = 'https://api.unsplash.com';


    if (!ACCESS_KEY) {
    console.warn('⚠️ VITE_UNSPLASH_ACCESS_KEY is not defined. Image search will be disabled.');
    }


    interface UnsplashPhoto {
    id: string;
    urls: {
        raw: string;
        full: string;
        regular: string;
        small: string;
        thumb: string;
    };
    alt_description?: string;
    description?: string;
    }

    interface UnsplashSearchResponse {
    total: number;
    total_pages: number;
    results: UnsplashPhoto[];
    }


    let unsplashAvailable = true;
    let rateLimitResetTime: number | null = null;


    const isUnsplashAvailable = (): boolean => {
    if (rateLimitResetTime && Date.now() > rateLimitResetTime) {
        unsplashAvailable = true;
        rateLimitResetTime = null;
        console.log('✅ Unsplash rate limit reset');
    }
    return unsplashAvailable && !!ACCESS_KEY;
    };


    const searchImages = async (
    query: string,
    perPage: number = 5
    ): Promise<string[]> => {
    if (!isUnsplashAvailable()) {
        return [];
    }

    try {
        const response = await fetch(
        `${BASE_URL}/search/photos?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=landscape`,
        {
            headers: {
            Authorization: `Client-ID ${ACCESS_KEY}`,
            },
        }
        );


        if (response.status === 403) {
        unsplashAvailable = false;
        rateLimitResetTime = Date.now() + 3600000; // 1 hora
        console.warn('⚠️ Unsplash rate limit reached. Will retry in 1 hour.');
        return [];
        }

        if (!response.ok) {
        console.error('Unsplash API error:', response.status);
        return [];
        }

        const data: UnsplashSearchResponse = await response.json();
        const images = data.results?.map((result: UnsplashPhoto) => result.urls.regular) || [];

        return images;
    } catch (error) {
        console.error('Error fetching images from Unsplash:', error);
        return [];
    }
    };


    const getImageForAttraction = async (
    attractionName: string,
    category?: string
    ): Promise<string | undefined> => {
    if (!isUnsplashAvailable()) {
        return undefined;
    }

    try {

        const categoryKeyword = category
        ? category.split('.').pop() || 'landmark'
        : 'landmark';
        const query = `${attractionName} ${categoryKeyword} tourist attraction`;

        console.log(`🔍 Searching Unsplash for: "${query}"`);

        const images = await searchImages(query, 1);

        if (images.length > 0) {
        console.log('✅ Unsplash image found');
        return images[0];
        }

        return undefined;
    } catch (error) {
        console.error('Error getting image for attraction:', error);
        return undefined;
    }
    };


    const getImagesByCategory = async (
    category: string,
    count: number = 5
    ): Promise<string[]> => {
    if (!isUnsplashAvailable()) {
        return [];
    }

    try {
        const query = `${category} landmark architecture`;
        return await searchImages(query, count);
    } catch (error) {
        console.error('Error getting images by category:', error);
        return [];
    }
    };

    const getCityImages = async (
    cityName: string,
    count: number = 5
    ): Promise<string[]> => {
    if (!isUnsplashAvailable()) {
        return [];
    }

    try {
        const query = `${cityName} skyline cityscape`;
        return await searchImages(query, count);
    } catch (error) {
        console.error('Error getting city images:', error);
        return [];
    }
    };


    const resetAvailability = (): void => {
    unsplashAvailable = true;
    rateLimitResetTime = null;
    console.log('🔄 Unsplash availability reset');
    };


    const unsplashService = {
    searchImages,
    getImageForAttraction,
    getImagesByCategory,
    getCityImages,
    isUnsplashAvailable,
    resetAvailability,
    };

    export { unsplashService };
    export default unsplashService;