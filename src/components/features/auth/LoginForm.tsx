    import { useState } from 'react';
    import type { FormEvent } from 'react';
    import { useNavigate, useLocation } from 'react-router-dom';
    import type { Location } from 'react-router-dom';
    import { Mail, Lock } from 'lucide-react';
    import { Input } from '../../common/Input';
    import { Button } from '../../common/Button';
    import { useAuth } from '../../../hooks/useAuth';
    import { useToast } from '../../../hooks/useToast';
    import { validators } from '../../../utils/validators';
    import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../../../utils/constants';

    interface LocationState {
    from?: Location;
    }

    function isLocationState(state: unknown): state is LocationState {
    if (state === null || typeof state !== 'object') {
        return false;
    }

    const candidate = state as Record<string, unknown>;

    if ('from' in candidate) {
        return (
        candidate.from === undefined ||
        (typeof candidate.from === 'object' && candidate.from !== null)
        );
    }

    return true;
    }

    export const LoginForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const { showToast } = useToast();


    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });


    const [errors, setErrors] = useState({
        email: '',
        password: '',
    });


    const [isLoading, setIsLoading] = useState(false);


    const validateForm = (): boolean => {
        const newErrors = {
        email: validators.email(formData.email) || '',
        password: validators.required(formData.password, 'La contraseña') || '',
        };

        setErrors(newErrors);

        return !Object.values(newErrors).some((error) => error !== '');
    };


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
        ...prev,
        [name]: value,
        }));


        if (errors[name as keyof typeof errors]) {
        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));
        }
    };


    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();


        if (!validateForm()) {
        return;
        }

        setIsLoading(true);

        try {

        await login(formData.email, formData.password);


        showToast(SUCCESS_MESSAGES.LOGIN, 'success');


        const from = isLocationState(location.state)
            ? location.state.from?.pathname || '/dashboard'
            : '/dashboard';

        navigate(from, { replace: true });
        } catch (error) {

        showToast(
            error instanceof Error ? error.message : ERROR_MESSAGES.AUTH_FAILED,
            'error'
        );


        setFormData((prev) => ({
            ...prev,
            password: '',
        }));
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

        <Input
            label="Correo electrónico"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            icon={<Mail className="w-5 h-5" />}
            placeholder="tu@email.com"
            autoComplete="email"
            required
            disabled={isLoading}
        />


        <Input
            label="Contraseña"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            icon={<Lock className="w-5 h-5" />}
            placeholder="••••••••"
            autoComplete="current-password"
            showPasswordToggle
            required
            disabled={isLoading}
        />


        <div className="flex items-center justify-end">
            <button
            type="button"
            className="text-sm text-ocean-600 hover:text-ocean-700 font-medium transition-colors"
            onClick={() => showToast('Funcionalidad próximamente', 'info')}
            >
            ¿Olvidaste tu contraseña?
            </button>
        </div>

        <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
        >
            Iniciar Sesión
        </Button>


        <p className="text-center text-sm text-gray-600">
            ¿No tienes cuenta?{' '}
            <button
            type="button"
            onClick={() => navigate('/register')}
            className="text-ocean-600 hover:text-ocean-700 font-semibold transition-colors"
            >
            Regístrate aquí
            </button>
        </p>
        </form>
    );
    };

    export default LoginForm;