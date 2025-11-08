import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const fakeUser = {
      name: "Demo User",
      email,
      isPremium: email.includes("premium"),
      token: "mock-jwt",
    };
    setUser(fakeUser);
    localStorage.setItem("user", JSON.stringify(fakeUser));
    return true;
  };

  const signup = (name, email, password) => {
    const fakeUser = {
      name,
      email,
      isPremium: false,
      token: "mock-signup",
    };
    setUser(fakeUser);
    localStorage.setItem("user", JSON.stringify(fakeUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const upgradeToPremium = () => {
    if (!user) return;
    const updated = { ...user, isPremium: true };
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const downgradeToFree = () => {
    if (!user) return;
    const updated = { ...user, isPremium: false };
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        loading,
        upgradeToPremium,
        downgradeToFree,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
