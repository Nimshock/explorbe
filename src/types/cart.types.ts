    export interface CartItem {
    id: string;
    title: string;
    price: number;
    image: string;
    quantity: number;
    }

    export interface CartState {
    items: CartItem[];
    discount?: {
        code: string;
        percentage: number;
    };
    shipping?: {
        method: string;
        cost: number;
    };
    }

    export type CartAction =
    | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'quantity'> }
    | { type: 'REMOVE_ITEM'; payload: { id: string } }
    | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
    | { type: 'CLEAR_CART' }
    | { type: 'APPLY_DISCOUNT'; payload: { code: string; percentage: number } }
    | { type: 'SET_SHIPPING_METHOD'; payload: { method: string; cost: number } };