    import { Link } from 'react-router-dom';
    import { Github, Twitter, Linkedin, Mail, MapPin } from 'lucide-react';

    export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gradient-hero text-white mt-auto">
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

            <div>
                <Link to="/" className="text-2xl font-bold mb-4 block hover:opacity-80 transition-opacity">
                Explorbe
                </Link>
                <p className="text-white/80 mb-4">
                Descubre las mejores atracciones turísticas del mundo. Tu próxima aventura comienza aquí.
                </p>
                <div className="flex items-center gap-2 text-white/80">
                <MapPin className="w-4 h-4" />
                <span>Explorando el mundo desde 2026</span>
                </div>
            </div>


            <div>
                <h3 className="font-bold mb-4 text-lg">Explorar</h3>
                <ul className="space-y-2">
                <li>
                    <Link to="/shop" className="text-white/80 hover:text-white transition-colors">
                    Atracciones
                    </Link>
                </li>
                <li>
                    <Link to="/favorites" className="text-white/80 hover:text-white transition-colors">
                    Mis Favoritos
                    </Link>
                </li>
                <li>
                    <Link to="/cart" className="text-white/80 hover:text-white transition-colors">
                    Mi Carrito
                    </Link>
                </li>
                <li>
                    <Link to="/dashboard" className="text-white/80 hover:text-white transition-colors">
                    Mi Perfil
                    </Link>
                </li>
                </ul>
            </div>


            <div>
                <h3 className="font-bold mb-4 text-lg">Información</h3>
                <ul className="space-y-2">
                <li>
                    <Link to="/about" className="text-white/80 hover:text-white transition-colors">
                    Acerca de
                    </Link>
                </li>
                <li>
                    <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Cómo funciona
                    </a>
                </li>
                <li>
                    <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Términos y Condiciones
                    </a>
                </li>
                <li>
                    <a href="#" className="text-white/80 hover:text-white transition-colors">
                    Política de Privacidad
                    </a>
                </li>
                </ul>
            </div>


            <div>
                <h3 className="font-bold mb-4 text-lg">Síguenos</h3>
                <div className="flex gap-4 mb-4">
                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    aria-label="GitHub"
                >
                    <Github className="w-5 h-5" />
                </a>
                <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    aria-label="Twitter"
                >
                    <Twitter className="w-5 h-5" />
                </a>
                <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    aria-label="LinkedIn"
                >
                    <Linkedin className="w-5 h-5" />
                </a>
                <a
                    href="mailto:info@explorbe.com"
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    aria-label="Email"
                >
                    <Mail className="w-5 h-5" />
                </a>
                </div>
                <p className="text-white/80 text-sm">
                ¿Necesitas ayuda? Escríbenos a{' '}
                <a href="mailto:info@explorbe.com" className="underline hover:text-white">
                    info@explorbe.com
                </a>
                </p>
            </div>
            </div>


            <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-sm">
                © {currentYear} Explorbe. Con la ayuda de Claude Sonnet 4.5 para aprender React/Vite.
            </p>
            <p className="text-white/80 text-sm">
                Proyecto educativo • No es un servicio comercial real
            </p>
            </div>
        </div>
        </footer>
    );
    };