import React, { createContext, useContext, useEffect, useReducer, useState } from "react";
import type { AuthUser } from "../interfaces/IUser";

function userReducer(_: AuthUser | null, action: AuthUser | null): AuthUser | null {
  return action;
}

type AuthContextType = {
  user: AuthUser | null;
  token: string | null;

  login: (payload: { user: AuthUser; token: string }) => void;
  logout: () => void;

  isAuthenticated: boolean;

  setUser: (user: AuthUser | null) => void;

  refreshKey: number;
  triggerRefresh: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, dispatchUser] = useReducer(userReducer, null);
  const [token, setToken] = useState<string | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);
  const triggerRefresh = () => setRefreshKey((prev) => prev + 1);

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken) setToken(storedToken);
    if (storedUser) dispatchUser(JSON.parse(storedUser));
  }, []);

  const login = ({ user, token }: { user: AuthUser; token: string }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    setToken(token);
    dispatchUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    dispatchUser(null);
  };

  const value: AuthContextType = {
    user,
    token,
    login,
    logout,
    isAuthenticated: !!token,
    setUser: dispatchUser,
    refreshKey,
    triggerRefresh,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider />");
  return ctx;
};
