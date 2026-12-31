import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem("token"))
  );

  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const authenticate = async (path, details) => {
    const res = await api.post(path, details);
    localStorage.setItem("token", res.data.data.token);
    setUser(res.data.data.user);
  };

  const value = {
    user,
    loading,
    login: (details) => authenticate("/auth/login", details),
    register: (details) => authenticate("/auth/register", details),
    updateProfile: async (details) => {
      const res = await api.put("/auth/me", details);
      setUser(res.data.data.user);
    },
    changePassword: async (details) => {
      const res = await api.put("/auth/password", details);
      localStorage.setItem("token", res.data.data.token);
    },
    logout: () => {
      localStorage.removeItem("token");
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
