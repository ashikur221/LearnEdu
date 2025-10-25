import { AuthContext } from "@/context";
import { useCallback, useEffect, useState } from "react";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // check if user is logged in
  useEffect(() => {
    const saveToken = localStorage.getItem("token");
    const saveUser = localStorage.getItem("user");

    if (saveToken && saveUser) {
      setToken(saveToken);
      setUser(JSON.parse(saveUser));
    }
  }, []);

  // handle auth
  const handleAuthSuccess = useCallback((data) => {
    const newToken = data?.token;
    const newUser = data?.user || data?.data;

    setToken(newToken);
    setUser(newUser);

    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
    const email = newUser?.email || data?.email;
    if (email) localStorage.setItem("email", email);
  }, []);

  // handle logout
  const handleLogout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("email");
  }, []);

  const contextValue = {
    user,
    setUser,
    token,
    handleAuthSuccess,
    handleLogout,
  };
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
