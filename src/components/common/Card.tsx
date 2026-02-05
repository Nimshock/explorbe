    import { forwardRef } from 'react'
    import type { HTMLAttributes } from 'react'

    interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'outlined' | 'elevated'
    padding?: 'none' | 'sm' | 'md' | 'lg'
    hoverable?: boolean
    }

    export const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
        children,
        variant = 'default',
        padding = 'md',
        hoverable = false,
        className = '',
        ...props
        },
        ref
    ) => {
        const baseStyles = 'rounded-lg transition-all duration-200'

        const variants = {
        default: 'bg-white',
        outlined: 'bg-white border border-gray-200',
        elevated: 'bg-white shadow-lg',
        }

        const paddings = {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
        }

        const hoverStyles = hoverable
        ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer'
        : ''

        return (
        <div
            ref={ref}
            className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${hoverStyles} ${className}`}
            {...props}
        >
            {children}
        </div>
        )
    }
    )

    Card.displayName = 'Card'