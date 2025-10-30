import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/hooks/useAuth'; 
const ProtectedRoute = () => {
  const { loginData, loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>;
  }

  return loginData ? <Outlet /> : <Navigate to="/auth" replace />;
};

export default ProtectedRoute;