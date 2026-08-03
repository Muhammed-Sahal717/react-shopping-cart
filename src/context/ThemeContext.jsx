import { createContext, useState, useEffect } from "react";

// 1. Create the Theme Context
export const ThemeContext = createContext();

// 2. Create the Theme Provider component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // Toggle between light and dark themes
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // Sync data-theme attribute on <html> element for CSS variable styling
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
