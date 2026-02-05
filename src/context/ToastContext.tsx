    import { createContext, useState, useCallback } from 'react'
    import type { ReactNode } from 'react'

    export type ToastType = 'success' | 'error' | 'info' | 'warning'

    interface Toast {
    id: string
    message: string
    type: ToastType
    }

    interface ToastContextType {
    toasts: Toast[]
    showToast: (message: string, type?: ToastType) => void
    removeToast: (id: string) => void
    }

    export const ToastContext = createContext<ToastContextType | undefined>(undefined)

    export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toasts, setToasts] = useState<Toast[]>([])

    const showToast = useCallback((message: string, type: ToastType = 'info') => {
        const id = Date.now().toString()
        const newToast = { id, message, type }
        
        setToasts(prev => [...prev, newToast])

        setTimeout(() => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
        }, 3000)
    }, [])

    const removeToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
    }, [])

    return (
        <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
        {children}
        </ToastContext.Provider>
    )
    }