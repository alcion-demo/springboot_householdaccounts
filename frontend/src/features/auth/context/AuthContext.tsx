import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { login as loginApi, createAuthHeader } from "../api/authApi";

import type { UserResponse } from "../api/authApi";

type AuthContextType = {
  user: UserResponse | null;
  authHeader: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [authHeader, setAuthHeader] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // ページ再読み込み時に認証状態を復元
  useEffect(() => {
    const restoreAuth = async () => {
      const savedHeader = sessionStorage.getItem("authHeader");

      if (!savedHeader) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/users/me", {
          headers: {
            Authorization: savedHeader,
          },
        });

        if (!response.ok) {
          throw new Error("認証期限切れ");
        }

        const userData: UserResponse = await response.json();

        setUser(userData);
        setAuthHeader(savedHeader);
      } catch {
        sessionStorage.removeItem("authHeader");
        setUser(null);
        setAuthHeader(null);
      } finally {
        setLoading(false);
      }
    };

    restoreAuth();
  }, []);

  // ログイン
  const handleLogin = async (email: string, password: string) => {
    const userData = await loginApi(email, password);
    const header = createAuthHeader(email, password);

    sessionStorage.setItem("authHeader", header);

    setUser(userData);
    setAuthHeader(header);
  };

  // ログアウト
  const handleLogout = () => {
    sessionStorage.removeItem("authHeader");

    setUser(null);
    setAuthHeader(null);
  };

  const value = useMemo(
    () => ({
      user,
      authHeader,
      loading,
      login: handleLogin,
      logout: handleLogout,
    }),
    [user, authHeader, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 認証情報を取得するカスタムHook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
