import { createContext, useContext, useEffect, useState } from "react";
import type { RecordModel } from "pocketbase";
import { pb } from "../lib/pb";

interface AuthContextType {
  user: RecordModel | null;
  isAuthenticated: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<RecordModel | null>(pb.authStore.record);

  useEffect(() => {
    return pb.authStore.onChange((_token, record) => {
      setUser(record);
    });
  }, []);

  const logout = () => {
    pb.authStore.clear();
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook da ga lako koristiš svuda
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
