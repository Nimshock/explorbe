    import { useMemo } from 'react';
    import { useCart } from './useCart';
    import type { CartItem } from '../types/cart.types'; 
    import {
    selectCartTotal,
    selectItemCount,
    selectSubtotal,
    selectShippingCost,
    selectTax,
    selectFinalTotal,
    } from '../reducers/cartReducer';


    export const useOptimizedCart = () => {
    const { state, dispatch } = useCart(); 

    const cartTotal = useMemo(() => selectCartTotal(state), [state]);
    
    const itemCount = useMemo(() => selectItemCount(state), [state]);

    const subtotal = useMemo(() => selectSubtotal(state), [state]);

    const shipping = useMemo(() => selectShippingCost(state), [state]);
    
    const tax = useMemo(() => selectTax(state), [state]);
    
    const total = useMemo(() => selectFinalTotal(state), [state]);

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

    const applyDiscount = (code: string, percentage: number) => {
        dispatch({ type: 'APPLY_DISCOUNT', payload: { code, percentage } });
    };

    const setShippingMethod = (method: string, cost: number) => {
        dispatch({ type: 'SET_SHIPPING_METHOD', payload: { method, cost } });
    };

    return {
        items: state.items,
        discount: state.discount,
        shippingMethod: state.shipping,
        
        cartTotal,
        itemCount,
        subtotal,
        shipping,
        tax,
        total,
        
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        
        applyDiscount,
        setShippingMethod,
        

        dispatch,
        state,
    };
    };