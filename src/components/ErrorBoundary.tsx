    import { Component, type ErrorInfo, type ReactNode } from 'react';

    interface ErrorBoundaryProps {
    children: ReactNode;
    fallback?: (error: Error, errorInfo: ErrorInfo) => ReactNode;
    }

    interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
    }

    export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = {
        hasError: false,
        error: null,
        errorInfo: null,
        };
    }

    static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        console.error('Error capturado por ErrorBoundary:', error, errorInfo);
        
        this.setState({
        error,
        errorInfo,
        });

        if (import.meta.env.PROD) {
            //sendToErrorTracking(error, errorInfo);
        }
    }

    handleReset = (): void => {
        this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
        });
    };

    render(): ReactNode {
        if (this.state.hasError) {
        if (this.props.fallback && this.state.error && this.state.errorInfo) {
            return this.props.fallback(this.state.error, this.state.errorInfo);
        }

        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
                <div className="text-center">
                <div className="text-6xl mb-4">⚠️</div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Algo salió mal
                </h1>
                <p className="text-gray-600 mb-6">
                    Lo sentimos, ha ocurrido un error inesperado.
                </p>
                
                {import.meta.env.DEV && this.state.error && (
                    <details className="text-left mb-6 p-4 bg-red-50 rounded text-sm">
                    <summary className="cursor-pointer font-semibold text-red-800 mb-2">
                        Detalles del error (Dev)
                    </summary>
                    <p className="text-red-700 font-mono break-all">
                        {this.state.error.toString()}
                    </p>
                    <pre className="mt-2 text-xs overflow-auto">
                        {this.state.errorInfo?.componentStack}
                    </pre>
                    </details>
                )}

                <div className="space-x-4">
                    <button
                    onClick={this.handleReset}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                    Intentar de nuevo
                    </button>
                    <button
                    onClick={() => window.location.href = '/'}
                    className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                    Ir al inicio
                    </button>
                </div>
                </div>
            </div>
            </div>
        );
        }

        return this.props.children;
    }
    }

    export default ErrorBoundary;