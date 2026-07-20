import { useTheme } from "../hooks/useTheme";
import ThemeToggle from "./ThemeToggle";

function Intro() {
  const { theme } = useTheme();

  return (
    <section className="intro" id="top">
      <h1>React Hooks, explained on a page that uses them</h1>
      <p className="intro__lede">
        This page covers the core React hooks — what each one does and where
        you'd actually reach for it in a real frontend — and it's themeable
        because it's built with them. The light/dark switch below is powered
        entirely by <code>ThemeContext</code>: one Provider at the root, and
        any component anywhere in the tree can read or change the theme with
        the <code>useTheme()</code> hook, no prop drilling required.
      </p>

      <div className="intro__theme-row">
        <ThemeToggle />
        <span className="intro__theme-label">
          Current theme: <strong>{theme}</strong> · saved to localStorage
        </span>
      </div>
    </section>
  );
}

export default Intro;
