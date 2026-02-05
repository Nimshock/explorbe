    import { forwardRef } from 'react';
    import type { ButtonHTMLAttributes } from 'react';
    import { Loader2 } from 'lucide-react';

    interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    fullWidth?: boolean;
    }

    export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
        children,
        variant = 'primary',
        size = 'md',
        loading = false,
        fullWidth = false,
        disabled,
        className = '',
        ...props
        },
        ref
    ) => {
        const baseStyles =
        'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

        const variants = {
        primary:
            'bg-ocean-600 hover:bg-ocean-700 text-white focus:ring-ocean-500 shadow-md hover:shadow-lg',
        secondary:
            'bg-gray-200 hover:bg-gray-300 text-gray-900 focus:ring-gray-500',
        ghost:
            'bg-transparent hover:bg-gray-100 text-gray-700 focus:ring-gray-300',
        danger:
            'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500 shadow-md hover:shadow-lg',
        success:
            'bg-nature-600 hover:bg-nature-700 text-white focus:ring-nature-500 shadow-md hover:shadow-lg',
        };

        const sizes = {
        sm: 'px-3 py-1.5 text-sm h-8',
        md: 'px-4 py-2 text-base h-10',
        lg: 'px-6 py-3 text-lg h-12',
        };

        const widthClass = fullWidth ? 'w-full' : '';

        return (
        <button
            ref={ref}
            disabled={disabled || loading}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
            {...props}
        >
            {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </button>
        );
    }
    );

    Button.displayName = 'Button';