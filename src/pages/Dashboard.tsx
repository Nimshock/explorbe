    import { useAuth } from '../hooks/useAuth';
    import { useFavorites } from '../hooks/useFavorites';
    import { useCart } from '../hooks/useCart';
    import { User, Heart, ShoppingCart, MapPin, Calendar } from 'lucide-react';
    import { Link } from 'react-router-dom';

    const Dashboard = () => {
    const { user } = useAuth();
    const { favorites } = useFavorites();
    const { itemCount } = useCart();

    return (
        <div className="min-h-screen bg-cream py-12">
        <div className="max-w-7xl mx-auto px-4">

            <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Mi Dashboard
            </h1>
            <p className="text-gray-600">
                Bienvenido de nuevo, {user?.name}!
            </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            <Link
                to="/favorites"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all border border-gray-200 hover:border-nature-300"
            >
                <div className="flex items-center justify-between mb-4">
                <div className="bg-nature-100 p-3 rounded-lg">
                    <Heart className="w-6 h-6 text-nature-600" />
                </div>
                <span className="text-3xl font-bold text-gray-900">{favorites.length}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Mis Favoritos</h3>
                <p className="text-sm text-gray-600">Atracciones guardadas</p>
            </Link>

            <Link
                to="/cart"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all border border-gray-200 hover:border-sunset-300"
            >
                <div className="flex items-center justify-between mb-4">
                <div className="bg-sunset-100 p-3 rounded-lg">
                    <ShoppingCart className="w-6 h-6 text-sunset-600" />
                </div>
                <span className="text-3xl font-bold text-gray-900">{itemCount}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">En mi Carrito</h3>
                <p className="text-sm text-gray-600">Listo para reservar</p>
            </Link>

            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                <div className="bg-ocean-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-ocean-600" />
                </div>
                <span className="text-3xl font-bold text-gray-900">0</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Mis Reservas</h3>
                <p className="text-sm text-gray-600">Próximas aventuras</p>
            </div>
            </div>


            <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
            <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-ocean p-4 rounded-full">
                <User className="w-8 h-8 text-white" />
                </div>
                <div>
                <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
                </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Información de la cuenta</h3>
                <div className="grid md:grid-cols-2 gap-4">
                <div>
                    <p className="text-sm text-gray-600 mb-1">Estado de la cuenta</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-nature-600">
                    <span className="w-2 h-2 bg-nature-600 rounded-full"></span>
                    Activa
                    </span>
                </div>
                <div>
                    <p className="text-sm text-gray-600 mb-1">Miembro desde</p>
                    <p className="text-sm font-medium text-gray-900">Febrero 2026</p>
                </div>
                </div>
            </div>
            </div>


            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones rápidas</h3>
            <div className="flex flex-wrap gap-3">
                <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-ocean-600 hover:bg-ocean-700 text-white px-4 
                py-2 rounded-lg font-medium transition-colors"
                >
                <MapPin className="w-4 h-4" />
                Explorar atracciones
                </Link>
                <Link
                to="/favorites"
                className="inline-flex items-center gap-2 bg-nature-600 hover:bg-nature-700 text-white px-4 
                py-2 rounded-lg font-medium transition-colors"
                >
                <Heart className="w-4 h-4" />
                Ver favoritos
                </Link>
                <Link
                to="/cart"
                className="inline-flex items-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white px-4 
                py-2 rounded-lg font-medium transition-colors"
                >
                <ShoppingCart className="w-4 h-4" />
                Ir al carrito
                </Link>
            </div>
            </div>
        </div>
        </div>
    );
    };

    export default Dashboard;