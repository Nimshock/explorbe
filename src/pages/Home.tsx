    import { useRef } from 'react';
    import { Link } from 'react-router-dom';
    import { useGSAP } from '../hooks/useGSAP';
    import gsap from 'gsap';

    export const Home = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        })
        .from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        }, '-=0.5')
        .from(ctaRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        }, '-=0.4');

        if (heroRef.current) {
        gsap.to(heroRef.current, {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
            },
        });
        }
    }, { dependencies: [], scope: containerRef });

    return (
        <div ref={containerRef} className="relative"> 
        <section 
            ref={heroRef}
            className="relative h-screen flex items-center justify-center bg-gradient-hero z-10" 
        >
            <div className="absolute inset-0 bg-black/20"></div>
            
            <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
            <h1 
                ref={titleRef}
                className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg"
            >
                Descubre el Mundo
            </h1>
            <p 
                ref={subtitleRef}
                className="text-xl md:text-2xl mb-8 drop-shadow-md"
            >
                Las mejores atracciones turísticas a tu alcance
            </p>
            <div ref={ctaRef} className="flex gap-4 justify-center flex-wrap">
                <Link 
                to="/shop"
                className="bg-sunset-500 hover:bg-sunset-600 text-white px-8 py-4 rounded-full 
                text-lg font-semibold hover:scale-105 transition-all shadow-xl hover:shadow-2xl"
                >
                Explorar Ahora
                </Link>
                <Link 
                to="/about"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full 
                text-lg font-semibold hover:bg-white hover:text-ocean-600 transition-all shadow-lg"
                >
                Saber Más
                </Link>
            </div>
            </div>
        </section>


        <section className="relative py-20 bg-cream z-20">
            <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
                ¿Por qué Explorbe?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6 rounded-lg hover:shadow-xl transition-all 
                bg-white border border-gray-200 hover:border-ocean-300">
                <div className="text-5xl mb-4">🌍</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Destinos Increíbles
                </h3>
                <p className="text-gray-600">
                    Explora atracciones de 8 ciudades principales del mundo
                </p>
                </div>
                


                <div className="text-center p-6 rounded-lg hover:shadow-xl transition-all bg-white border
                border-gray-200 hover:border-nature-300">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Calidad Garantizada
                </h3>
                <p className="text-gray-600">
                    Solo las mejores experiencias seleccionadas para ti
                </p>
                </div>
                
                <div className="text-center p-6 rounded-lg hover:shadow-xl transition-all 
                bg-white border border-gray-200 hover:border-sunset-300">
                <div className="text-5xl mb-4">💳</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Reserva Fácil
                </h3>
                <p className="text-gray-600">
                    Sistema de reservas simple y seguro en pocos clicks
                </p>
                </div>
            </div>
            </div>
        </section>


        <section className="relative py-20 bg-gradient-cream text-white z-20"> 
            <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-black mb-6 drop-shadow-lg">
                ¿Listo para tu próxima aventura?
            </h2>
            <p className="text-xl text-black mb-8 drop-shadow-md">
                Miles de atracciones esperan por ti
            </p>
            <Link 
                to="/shop"
                className="inline-block bg-white text-sunset-600 px-8 py-4 rounded-full text-lg 
                font-semibold hover:scale-105 transition-transform shadow-xl hover:shadow-2xl"
            >
                Comienza Ahora
            </Link>
            </div>
        </section>
        </div>
    );
    };

    export default Home;