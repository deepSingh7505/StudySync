// hooks/useAuth.tsx
"use client";

import {createContext,useCallback,useContext,useEffect,useState,} from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPost } from "@/lib/api";
import {
  AuthUser,
  saveAuth,
  loadAuth,
  clearAuth,
} from "@/lib/auth-storage";

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (data: { email: string; password: string }) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
  fetchCurrentUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load from localStorage on client
  useEffect(() => {
    const stored = loadAuth();
    if (stored?.token) {
      setToken(stored.token);
      setUser(stored.user);
    }
    setLoading(false);
  }, []);
  useEffect(() => {
  if (!loading && !user) {
    router.replace("/auth/login");
  }
}, [loading, user, router]);

  const login = useCallback(
    async (data: { email: string; password: string }) => {
      setLoading(true);
      try {
        const res = await apiPost<{
          token: string;
          user: AuthUser;
        }>("/api/auth/login", data);

        saveAuth(res.token, res.user);
        setToken(res.token);
        setUser(res.user);
        router.push("/Dashboard");
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const register = useCallback(
    async (data: { name: string; email: string; password: string }) => {
      setLoading(true);
      try {
        const res = await apiPost<{
          token: string;
          user: AuthUser;
        }>("/api/auth/register", data);

        // auto-login on register
        saveAuth(res.token, res.user);
        setToken(res.token);
        setUser(res.user);
        router.push("/Dashboard");
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const fetchCurrentUser = useCallback(async () => {
    if (!token) return;
    try {
      const me = await apiGet<AuthUser>("/api/auth/me", token);
      setUser(me);
      saveAuth(token, me);
    } catch (err) {
      // token invalid, logout
      clearAuth();
      setToken(null);
      setUser(null);
      router.push("/auth/login");
    }
  }, [token, router]);

  const logout = useCallback(() => {
    clearAuth();
    setToken(null);
    setUser(null);
    router.push("/auth/login");
  }, [router]);

  const value: AuthContextValue = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    fetchCurrentUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}