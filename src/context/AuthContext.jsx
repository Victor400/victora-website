import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = useCallback(async (signal) => {
    try {
      const response = await fetch('/api/auth/me/', {
        method: 'GET',
        credentials: 'include',
        headers: {
          Accept: 'application/json',
        },
        signal,
      });

      if (!response.ok) {
        setUser(null);
        return null;
      }

      const data = await response.json();

      if (!data.success || !data.user) {
        setUser(null);
        return null;
      }

      setUser(data.user);
      return data.user;
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Unable to verify authentication session:', error);
        setUser(null);
      }

      return null;
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchCurrentUser(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchCurrentUser]);

  const refreshCurrentUser = useCallback(async () => {
    setLoading(true);
    return fetchCurrentUser();
  }, [fetchCurrentUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        refreshCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }

  return context;
}
