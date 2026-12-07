import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface Props {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const { authenticated, loading } = useAuth();

  // Cargando sesión — mostrar nada
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#05070A',
        color: '#38BDF8',
        fontFamily: 'DM Mono, monospace',
        fontSize: 13,
      }}>
        Verificando sesión...
      </div>
    );
  }

  // Sin sesión → redirigir al login
  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Con sesión → mostrar la página
  return <>{children}</>;
}