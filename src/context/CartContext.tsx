    import type { ReactNode } from 'react';
    import { useEffect, useReducer, createContext } from 'react';
    import { cartReducer, initialCartState } from '../reducers/cartReducer';
    import type { CartState, CartItem, CartAction } from '../types/cart.types';

    interface CartContextValue {
    state: CartState;
    dispatch: React.Dispatch<CartAction>;
    items: CartItem[]; 
    itemCount: number; 
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    getItemCount: () => number;
    getCartTotal: () => number;
    }

    export const CartContext = createContext<CartContextValue | undefined>(undefined);

    export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(
        cartReducer,
        initialCartState,
        (initial) => {
        try {
            const stored = localStorage.getItem('tripspot_cart');
            if (!stored) return initial;
            const parsed = JSON.parse(stored);
            

            if (parsed && typeof parsed === 'object' && Array.isArray(parsed.items)) {
            return parsed;
            }
            
            return initial;
        } catch (error) {
            console.error('Error al cargar carrito desde localStorage:', error);
            return initial;
        }
        }
    );

    useEffect(() => {
        try {
        localStorage.setItem('tripspot_cart', JSON.stringify(state));
        } catch (error) {
        console.error('Error al guardar carrito en localStorage:', error);
        }
    }, [state]);

    const addItem = (item: Omit<CartItem, 'quantity'>) => {
        dispatch({ type: 'ADD_ITEM', payload: item });
    };

    const removeItem = (id: string) => {
        dispatch({ type: 'REMOVE_ITEM', payload: { id } });
    };

    const updateQuantity = (id: string, quantity: number) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const getItemCount = () => {
        return state.items.reduce((count, item) => count + item.quantity, 0);
    };

    const getCartTotal = () => {
        return state.items.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const value: CartContextValue = {
        state,
        dispatch,
        items: state.items, 
        itemCount: getItemCount(), 
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemCount,
        getCartTotal,
    };

    return (
        <CartContext.Provider value={value}>
        {children}
        </CartContext.Provider>
    );
    };