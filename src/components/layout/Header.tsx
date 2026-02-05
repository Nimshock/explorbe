    import { Link } from 'react-router-dom';
    import { ShoppingCart, Heart, User, LogOut, Menu, X } from 'lucide-react';
    import { useState } from 'react';
    import { useCart } from '../../hooks/useCart';
    import { useFavorites } from '../../hooks/useFavorites';
    import { useAuth } from '../../hooks/useAuth';

    export const Header = () => {
    const { itemCount } = useCart();
    const { favorites } = useFavorites(); 
    const { isAuthenticated, logout, user } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMobileMenuOpen(false);
    };

    const favoritesCount = favorites.length; 

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">

            <Link 
                to="/" 
                className="flex items-center gap-2"
            >
                <div>
                <img src="../explorbe.svg" alt="LogoExplorbe" className='w-10 h-10'/>
                </div>
                <span className="text-2xl font-bold bg-gradient-ocean bg-clip-text text-transparent">
                Explorbe
                </span>
            </Link>


            <nav className="hidden md:flex items-center gap-8">
                <Link 
                to="/" 
                className="text-gray-700 hover:text-ocean-600 font-medium transition-colors"
                >
                Inicio
                </Link>
                <Link 
                to="/shop" 
                className="text-gray-700 hover:text-ocean-600 font-medium transition-colors"
                >
                Explorar
                </Link>
                <Link 
                to="/about" 
                className="text-gray-700 hover:text-ocean-600 font-medium transition-colors"
                >
                Acerca de
                </Link>
            </nav>


            <div className="flex items-center gap-4">

                <Link 
                to="/favorites" 
                className="relative p-2 text-gray-700 hover:text-ocean-600 transition-colors"
                aria-label="Favoritos"
                >
                <Heart className="w-6 h-6" />
                {favoritesCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-nature-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md">
                    {favoritesCount}
                    </span>
                )}
                </Link>


                <Link 
                to="/cart" 
                className="relative p-2 text-gray-700 hover:text-ocean-600 transition-colors"
                aria-label="Carrito"
                >
                <ShoppingCart className="w-6 h-6" />
                {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-sunset-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md">
                    {itemCount}
                    </span>
                )}
                </Link>


                {isAuthenticated ? (
                <div className="hidden md:flex items-center gap-2">
                    <Link 
                    to="/dashboard" 
                    className="flex items-center gap-2 p-2 text-gray-700 hover:text-ocean-600 transition-colors"
                    >
                    <User className="w-6 h-6" />
                    <span className="hidden lg:inline font-medium">{user?.name}</span>
                    </Link>
                    <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 rounded-lg transition-colors"
                    >
                    <LogOut className="w-5 h-5" />
                    <span className="hidden lg:inline">Cerrar sesión</span>
                    </button>
                </div>
                ) : (
                <Link 
                    to="/login" 
                    className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-ocean-600 hover:bg-ocean-700 text-white rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
                >
                    Iniciar sesión
                </Link>
                )}


                <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-700 hover:text-ocean-600 transition-colors"
                aria-label="Menú"
                >
                {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                ) : (
                    <Menu className="w-6 h-6" />
                )}
                </button>
            </div>
            </div>


            {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 space-y-2 animate-fade-in">
                <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-cream rounded-lg transition-colors"
                >
                Inicio
                </Link>
                <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-cream rounded-lg transition-colors"
                >
                Explorar
                </Link>
                <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-cream rounded-lg transition-colors"
                >
                Acerca de
                </Link>

                {isAuthenticated ? (
                <>
                    <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-cream rounded-lg transition-colors"
                    >
                    Mi Dashboard
                    </Link>
                    <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                    Cerrar sesión
                    </button>
                </>
                ) : (
                <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 bg-ocean-600 text-white text-center rounded-lg font-semibold"
                >
                    Iniciar sesión
                </Link>
                )}
            </nav>
            )}
        </div>
        </header>
    );
    };