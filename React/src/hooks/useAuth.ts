import { useState, useEffect, useCallback } from 'react';
import { authApi, type ProfileResponse } from '../api/client';

interface AuthState {
  user: ProfileResponse | null;
  loading: boolean;
  authenticated: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    authenticated: false,
  });

  // Verificar sesión al cargar
  useEffect(() => {
    authApi.profile()
      .then(user => {
        setState({ user, loading: false, authenticated: true });
      })
      .catch(() => {
        setState({ user: null, loading: false, authenticated: false });
      });
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignorar error, limpiar igual
    }
    setState({ user: null, loading: false, authenticated: false });
  }, []);

  const refresh = useCallback(async () => {
    try {
      const user = await authApi.profile();
      setState({ user, loading: false, authenticated: true });
    } catch {
      setState({ user: null, loading: false, authenticated: false });
    }
  }, []);

  return {
    ...state,
    logout,
    refresh,
  };
}