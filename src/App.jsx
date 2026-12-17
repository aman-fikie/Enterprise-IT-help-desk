import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";

// Routing
import AppRoutes from "./routes/AppRoutes";

// Store & Theme (Using Barrel Imports)
import { useThemeStore } from "./store";
import { lightTheme, darkTheme } from "./theme";

function AppInner() {
  const { theme: mode } = useThemeStore();

  const currentTheme = mode === "dark" ? darkTheme : lightTheme;

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [mode]);

  return (
    <ConfigProvider theme={currentTheme}>
      <AppRoutes />
    </ConfigProvider>
  );
}

/**
 * Root Application Component
 * Configures Ant Design design tokens, Zustand theme state, and React Router.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}
