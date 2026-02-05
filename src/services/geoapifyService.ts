    import type { Attraction } from '../types/attraction.types';

    const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;
    const BASE_URL = 'https://api.geoapify.com/v2/places';

    if (!API_KEY) {
    console.error('⚠️ VITE_GEOAPIFY_API_KEY is not defined');
    }


    interface GeoapifyPlace {
    type: string;
    properties: {
        place_id: string;
        name?: string;
        categories: string[];
        formatted?: string;
        address_line1?: string;
        city?: string;
        country?: string;
        lat: number;
        lon: number;
        distance?: number;
        datasource?: {
        raw?: {
            image?: string;
        };
        };
    };
    geometry: {
        type: string;
        coordinates: [number, number];
    };
    }

    interface GeoapifyResponse {
    type: string;
    features: GeoapifyPlace[];
    }


    const attractionsCache = new Map<string, Attraction>();

    const cacheAttraction = (attraction: Attraction): void => {
    attractionsCache.set(attraction.id, attraction);
    };

    const getFromCache = (id: string): Attraction | null => {
    return attractionsCache.get(id) || null;
    };


    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
    };

    const removeDuplicates = (attractions: Attraction[]): Attraction[] => {
    const seen = new Map<string, Attraction>();
    
    return attractions.filter(attraction => {
        const normalizedName = attraction.name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, ' ');
        
        for (const existingAttraction of seen.values()) {
        const existingNormalizedName = existingAttraction.name
            .toLowerCase()
            .trim()
            .replace(/\s+/g, ' ');
        
        const isSimilarName = normalizedName === existingNormalizedName;
        
        const distance = calculateDistance(
            attraction.location.lat,
            attraction.location.lon,
            existingAttraction.location.lat,
            existingAttraction.location.lon
        );
        
        if (isSimilarName && distance < 0.05) {
            console.log(`⚠️ Duplicate removed: "${attraction.name}"`);
            return false;
        }
        }
        
        seen.set(attraction.id, attraction);
        return true;
    });
    };

    const mapGeoapifyToAttraction = (place: GeoapifyPlace): Attraction => {
    const categories = place.properties.categories || [];
    const primaryCategory = categories[0] || 'attraction';

    return {
        id: place.properties.place_id,
        name: place.properties.name || 'Lugar sin nombre',
        category: primaryCategory,
        location: {
        lat: place.properties.lat,
        lon: place.properties.lon,
        address: place.properties.formatted || place.properties.address_line1,
        city: place.properties.city,
        country: place.properties.country,
        },
        distance: place.properties.distance,
        image: place.properties.datasource?.raw?.image,
    };
    };


    const CITY_COORDINATES: Record<string, { lat: number; lon: number }> = {
    madrid: { lat: 40.4168, lon: -3.7038 },
    barcelona: { lat: 41.3851, lon: 2.1734 },
    parís: { lat: 48.8566, lon: 2.3522 },
    paris: { lat: 48.8566, lon: 2.3522 },
    londres: { lat: 51.5074, lon: -0.1278 },
    london: { lat: 51.5074, lon: -0.1278 },
    roma: { lat: 41.9028, lon: 12.4964 },
    rome: { lat: 41.9028, lon: 12.4964 },
    'nueva york': { lat: 40.7128, lon: -74.0060 },
    'new york': { lat: 40.7128, lon: -74.0060 },
    tokio: { lat: 35.6762, lon: 139.6503 },
    tokyo: { lat: 35.6762, lon: 139.6503 },
    dubái: { lat: 25.2048, lon: 55.2708 },
    dubai: { lat: 25.2048, lon: 55.2708 },
    };

    export const POPULAR_CITIES = [
    'Madrid',
    'Barcelona',
    'París',
    'Londres',
    'Roma',
    'Nueva York',
    'Tokio',
    'Dubái'
    ];

    export const GEOAPIFY_CATEGORIES = [
    'tourism.attraction',
    'entertainment.museum',
    'building.historic',
    'building.place_of_worship',
    'leisure.park',
    ];


    export const searchAttractions = async (
    city: string,
    limit: number = 50
    ): Promise<Attraction[]> => {
    try {
        if (!API_KEY) {
        console.error('Geoapify API key is missing');
        return [];
        }

        const cityLower = city.toLowerCase();
        const coords = CITY_COORDINATES[cityLower];
        
        if (!coords) {
        console.error(`City "${city}" not found`);
        return [];
        }

        console.log(`🔍 Searching attractions in ${city}...`);

        const categories = GEOAPIFY_CATEGORIES.join(',');
        
        const params = new URLSearchParams({
        categories,
        filter: `circle:${coords.lon},${coords.lat},5000`,
        bias: `proximity:${coords.lon},${coords.lat}`,
        limit: limit.toString(),
        apiKey: API_KEY,
        });

        const response = await fetch(`${BASE_URL}?${params}`);

        if (!response.ok) {
        console.error('Geoapify API error:', response.status);
        return [];
        }

        const data: GeoapifyResponse = await response.json();

        if (!data.features || data.features.length === 0) {
        console.log(`No attractions found in ${city}`);
        return [];
        }

        const validPlaces = data.features.filter(
        (place) => place.properties.name && place.properties.name !== 'Lugar sin nombre'
        );

        const attractions = validPlaces.map(mapGeoapifyToAttraction);
        const uniqueAttractions = removeDuplicates(attractions);

        uniqueAttractions.forEach(cacheAttraction);

        console.log(`✅ Found ${uniqueAttractions.length} unique attractions in ${city}`);
        return uniqueAttractions;
    } catch (error) {
        console.error('Error searching attractions:', error);
        return [];
    }
    };

    export const getAttractionById = async (placeId: string): Promise<Attraction | null> => {
    try {
        const cached = getFromCache(placeId);
        if (cached) {
        console.log('✅ Loaded from cache:', cached.name);
        return cached;
        }

        if (!API_KEY) {
        console.error('Geoapify API key is missing');
        return null;
        }

        const params = new URLSearchParams({
        id: placeId,
        apiKey: API_KEY,
        });

        const response = await fetch(`${BASE_URL}?${params}`);

        if (!response.ok) {
        console.error('Geoapify API error:', response.status);
        return null;
        }

        const data: GeoapifyResponse = await response.json();

        if (!data.features || data.features.length === 0) {
        return null;
        }

        const attraction = mapGeoapifyToAttraction(data.features[0]);
        cacheAttraction(attraction);

        return attraction;
    } catch (error) {
        console.error('Error getting attraction by ID:', error);
        return null;
    }
    };

    export const getAttractionsByLocation = async (
    lat: number,
    lon: number,
    radius: number = 5000,
    limit: number = 50
    ): Promise<Attraction[]> => {
    try {
        if (!API_KEY) return [];

        const categories = GEOAPIFY_CATEGORIES.join(',');

        const params = new URLSearchParams({
        categories,
        filter: `circle:${lon},${lat},${radius}`,
        bias: `proximity:${lon},${lat}`,
        limit: limit.toString(),
        apiKey: API_KEY,
        });

        const response = await fetch(`${BASE_URL}?${params}`);

        if (!response.ok) return [];

        const data: GeoapifyResponse = await response.json();

        if (!data.features || data.features.length === 0) return [];

        const validPlaces = data.features.filter((place) => place.properties.name);
        const attractions = validPlaces.map(mapGeoapifyToAttraction);
        const uniqueAttractions = removeDuplicates(attractions);

        uniqueAttractions.forEach(cacheAttraction);

        return uniqueAttractions;
    } catch (error) {
        console.error('Error searching by location:', error);
        return [];
    }
    };

    export const clearCache = (): void => {
    attractionsCache.clear();
    console.log('🗑️ Cache cleared');
    };