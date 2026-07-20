import { useTheme } from "../hooks/useTheme";
function ThemeToggle({ size = "md" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`theme-toggle theme-toggle--${size}`}
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__stars" aria-hidden="true">
          <span className="star" />
          <span className="star" />
          <span className="star" />
          <span className="star" />
        </span>
        <span className="theme-toggle__thumb">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-toggle__icon theme-toggle__icon--sun">
            <circle cx="12" cy="12" r="5" />
            <g strokeLinecap="round">
              <line x1="12" y1="1.5" x2="12" y2="4" />
              <line x1="12" y1="20" x2="12" y2="22.5" />
              <line x1="1.5" y1="12" x2="4" y2="12" />
              <line x1="20" y1="12" x2="22.5" y2="12" />
              <line x1="4.4" y1="4.4" x2="6.2" y2="6.2" />
              <line x1="17.8" y1="17.8" x2="19.6" y2="19.6" />
              <line x1="4.4" y1="19.6" x2="6.2" y2="17.8" />
              <line x1="17.8" y1="6.2" x2="19.6" y2="4.4" />
            </g>
          </svg>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-toggle__icon theme-toggle__icon--moon">
            <path d="M20.5 14.5A9 9 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

export default ThemeToggle;
