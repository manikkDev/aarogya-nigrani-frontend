import { AuthContext } from "@/hooks/useAuth";
import { api } from "@/services/api";
import type { User as HealthUser } from "@/types/health";
import { ReactNode, useEffect, useState } from "react";
import { toast } from "sonner";

const storageKey = "samved-auth";

const readStoredAuth = () => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(storageKey);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { token?: string; user?: HealthUser };
    if (!parsed?.token || !parsed?.user) return null;
    return { token: parsed.token, user: parsed.user };
  } catch {
    return null;
  }
};

const persistAuth = (token: string, user: HealthUser) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(storageKey, JSON.stringify({ token, user }));
};

const clearPersistedAuth = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(storageKey);
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<HealthUser | null>(null);
  const [profile, setProfile] = useState<HealthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = readStoredAuth();
    if (stored) {
      setToken(stored.token);
      setUser(stored.user);
      setProfile(stored.user);
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { token: nextToken, user: nextUser } = await api.login(email, password);
      setToken(nextToken);
      setUser(nextUser);
      setProfile(nextUser);
      persistAuth(nextToken, nextUser);
      toast.success("Signed in successfully!");
      return nextUser;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to sign in";
      toast.error(message);
      throw error;
    }
  };

  const signUp = async (email: string, password: string, role: HealthUser["role"]) => {
    try {
      const { token: nextToken, user: nextUser } = await api.register(email, password, role);
      setToken(nextToken);
      setUser(nextUser);
      setProfile(nextUser);
      persistAuth(nextToken, nextUser);
      toast.success("Account created successfully!");
      return nextUser;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create account";
      toast.error(message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      setProfile(null);
      setToken(null);
      clearPersistedAuth();
      toast.success("Signed out successfully!");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to sign out";
      toast.error(message);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        token,
        loading,
        signIn,
        signUp,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
