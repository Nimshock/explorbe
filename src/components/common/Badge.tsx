    import type { HTMLAttributes } from 'react';

    interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'ocean' | 'nature' | 'sunset';
    size?: 'sm' | 'md' | 'lg';
    dot?: boolean;
    }

    export const Badge = ({
    children,
    variant = 'default',
    size = 'md',
    dot = false,
    className = '',
    ...props
    }: BadgeProps) => {
    const baseStyles = 'inline-flex items-center font-medium rounded-full';

    const variants = {
        default: 'bg-gray-100 text-gray-800',
        success: 'bg-nature-100 text-nature-700 border border-nature-300',
        warning: 'bg-sun-100 text-sun-600 border border-sun-300',
        danger: 'bg-red-100 text-red-800 border border-red-300',
        info: 'bg-ocean-100 text-ocean-700 border border-ocean-300',
        ocean: 'bg-ocean-100 text-ocean-700 border border-ocean-300',
        nature: 'bg-nature-100 text-nature-700 border border-nature-300',
        sunset: 'bg-sunset-100 text-sunset-700 border border-sunset-300',
    };

    const sizes = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
        lg: 'px-3 py-1.5 text-base',
    };

    const dotColors = {
        default: 'bg-gray-500',
        success: 'bg-nature-500',
        warning: 'bg-sun-400',
        danger: 'bg-red-500',
        info: 'bg-ocean-500',
        ocean: 'bg-ocean-500',
        nature: 'bg-nature-500',
        sunset: 'bg-sunset-500',
    };

    return (
        <span
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
        >
        {dot && (
            <span
            className={`${dotColors[variant]} w-1.5 h-1.5 rounded-full mr-1.5`}
            aria-hidden="true"
            />
        )}
        {children}
        </span>
    );
    };