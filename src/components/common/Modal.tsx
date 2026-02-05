    import { useEffect, useRef } from 'react';
    import type { ReactNode } from 'react';
    import { X } from 'lucide-react';

    interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    showCloseButton?: boolean;
    }

    export const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    showCloseButton = true,
    }: ModalProps) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
        document.body.style.overflow = 'hidden';
        } else {
        document.body.style.overflow = 'unset';
        }

        return () => {
        document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && isOpen) {
            onClose();
        }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
        onClose();
        }
    };

    if (!isOpen) return null;

    const sizes = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
    };

    return (
        <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={handleBackdropClick}
        >
        <div
            ref={modalRef}
            className={`${sizes[size]} w-full bg-white rounded-lg shadow-2xl max-h-[90vh] overflow-auto`}
        >
            {(title || showCloseButton) && (
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
                {title && <h2 className="text-xl font-bold text-gray-900">{title}</h2>}
                {showCloseButton && (
                <button
                    onClick={onClose}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Cerrar modal"
                >
                    <X className="w-5 h-5" />
                </button>
                )}
            </div>
            )}

            <div className="p-6">{children}</div>
        </div>
        </div>
    );
    };