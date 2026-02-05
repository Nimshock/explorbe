    import { forwardRef, useState, useId } from 'react';
    import type { InputHTMLAttributes } from 'react';
    import { Eye, EyeOff, AlertCircle } from 'lucide-react';

    interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    icon?: React.ReactNode;
    showPasswordToggle?: boolean;
    }

    export const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
        label,
        error,
        helperText,
        icon,
        showPasswordToggle = false,
        type = 'text',
        className = '',
        disabled,
        id,
        ...props
        },
        ref
    ) => {
        const [showPassword, setShowPassword] = useState(false);
        const generatedId = useId();
        const inputId = id || generatedId;
        const errorId = `${inputId}-error`;
        const helperId = `${inputId}-helper`;

        const inputType = showPasswordToggle
        ? showPassword
            ? 'text'
            : 'password'
        : type;

        const inputBaseStyles =
        'w-full px-4 py-2 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:cursor-not-allowed';
        
        const inputVariantStyles = error
        ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
        : 'border-gray-300 focus:border-ocean-500 focus:ring-ocean-200';

        const paddingStyles = icon ? 'pl-11' : '';
        const paddingRight = showPasswordToggle ? 'pr-11' : '';

        return (
        <div className={className}>
            {label && (
            <label
                htmlFor={inputId}
                className="block text-sm font-medium text-gray-700 mb-1"
            >
                {label}
                {props.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            )}


            <div className="relative">
            {icon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                {icon}
                </div>
            )}

            <input
                ref={ref}
                id={inputId}
                type={inputType}
                disabled={disabled}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? errorId : helperText ? helperId : undefined}
                className={`${inputBaseStyles} ${inputVariantStyles} ${paddingStyles} ${paddingRight}`}
                {...props}
            />

            {showPasswordToggle && type === 'password' && (
                <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-ocean-600 transition-colors"
                tabIndex={-1}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                ) : (
                    <Eye className="w-5 h-5" />
                )}
                </button>
            )}
            </div>

            {error && (
            <p id={errorId} className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {error}
            </p>
            )}

            {!error && helperText && (
            <p id={helperId} className="mt-1 text-sm text-gray-500">
                {helperText}
            </p>
            )}
        </div>
        );
    }
    );

    Input.displayName = 'Input';