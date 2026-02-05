    import { useNavigate } from 'react-router-dom';
    import { ArrowLeft } from 'lucide-react';
    import { CartItem } from '../components/features/cart/CartItem';
    import { CartSummary } from '../components/features/cart/CartSummary';
    import { EmptyCart } from '../components/features/cart/EmptyCart';
    import { useCart } from '../hooks/useCart';
    import { useToast } from '../hooks/useToast';

    const Cart = () => {
    const navigate = useNavigate();
    const { items, itemCount, updateQuantity, removeItem, clearCart } = useCart();
    const { showToast } = useToast();


    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 50 ? 0 : 10;
    const tax = subtotal * 0.21;
    const totalAmount = subtotal + shipping + tax;

    const handleUpdateQuantity = (id: string, quantity: number) => {
        updateQuantity(id, quantity);
    };

    const handleRemoveItem = (id: string) => {
        removeItem(id);
        showToast('Atracción eliminada del carrito', 'info');
    };

    const handleCheckout = async () => {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        clearCart();
        showToast('¡Compra realizada con éxito! 🎉', 'success');
        navigate('/dashboard');
    };

    if (items.length === 0) {
        return <EmptyCart />;
    }

    return (
        <div className="min-h-screen bg-cream py-8">
        <div className="container mx-auto px-4">

            <div className="mb-8">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-600 
                hover:text-ocean-600 transition-colors mb-4 font-medium"
            >
                <ArrowLeft className="w-5 h-5" />
                Volver
            </button>
            <h1 className="text-3xl font-bold text-gray-900">
                Carrito de Compras
            </h1>
            <p className="text-gray-600 mt-2">
                {itemCount} {itemCount === 1 ? 'atracción' : 'atracciones'} en tu carrito
            </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                />
                ))}
            </div>


            <div className="lg:col-span-1">
                <CartSummary
                subtotal={subtotal}
                shipping={shipping}
                tax={tax}
                total={totalAmount}
                itemCount={itemCount}
                onCheckout={handleCheckout}
                />
            </div>
            </div>
        </div>
        </div>
    );
    };

    export default Cart;