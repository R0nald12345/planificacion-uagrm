import { Navigate, Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"

const Login = lazy(() => import('../page/Login'))
const Register = lazy(() => import('../page/Register'))
 

// Componente de carga
const LoadingComponent = () => <div>Cargando...</div>;

const AuthRoutes = () => {
    return (
        <Routes>

            {/* <Route path="/" element={
                <Suspense fallback={<LoadingComponent />}>
                    <SeleccionUsuario/>
                </Suspense>
            } /> */}
            <Route path="/" element={
                <Suspense fallback={<LoadingComponent />}>
                    <Login />
                </Suspense>
            } />
            <Route path="/registro" element={
                <Suspense fallback={<LoadingComponent />}>
                    <Register/>
                </Suspense>
            } />


            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default AuthRoutes;