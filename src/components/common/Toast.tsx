    import { useEffect } from 'react';
    import { X, CheckCircle, XCircle, Info, AlertTriangle } from 'lucide-react';
    import { useToast } from '../../hooks/useToast';
    import type { ToastType } from '../../context/ToastContext';

    const Toast = () => {
    const { toasts, removeToast } = useToast();

    return (
        <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
        {toasts.map((toast) => (
            <ToastItem
            key={toast.id}
            id={toast.id}
            type={toast.type}
            message={toast.message}
            onClose={removeToast}
            />
        ))}
        </div>
    );
    };

    interface ToastItemProps {
    id: string;
    type: ToastType;
    message: string;
    onClose: (id: string) => void;
    }

    const ToastItem = ({ id, type, message, onClose }: ToastItemProps) => {
    useEffect(() => {
        const timer = setTimeout(() => {
        onClose(id);
        }, 5000);

        return () => clearTimeout(timer);
    }, [id, onClose]);

    const icons = {
        success: <CheckCircle className="w-5 h-5" />,
        error: <XCircle className="w-5 h-5" />,
        info: <Info className="w-5 h-5" />,
        warning: <AlertTriangle className="w-5 h-5" />,
    };


    const variants = {
        success: 'bg-nature-600 text-white',
        error: 'bg-red-600 text-white',
        info: 'bg-ocean-600 text-white',
        warning: 'bg-sun-400 text-gray-900',
    };

    return (
        <div
        className={`${variants[type]} px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-75 max-w-md pointer-events-auto animate-fade-in`}
        role="alert"
        >
        {icons[type]}
        <p className="flex-1 font-medium">{message}</p>
        <button
            onClick={() => onClose(id)}
            className="hover:opacity-80 transition-opacity"
            aria-label="Cerrar notificación"
        >
            <X className="w-4 h-4" />
        </button>
        </div>
    );
    };

    export default Toast;