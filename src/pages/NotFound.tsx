    import { Link } from 'react-router-dom';
    import { Home, Compass } from 'lucide-react';

    const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center px-4 max-w-lg">

            <h1 className="text-9xl font-bold text-gray-300 mb-4">404</h1>
            

            <div className="mb-6">
            <Compass className="w-20 h-20 mx-auto text-ocean-600 opacity-50" />
            </div>


            <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Página no encontrada
            </h2>


            <p className="text-gray-600 mb-8">
            La página que buscas no existe o fue movida. Parece que te has perdido en tu aventura.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
            <Link
                to="/"
                className="inline-flex items-center gap-2 bg-ocean-600 text-white px-6 py-3 rounded-lg 
                font-semibold hover:bg-ocean-700 transition-colors shadow-md hover:shadow-lg"
            >
                <Home className="w-5 h-5" />
                Volver al inicio
            </Link>
            
            <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-sunset-500 text-white px-6 py-3 rounded-lg
                font-semibold hover:bg-sunset-600 transition-colors shadow-md hover:shadow-lg"
            >
                <Compass className="w-5 h-5" />
                Explorar atracciones
            </Link>
            </div>
        </div>
        </div>
    );
    };

    export default NotFound;