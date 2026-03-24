import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "admin" | "teacher" | "student";

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType>({
  darkMode: false,
  toggleDarkMode: () => {},
  currentRole: "student",
  setCurrentRole: () => {},
  sidebarOpen: true,
  setSidebarOpen: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>("admin");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <AppContext.Provider
      value={{ darkMode, toggleDarkMode, currentRole, setCurrentRole, sidebarOpen, setSidebarOpen }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
