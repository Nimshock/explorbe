    import { ShoppingCart, CreditCard, Truck, Shield } from 'lucide-react';
    import { Button } from '../../common/Button';
    import { Card } from '../../common/Card';

    interface CartSummaryProps {
    subtotal: number;
    shipping?: number;
    tax?: number;
    total: number;
    itemCount: number;
    onCheckout: () => void;
    isLoading?: boolean;
    }

    export const CartSummary = ({
    subtotal,
    shipping = 0,
    tax = 0,
    total,
    itemCount,
    onCheckout,
    isLoading = false,
    }: CartSummaryProps) => {
    return (
        <Card className="p-6 sticky top-24 bg-white border border-gray-200">

        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-ocean-600" />
            Resumen del pedido
        </h2>


        <div className="space-y-3 mb-6">

            <div className="flex justify-between text-gray-700">
            <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
            <span className="font-semibold">€{subtotal.toFixed(2)}</span>
            </div>


            {shipping > 0 && (
            <div className="flex justify-between text-gray-700">
                <span>Envío</span>
                <span className="font-semibold">€{shipping.toFixed(2)}</span>
            </div>
            )}


            {shipping === 0 && (
            <div className="flex justify-between text-nature-600 font-medium">
                <span className="flex items-center gap-1">
                <Truck className="w-4 h-4" />
                Envío
                </span>
                <span className="font-bold">GRATIS</span>
            </div>
            )}


            {tax > 0 && (
            <div className="flex justify-between text-gray-700">
                <span>IVA (21%)</span>
                <span className="font-semibold">€{tax.toFixed(2)}</span>
            </div>
            )}
        </div>


        <div className="border-t border-gray-200 my-4"></div>


        <div className="flex justify-between items-center mb-6">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-ocean-600">
            €{total.toFixed(2)}
            </span>
        </div>


        <Button
            onClick={onCheckout}
            disabled={isLoading}
            className="w-full bg-sunset-500 hover:bg-sunset-600 text-white font-bold py-3 rounded-lg transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
            <CreditCard className="w-5 h-5" />
            {isLoading ? 'Procesando...' : 'Proceder al pago'}
        </Button>


        <div className="mt-6 space-y-2 text-sm text-gray-600">
            <div className="flex items-start gap-2">
            <Truck className="w-4 h-4 mt-0.5 shrink-0 text-nature-600" />
            <p>Envío gratis en pedidos superiores a €50</p>
            </div>
            <div className="flex items-start gap-2">
            <ShoppingCart className="w-4 h-4 mt-0.5 shrink-0 text-ocean-600" />
            <p>Devoluciones gratis en 30 días</p>
            </div>
            <div className="flex items-start gap-2">
            <Shield className="w-4 h-4 mt-0.5 shrink-0 text-sun-400" />
            <p>Pago seguro con cifrado SSL</p>
            </div>
        </div>
        </Card>
    );
    };