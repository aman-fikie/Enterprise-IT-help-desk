import { Tooltip } from "antd";
import { SunOutlined, MoonOutlined } from "@ant-design/icons";
import { useThemeStore } from "../../store/themeStore";
import "./ThemeToggle.css";

export default function ThemeToggle() {
  const { theme: mode, toggleTheme } = useThemeStore();
  const isDark = mode === "dark";

  return (
    <Tooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
      <button
        className={`theme-toggle ${isDark ? "theme-toggle--dark" : "theme-toggle--light"}`}
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        type="button"
      >
        <span className="theme-toggle-track">
          <span className="theme-toggle-thumb">
            {isDark ? (
              <MoonOutlined className="theme-toggle-icon theme-toggle-icon--active" />
            ) : (
              <SunOutlined className="theme-toggle-icon" />
            )}
          </span>
        </span>
      </button>
    </Tooltip>
  );
}
