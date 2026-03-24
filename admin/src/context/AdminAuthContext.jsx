import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/api";

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("admin_token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("admin_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      return;
    }

    const bootstrap = async () => {
      try {
        const { data } = await api.get("/auth/me");
        if (data.user.role !== "admin") {
          logout();
          return;
        }
        setUser(data.user);
        localStorage.setItem("admin_user", JSON.stringify(data.user));
      } catch (error) {
        logout();
      }
    };

    bootstrap();
  }, [token]);

  const login = async ({ email, password }) => {
    setLoading(true);

    try {
      const { data } = await api.post("/admin/login", { email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("admin_token", data.token);
      localStorage.setItem("admin_user", JSON.stringify(data.user));
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.response?.data?.message || "Admin login failed" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
  };

  const value = useMemo(
    () => ({ token, user, loading, login, logout, isAuthenticated: Boolean(token) }),
    [token, user, loading]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};

export const useAdminAuth = () => useContext(AdminAuthContext);
