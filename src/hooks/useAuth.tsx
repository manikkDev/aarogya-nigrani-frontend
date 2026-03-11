import type { User as HealthUser } from "@/types/health";
import { createContext, useContext } from "react";

interface AuthContextType {
  user: HealthUser | null;
  profile: HealthUser | null;
  token: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<HealthUser>;
  signUp: (email: string, password: string, role: HealthUser["role"]) => Promise<HealthUser>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
