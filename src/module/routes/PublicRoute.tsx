import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/hooks/useAuth';

const PublicRoute = () => {
  const { loginData, loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>;
  }

  // Si está autenticado, redirige al dashboard
  if (loginData) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;