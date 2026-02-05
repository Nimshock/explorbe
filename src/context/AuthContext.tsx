    import { createContext, useState, type ReactNode } from 'react';
    import type { User } from '../types/user.types';

    interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, name: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
    }

    export const AuthContext = createContext<AuthContextType | undefined>(undefined);


    const getRegisteredUsers = (): Array<{ email: string; password: string; name: string }> => {
    const stored = localStorage.getItem('tripspot_registered_users');
    return stored ? JSON.parse(stored) : [];
    };


    const saveRegisteredUsers = (users: Array<{ email: string; password: string; name: string }>) => {
    localStorage.setItem('tripspot_registered_users', JSON.stringify(users));
    };

    export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(() => {
        const stored = localStorage.getItem('tripspot_user');
        return stored ? JSON.parse(stored) : null;
    });

    const isAuthenticated = user !== null;

    /**
     * REGISTER: Crear nueva cuenta
     * @param email - Email del usuario
     * @param password - Contraseña (mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número)
     * @param name - Nombre completo del usuario
     */
    const register = async (email: string, password: string, name: string): Promise<void> => {

        if (!name.trim()) {
        throw new Error('El nombre es obligatorio');
        }

        if (!email.trim()) {
        throw new Error('El email es obligatorio');
        }

        if (!password.trim()) {
        throw new Error('La contraseña es obligatoria');
        }


        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
        throw new Error('El email no es válido');
        }


        const passwordValidation = {
        minLength: password.length >= 8,
        hasUppercase: /[A-Z]/.test(password),
        hasLowercase: /[a-z]/.test(password),
        hasNumber: /[0-9]/.test(password),
        };

        if (!passwordValidation.minLength) {
        throw new Error('La contraseña debe tener al menos 8 caracteres');
        }

        if (!passwordValidation.hasUppercase) {
        throw new Error('La contraseña debe tener al menos 1 mayúscula');
        }

        if (!passwordValidation.hasLowercase) {
        throw new Error('La contraseña debe tener al menos 1 minúscula');
        }

        if (!passwordValidation.hasNumber) {
        throw new Error('La contraseña debe tener al menos 1 número');
        }

        const registeredUsers = getRegisteredUsers();


        if (registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('Este email ya está registrado');
        }


        const newUser: User = {
        id: Date.now().toString(),
        email: email.toLowerCase(),
        name: name.trim(),
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=0891B2&color=fff`,
        };


        registeredUsers.push({
        email: email.toLowerCase(),
        password,
        name: name.trim(),
        });
        saveRegisteredUsers(registeredUsers);


        localStorage.setItem('tripspot_user', JSON.stringify(newUser));
        setUser(newUser);

        console.log('✅ Usuario registrado:', newUser);
    };

    /**
     * LOGIN: Iniciar sesión con credenciales
     * @param email - Email del usuario
     * @param password - Contraseña
     */
    const login = async (email: string, password: string): Promise<void> => {
        if (!email.trim() || !password.trim()) {
        throw new Error('Email y contraseña son obligatorios');
        }

        const registeredUsers = getRegisteredUsers();

        const foundUser = registeredUsers.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (!foundUser) {
        throw new Error('Email o contraseña incorrectos');
        }

        const loggedInUser: User = {
        id: Date.now().toString(),
        email: foundUser.email,
        name: foundUser.name,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(foundUser.name)}&background=0891B2&color=fff`,
        };

        localStorage.setItem('tripspot_user', JSON.stringify(loggedInUser));
        setUser(loggedInUser);

        console.log('✅ Usuario logueado:', loggedInUser);
    };

    const logout = () => {
        localStorage.removeItem('tripspot_user');
        setUser(null);
        console.log('👋 Sesión cerrada');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated }}>
        {children}
        </AuthContext.Provider>
    );
    }