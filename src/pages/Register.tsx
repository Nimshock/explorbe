    import { AuthLayout } from '../components/features/auth/AuthLayout'
    import { RegisterForm } from '../components/features/auth/RegisterForm'

    const Register = () => {
    return (
        <AuthLayout
        title="Crear Cuenta"
        subtitle="Únete a la comunidad de Explorbe"
        >
        <RegisterForm />
        </AuthLayout>
    )
    }

    export default Register