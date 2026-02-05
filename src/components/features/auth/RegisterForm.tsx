    import { useState } from 'react';
    import type { FormEvent } from 'react';
    import { useNavigate } from 'react-router-dom';
    import { Mail, Lock, User } from 'lucide-react';
    import { Input } from '../../common/Input';
    import { Button } from '../../common/Button';
    import { useAuth } from '../../../hooks/useAuth';
    import { useToast } from '../../../hooks/useToast';
    import { validators } from '../../../utils/validators';
    import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../../../utils/constants';


    export const RegisterForm = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { showToast } = useToast();


    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        acceptTerms: false,
    });

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        acceptTerms: '',
    });


    const [isLoading, setIsLoading] = useState(false);


    const validateForm = (): boolean => {
        const newErrors = {
        name: validators.required(formData.name, 'El nombre') || '',
        email: validators.email(formData.email) || '',
        password: validators.password(formData.password) || '',
        confirmPassword:
            validators.match(
            formData.password,
            formData.confirmPassword,
            'Las contraseñas'
            ) || '',
        acceptTerms: formData.acceptTerms
            ? ''
            : 'Debes aceptar los términos y condiciones',
        };

        setErrors(newErrors);
        return !Object.values(newErrors).some((error) => error !== '');
    };


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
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
        await register(formData.email, formData.password, formData.name);

        showToast(SUCCESS_MESSAGES.REGISTER, 'success');


        navigate('/dashboard', { replace: true });
        } catch (error) {
        showToast(
            error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC,
            'error'
        );


        setFormData((prev) => ({
            ...prev,
            password: '',
            confirmPassword: '',
        }));
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

        <Input
            label="Nombre completo"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            icon={<User className="w-5 h-5" />}
            placeholder="Juan Pérez"
            autoComplete="name"
            required
            disabled={isLoading}
        />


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
            helperText="Mínimo 8 caracteres, 1 mayúscula, 1 minúscula y 1 número"
            autoComplete="new-password"
            showPasswordToggle
            required
            disabled={isLoading}
        />

        <Input
            label="Confirmar contraseña"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            icon={<Lock className="w-5 h-5" />}
            placeholder="••••••••"
            autoComplete="new-password"
            showPasswordToggle
            required
            disabled={isLoading}
        />


        <div className="flex items-start gap-3">
            <input
            type="checkbox"
            id="acceptTerms"
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={handleChange}
            disabled={isLoading}
            className="mt-1 w-4 h-4 text-ocean-600 border-gray-300 rounded focus:ring-2 focus:ring-ocean-500 disabled:opacity-50"
            />
            <label htmlFor="acceptTerms" className="text-sm text-gray-700">
            Acepto los{' '}
            <button
                type="button"
                onClick={() => showToast('Funcionalidad próximamente', 'info')}
                className="text-ocean-600 hover:text-ocean-700 font-medium"
            >
                términos y condiciones
            </button>{' '}
            y la{' '}
            <button
                type="button"
                onClick={() => showToast('Funcionalidad próximamente', 'info')}
                className="text-ocean-600 hover:text-ocean-700 font-medium"
            >
                política de privacidad
            </button>
            </label>
        </div>
        {errors.acceptTerms && (
            <p className="text-sm text-red-600 -mt-2">{errors.acceptTerms}</p>
        )}


        <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
        >
            Crear Cuenta
        </Button>


        <p className="text-center text-sm text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <button
            type="button"
            onClick={() => navigate('/login')}
            className="text-ocean-600 hover:text-ocean-700 font-semibold transition-colors"
            >
            Inicia sesión aquí
            </button>
        </p>
        </form>
    );
    };

    export default RegisterForm;