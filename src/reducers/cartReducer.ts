    import type { CartState, CartAction } from '../types/cart.types';

    export const initialCartState: CartState = {
    items: [],
    discount: undefined,
    shipping: undefined,
    };

    export const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case 'ADD_ITEM': {
        const existingIndex = state.items.findIndex(
            (item) => item.id === action.payload.id
        );

        if (existingIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingIndex] = {
            ...updatedItems[existingIndex],
            quantity: updatedItems[existingIndex].quantity + 1,
            };
            return { ...state, items: updatedItems };
        }

        return {
            ...state,
            items: [...state.items, { ...action.payload, quantity: 1 }],
        };
        }

        case 'REMOVE_ITEM':
        return {
            ...state,
            items: state.items.filter((item) => item.id !== action.payload.id),
        };

        case 'UPDATE_QUANTITY': {
        if (action.payload.quantity <= 0) {
            return {
            ...state,
            items: state.items.filter((item) => item.id !== action.payload.id),
            };
        }

        return {
            ...state,
            items: state.items.map((item) =>
            item.id === action.payload.id
                ? { ...item, quantity: action.payload.quantity }
                : item
            ),
        };
        }

        case 'CLEAR_CART':
        return { 
            ...state, 
            items: [],
            discount: undefined,
            shipping: undefined,
        };

        case 'APPLY_DISCOUNT':
        return {
            ...state,
            discount: {
            code: action.payload.code,
            percentage: action.payload.percentage,
            },
        };

        case 'SET_SHIPPING_METHOD':
        return {
            ...state,
            shipping: {
            method: action.payload.method,
            cost: action.payload.cost,
            },
        };

        default:
        return state;
    }
    };


    export const selectCartTotal = (state: CartState): number =>
    state.items.reduce((total, item) => total + item.price * item.quantity, 0);

    export const selectItemCount = (state: CartState): number =>
    state.items.reduce((count, item) => count + item.quantity, 0);

    export const selectSubtotal = (state: CartState): number =>
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    export const selectShippingCost = (state: CartState): number => {
    if (state.shipping) return state.shipping.cost;
    const subtotal = selectSubtotal(state);
    return subtotal >= 50 ? 0 : 10;
    };

    export const selectTax = (state: CartState): number => {
    const subtotal = selectSubtotal(state);
    return subtotal * 0.21;
    };

    export const selectFinalTotal = (state: CartState): number => {
    const subtotal = selectSubtotal(state);
    const shipping = selectShippingCost(state);
    const tax = selectTax(state);
    const discount = state.discount ? (subtotal * state.discount.percentage) / 100 : 0;
    return subtotal + shipping + tax - discount;
    };