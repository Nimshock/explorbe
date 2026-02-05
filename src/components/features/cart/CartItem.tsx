    import { Minus, Plus, Trash2 } from 'lucide-react';
    import { Card } from '../../common/Card';
    import type { CartItem as CartItemType } from '../../../types/cart.types';

    interface CartItemProps {
    item: CartItemType;
    onUpdateQuantity: (id: string, quantity: number) => void;
    onRemove: (id: string) => void;
    disabled?: boolean;
    }

    export const CartItem = ({
    item,
    onUpdateQuantity,
    onRemove,
    disabled = false,
    }: CartItemProps) => {
    const subtotal = item.price * item.quantity;

    const handleIncrement = () => {
        onUpdateQuantity(item.id, item.quantity + 1);
    };

    const handleDecrement = () => {
        if (item.quantity > 1) {
        onUpdateQuantity(item.id, item.quantity - 1);
        }
    };

    const handleRemove = () => {
        onRemove(item.id);
    };

    return (
        <Card className="p-4 bg-white border border-gray-200">
        <div className="flex gap-4">

            <img
            src={item.image}
            alt={item.title}
            className="w-24 h-24 object-cover rounded-lg border border-gray-200"
            />


            <div className="flex-1 min-w-0">

            <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                {item.title}
            </h3>


            <p className="text-sm text-gray-600 mb-3 hidden sm:block">
                €{item.price.toFixed(2)} c/u
            </p>


            <div className="flex items-center gap-3">

                <button
                onClick={handleDecrement}
                disabled={disabled || item.quantity === 1}
                className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Decrementar cantidad"
                >
                <Minus className="w-4 h-4 text-gray-700" />
                </button>


                <span className="font-semibold text-gray-900 min-w-8 text-center">
                {item.quantity}
                </span>


                <button
                onClick={handleIncrement}
                disabled={disabled}
                className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Incrementar cantidad"
                >
                <Plus className="w-4 h-4 text-gray-700" />
                </button>


                <button
                onClick={handleRemove}
                disabled={disabled}
                className="ml-auto p-2 text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Eliminar del carrito"
                >
                <Trash2 className="w-5 h-5" />
                </button>
            </div>
            </div>


            <div className="text-right hidden sm:block">
            <p className="font-bold text-lg text-gray-900">
                €{subtotal.toFixed(2)}
            </p>
            </div>
        </div>


        <div className="flex justify-between items-center mt-3 sm:hidden pt-3 border-t border-gray-200">
            <p className="text-sm text-gray-600">
            €{item.price.toFixed(2)} c/u
            </p>
            <p className="font-bold text-gray-900">
            €{subtotal.toFixed(2)}
            </p>
        </div>
        </Card>
    );
    };