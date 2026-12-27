// Global login state. The token is kept in localStorage so a page refresh keeps you logged in.
import { createContext, useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { TOKEN_KEY, errorMessage } from "../services/api";
import { authService } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!localStorage.getItem(TOKEN_KEY));
  const [error, setError] = useState("");

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setError("");
  }, []);

  // After a refresh, load the user again using the saved token
  const restore = useCallback(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    setLoading(true);
    setError("");
    authService.me()
      .then(setUser)
      .catch((err) => { if (err.response?.status !== 401) setError(errorMessage(err)); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const expired = () => {
      clearSession();
      toast.error("Your session ended. Please log in again.", { id: "expired" });
    };
    window.addEventListener("auth:expired", expired);
    restore();
    return () => window.removeEventListener("auth:expired", expired);
  }, [clearSession, restore]);

  const saveSession = ({ user, token }) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(user);
    return user;
  };

  const value = {
    user, loading, error, restore, setUser,
    login: async (body) => saveSession(await authService.login(body)),
    register: async (body) => saveSession(await authService.register(body)),
    logout: async () => {
      await authService.logout().catch(() => {});
      clearSession();
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
