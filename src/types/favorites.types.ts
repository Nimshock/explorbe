    export interface FavoriteItem {
    id: string;
    name: string;
    category: string;
    location: {
        lat: number;
        lon: number;
        address?: string;
        city?: string;
        country?: string;
    };
    image?: string;
    addedAt: number; 
    }


    export type Favorite = FavoriteItem;