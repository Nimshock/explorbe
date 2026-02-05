    export const validators = {

    email: (value: string): string | null => {
        if (!value) return 'El email es requerido'
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) {
        return 'El formato del email es inválido'
        }
        
        return null
    },


    password: (value: string): string | null => {
        if (!value) return 'La contraseña es requerida'
        
        if (value.length < 8) {
        return 'La contraseña debe tener al menos 8 caracteres'
        }
        
        if (!/[A-Z]/.test(value)) {
        return 'Debe contener al menos una letra mayúscula'
        }
        
        if (!/[a-z]/.test(value)) {
        return 'Debe contener al menos una letra minúscula'
        }
        
        if (!/[0-9]/.test(value)) {
        return 'Debe contener al menos un número'
        }
        
        return null
    },

    required: (value: string | number | boolean, fieldName = 'Este campo'): string | null => {
        if (value === null || value === undefined || value === '') {
        return `${fieldName} es requerido`
        }
        
        if (typeof value === 'string' && value.trim() === '') {
        return `${fieldName} no puede estar vacío`
        }
        
        return null
    },


    minLength: (value: string, min: number): string | null => {
        if (!value) return null // Solo valida si hay valor
        
        if (value.length < min) {
        return `Debe tener al menos ${min} caracteres`
        }
        
        return null
    },


    maxLength: (value: string, max: number): string | null => {
        if (!value) return null
        
        if (value.length > max) {
        return `No puede exceder ${max} caracteres`
        }
        
        return null
    },


    match: (value1: string, value2: string, fieldName = 'Las contraseñas'): string | null => {
        if (value1 !== value2) {
        return `${fieldName} no coinciden`
        }
        
        return null
    },


    positiveNumber: (value: number): string | null => {
        if (value <= 0) {
        return 'Debe ser un número positivo'
        }
        
        return null
    },


    url: (value: string): string | null => {
        if (!value) return null
        
        try {
        new URL(value)
        return null
        } catch {
        return 'La URL no es válida'
        }
    },
    }

    export const validateFields = (
    fields: Record<string, [string, ...((value: string) => string | null)[]]>
    ): Record<string, string> => {
    const errors: Record<string, string> = {}

    for (const [fieldName, [value, ...validators]] of Object.entries(fields)) {
        for (const validator of validators) {
        const error = validator(value)
        if (error) {
            errors[fieldName] = error
            break 
        }
        }
    }

    return errors
    }