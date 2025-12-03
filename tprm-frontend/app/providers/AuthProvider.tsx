"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";

type Role = "ADMIN" | "RISK_OWNER" | "VENDOR" | "REVIEWER";

type User = {
  id: string;
  name: string;
  role: Role;
  email: string;
} | null;

type AuthContextType = {
  user: User;
  isLoading: boolean;
  setUser: (user: User) => void;
  refresh: () => Promise<void>;
  login: (params: { email: string; password: string }) => Promise<User>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [isLoading, setIsLoading] = useState(true);

  const persist = (value: User, token?: string) => {
    if (typeof window !== "undefined") {
      if (value) {
        localStorage.setItem("tprm-user", JSON.stringify(value));
        if (token) {
          localStorage.setItem("tprm-token", token);
          api.defaults.headers.common.Authorization = `Bearer ${token}`;
        }
      } else {
        localStorage.removeItem("tprm-user");
        localStorage.removeItem("tprm-token");
        delete api.defaults.headers.common.Authorization;
      }
    }
  };

  const refresh = async () => {
    setIsLoading(true);
    try {
      const saved = 
        typeof window !== "undefined"
          ? localStorage.getItem("tprm-user")
          : null;
      const savedToken =
        typeof window !== "undefined"
          ? localStorage.getItem("tprm-token")
          : null;
      if (savedToken) {
        api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
      }
      if (saved) {
        setUser(JSON.parse(saved));
        setIsLoading(false);
        return;
      }
      if (!savedToken) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      const res = await api.get("/auth/me");
      setUser(res.data);
      persist(res.data, savedToken || undefined);
    } catch (err) {
      console.error("Unable to load auth profile", err);
      setUser(null);
      persist(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (params: { email: string; password: string }) => {
    setIsLoading(true);
    try {
      const res = await api.post("/auth/login", params);
      const { token, user } = res.data;
      setUser(user);
      persist(user, token);
      return user;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    persist(null);
  };

  useEffect(() => {
    void refresh();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, setUser, refresh, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
