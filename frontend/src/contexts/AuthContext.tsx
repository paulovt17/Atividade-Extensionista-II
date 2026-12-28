import { useEffect, useState, type ReactNode } from "react";

import { api } from "../services/api";

import {
  AuthContext,
  type User,
  type LoginData,
  type RegisterData,
} from "./auth-context";

interface AuthResponse {
  message: string;
  user: User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const response = await api<{ user: User }>("/auth/me");

        setUser(response.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function login(data: LoginData) {
    const response = await api<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });

    setUser(response.user);
  }

  async function register(data: RegisterData) {
    await api<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async function logout() {
    await api<{ message: string }>("/auth/logout", {
      method: "POST",
    });

    setUser(null);
  }

  async function deleteAccount() {
    await api<{ message: string }>("/auth/me", {
      method: "DELETE",
    });

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}