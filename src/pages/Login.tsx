    import { AuthLayout } from '../components/features/auth/AuthLayout'
    import { LoginForm } from '../components/features/auth/LoginForm'


    const Login = () => {
    return (
        <AuthLayout
        title="Iniciar Sesión"
        subtitle="Bienvenido de nuevo a Explorbe"
        >
        <LoginForm />
        </AuthLayout>
    )
    }

    export default Login