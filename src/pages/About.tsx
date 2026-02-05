    import { MapPin, Heart, Globe, Shield, Users, Zap } from 'lucide-react';

    const About = () => {
    return (
        <div className="min-h-screen bg-cream">

        <section className="bg-gradient-hero text-white py-20">
            <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">Acerca de Explorbe</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed drop-shadow-md">
                Tu plataforma para descubrir las mejores atracciones turísticas del mundo.
                Exploramos, curamos y te conectamos con experiencias inolvidables.
            </p>
            </div>
        </section>


        <section className="py-16 bg-sand">
            <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Misión</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                En Explorbe, creemos que cada viaje debe ser memorable. Nuestra misión es 
                simplificar la búsqueda de atracciones turísticas, ofreciéndote información 
                verificada, imágenes de calidad y experiencias auténticas en cada destino.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                Conectamos viajeros con lugares únicos, desde monumentos históricos hasta 
                joyas ocultas, todo en una plataforma fácil de usar.
                </p>
            </div>
            </div>
        </section>


        <section className="py-16 bg-sand">
            <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                ¿Por qué elegir Explorbe?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center border border-gray-200">
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-ocean-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Descubrimiento Fácil
                </h3>
                <p className="text-gray-600">
                    Encuentra atracciones turísticas por ubicación, categoría o popularidad 
                    con nuestro buscador inteligente.
                </p>
                </div>


                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center border border-gray-200">
                <div className="bg-nature-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-nature-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Guarda tus Favoritos
                </h3>
                <p className="text-gray-600">
                    Crea tu lista personalizada de lugares que quieres visitar y 
                    accede a ellos en cualquier momento.
                </p>
                </div>


                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center border border-gray-200">
                <div className="bg-nature-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-nature-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Cobertura Global
                </h3>
                <p className="text-gray-600">
                    Accede a miles de atracciones en todo el mundo, con información 
                    actualizada y verificada.
                </p>
                </div>


                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center border border-gray-200">
                <div className="bg-sun-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-sun-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Información Confiable
                </h3>
                <p className="text-gray-600">
                    Datos verificados de fuentes oficiales como OpenTripMap, 
                    Geoapify y Foursquare.
                </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center border border-gray-200">
                <div className="bg-sunset-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-sunset-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Comunidad de Viajeros
                </h3>
                <p className="text-gray-600">
                    Únete a una comunidad apasionada por descubrir y compartir 
                    experiencias de viaje.
                </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center border border-gray-200">
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-ocean-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Rápido e Intuitivo
                </h3>
                <p className="text-gray-600">
                    Interfaz moderna y responsive diseñada para que encuentres 
                    lo que buscas en segundos.
                </p>
                </div>
            </div>
            </div>
        </section>


        <section className="py-16 bg-sand">
            <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
                <div>
                <div className="text-4xl font-bold text-ocean-600 mb-2">10K+</div>
                <div className="text-gray-600">Atracciones</div>
                </div>
                <div>
                <div className="text-4xl font-bold text-nature-600 mb-2">50+</div>
                <div className="text-gray-600">Países</div>
                </div>
                <div>
                <div className="text-4xl font-bold text-sun-400 mb-2">24/7</div>
                <div className="text-gray-600">Disponibilidad</div>
                </div>
                <div>
                <div className="text-4xl font-bold text-sunset-500 mb-2">100%</div>
                <div className="text-gray-600">Gratis</div>
                </div>
            </div>
            </div>
        </section>


        <section className="py-16 bg-sand text-black">
            <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 drop-shadow-lg">¿Listo para tu próxima aventura?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
                Explora miles de atracciones turísticas y planifica el viaje de tus sueños.
            </p>
            <a
                href="/shop"
                className="inline-block bg-white text-sunset-600 px-8 py-4 rounded-lg 
                font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
            >
                Explorar Ahora
            </a>
            </div>
        </section>
        </div>
    );
    };

    export default About;