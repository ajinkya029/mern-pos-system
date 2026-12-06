import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const C = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem("pos_token"))
      api
        .get("/auth/me")
        .then((r) => setUser(r.data.user))
        .catch(() => localStorage.removeItem("pos_token"))
        .finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    localStorage.setItem("pos_token", data.token);
    setUser(data.user);
  };
  const logout = () => {
    localStorage.removeItem("pos_token");
    setUser(null);
  };
  return (
    <C.Provider value={{ user, loading, login, logout }}>{children}</C.Provider>
  );
}
export const useAuth = () => useContext(C);
