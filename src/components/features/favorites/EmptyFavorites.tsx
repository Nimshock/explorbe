    import { Heart } from 'lucide-react';
    import { Link } from 'react-router-dom';

    export const EmptyFavorites = () => {
    return (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">

            <div className="mb-6 flex justify-center">
            <div className="bg-nature-100 p-6 rounded-full">
                <Heart className="w-16 h-16 text-nature-600" />
            </div>
            </div>


            <h2 className="text-3xl font-bold text-gray-900 mb-4">
            No tienes favoritos aún
            </h2>


            <p className="text-gray-600 mb-8">
            Guarda tus atracciones favoritas para acceder a ellas fácilmente más tarde.
            ¡Empieza a explorar!
            </p>


            <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-ocean-600 hover:bg-ocean-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
            >
            Explorar atracciones
            </Link>
        </div>
        </div>
    );
    };