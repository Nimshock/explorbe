    import { lazy, Suspense } from 'react';
    import { Routes, Route } from 'react-router-dom';
    import { MainLayout } from '../components/layout/MainLayout';
    import ProtectedRoute from './ProtectedRoute';
    import { Loader } from '../components/common/Loader';

    const Home = lazy(() => import('../pages/Home'));
    const Shop = lazy(() => import('../pages/Shop'));
    const ProductDetail = lazy(() => import('../pages/ProductDetail'));
    const Cart = lazy(() => import('../pages/Cart'));
    const Favorites = lazy(() => import('../pages/Favorites'));
    const Login = lazy(() => import('../pages/Login'));
    const Register = lazy(() => import('../pages/Register'));
    const Dashboard = lazy(() => import('../pages/Dashboard'));
    const About = lazy(() => import('../pages/About'));
    const NotFound = lazy(() => import('../pages/NotFound'));

    const AppRouter = () => {
    return (
        <Suspense fallback={<Loader />}>
        <Routes>
            <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/about" element={<About />} />

            <Route
                path="/dashboard"
                element={
                <ProtectedRoute>
                    <Dashboard />
                </ProtectedRoute>
                }
            />

            <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
        </Suspense>
    );
    };

    export default AppRouter;