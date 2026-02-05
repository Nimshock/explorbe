    export interface Attraction {
    id: string
    name: string
    category: string
    categoryIcon?: string
    location: {
        lat: number
        lon: number
        address?: string
        city?: string
        country?: string
    }
    distance?: number
    rating?: number
    image?: string
    }

    export interface AttractionDetail extends Attraction {
    description?: string
    wikipedia?: string
    website?: string
    phone?: string
    email?: string
    openNow?: boolean
    hours?: string
    photos?: string[]
    tips?: string[]
    }

    export interface AttractionFilters {
    category?: string
    minRating?: number
    maxDistance?: number
    priceLevel?: number
    }