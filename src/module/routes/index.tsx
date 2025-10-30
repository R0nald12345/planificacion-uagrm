import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import PublicRoute from './PublicRoute'
import ProtectedRoute from './ProtectedRoute'
import { AuthProvider } from '../auth/hooks/useAuth'  // ✅ Asegúrate que sea .tsx

const LoadingFallback = () => <div>Cargando....</div>

const AuthRoutes = lazy(() => import('../auth/route/index'))
const DashboardRoutes = lazy(() => import('../dahboard/route/index'))

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Suspense fallback={<LoadingFallback />}>
                    <Routes>
                        <Route element={<PublicRoute />}>
                            <Route path="/auth/*" element={<AuthRoutes />} />
                        </Route>

                        <Route element={<ProtectedRoute />}>
                            <Route path="/dashboard/*" element={<DashboardRoutes />} />
                        </Route>

                        <Route path="*" element={<Navigate to="/auth" replace />} />
                    </Routes>
                </Suspense>
            </AuthProvider>
        </BrowserRouter>
    )
}

export default AppRoutes