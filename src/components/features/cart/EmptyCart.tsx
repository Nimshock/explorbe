    import { ShoppingCart, Compass, Mountain, Camera } from 'lucide-react';
    import { useNavigate } from 'react-router-dom';
    import { Button } from '../../common/Button';

    export const EmptyCart = () => {
    const navigate = useNavigate();

    const handleExplore = () => {
        navigate('/shop');
    };

    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-lg 
        shadow-sm border border-gray-200">

        <div className="mb-6 p-6 bg-gray-100 rounded-full">
            <ShoppingCart className="w-16 h-16 text-gray-400" />
        </div>


        <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Tu carrito está vacío
        </h2>


        <p className="text-gray-600 text-center max-w-md mb-8">
            Parece que aún no has agregado nada a tu carrito. Explora nuestras atracciones y encuentra tu próxima aventura.
        </p>


        <Button
            onClick={handleExplore}
            className="bg-sunset-500 hover:bg-sunset-600 text-white px-8 py-3 rounded-lg 
            font-semibold transition-colors shadow-md hover:shadow-lg flex items-center gap-2"
        >
            <Compass className="w-5 h-5" />
            Explorar Atracciones
        </Button>


        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">
            <div className="text-center p-4">
            <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Compass className="w-6 h-6 text-ocean-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Descubre historia y cultura</h3>
            <p className="text-sm text-gray-600">Monumentos y museos</p>
            </div>

            <div className="text-center p-4">
            <div className="bg-nature-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mountain className="w-6 h-6 text-nature-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Naturaleza y relax</h3>
            <p className="text-sm text-gray-600">Parques y playas</p>
            </div>

            <div className="text-center p-4">
            <div className="bg-sun-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Camera className="w-6 h-6 text-sun-500" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Arquitectura impresionante</h3>
            <p className="text-sm text-gray-600">Edificios icónicos</p>
            </div>
        </div>
        </div>
    );
    };