    import type { ReactNode } from 'react';

    interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
    }

    export const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
    return (
        <div className="min-h-screen bg-sand flex items-center justify-center px-4 py-8 relative">

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-sand-500/20 rounded-full mix-blend-overlay filter blur-xl animate-blob" />
            <div className="absolute top-40 right-10 w-96 h-96 bg-sand-500/20 rounded-full mix-blend-overlay filter blur-xl animate-blob animation-delay-2000" />
            <div className="absolute -bottom-20 left-1/2 w-80 h-80 bg-sand-500/20 rounded-full mix-blend-overlay filter blur-xl animate-blob animation-delay-4000" />
        </div>


        <div className="relative w-full max-w-md z-10">
            <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fade-in">

            <div className="text-center mb-8">

                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-ocean rounded-xl mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">EX</span>
                </div>


                <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>


                {subtitle && (
                <p className="text-gray-600 text-sm">{subtitle}</p>
                )}
            </div>


            {children}
            </div>


            <p className="text-center text-black/90 text-sm mt-6 drop-shadow-md">
            © 2026 Explorbe. Todos los derechos reservados.
            </p>
        </div>
        </div>
    );
    };