import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import Swal from 'sweetalert2';
import { loginUser } from '../service/auth.service';
import type { LoginPayload, LoginResponse } from '../types/auth.types';

interface AuthContextType {
  login: (payload: LoginPayload) => Promise<LoginResponse | undefined>;
  loading: boolean;
  loginData: LoginResponse | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(false);
  const [loginData, setLoginData] = useState<LoginResponse | null>(null);

  const login = async (payload: LoginPayload): Promise<LoginResponse | undefined> => {
    setLoading(true);
    try {
      const response = await loginUser(payload);

      if (response.success) {
        setLoginData(response);
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('usuario', JSON.stringify(response.usuario));

        Swal.fire({
          icon: 'success',
          title: '¡Éxito!',
          text: response.message,
          confirmButtonText: 'Continuar',
        });

        return response;
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: response.message,
          confirmButtonText: 'Reintentar',
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      Swal.fire({
        icon: 'error',
        title: 'Error de conexión',
        text: errorMessage,
        confirmButtonText: 'Reintentar',
      });
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setLoginData(null);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('usuario');
    Swal.fire({
      icon: 'info',
      title: 'Sesión cerrada',
      text: 'Has cerrado sesión correctamente',
    });
  };

  return (
    <AuthContext.Provider value={{ login, loading, loginData, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider');
  }
  return context;
};