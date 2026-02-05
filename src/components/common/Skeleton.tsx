    import type { HTMLAttributes, CSSProperties } from 'react'

    interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'rectangular' | 'circular'
    width?: string | number
    height?: string | number
    animation?: 'pulse' | 'wave'
    }

    export const Skeleton = ({
    variant = 'rectangular',
    width,
    height,
    animation = 'pulse',
    className = '',
    style,
    ...props
    }: SkeletonProps) => {
    const baseStyles = 'bg-gray-200'

    const variants = {
        text: 'rounded h-4',
        rectangular: 'rounded-lg',
        circular: 'rounded-full',
    }

    const animations = {
        pulse: 'animate-pulse',
        wave: 'animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]',
    }

    const inlineStyles: CSSProperties = {
        width: width || '100%',
        height: variant === 'text' ? undefined : height || '100%',
        ...style,
    }

    return (
        <div
        className={`${baseStyles} ${variants[variant]} ${animations[animation]} ${className}`}
        style={inlineStyles}
        {...props}
        />
    )
    }

    export const SkeletonCard = () => (
    <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
        <Skeleton variant="rectangular" height={192} />
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="80%" />
        <div className="flex gap-2">
        <Skeleton variant="text" width={80} />
        <Skeleton variant="text" width={60} />
        </div>
    </div>
    )