import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#top" className="brand" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true" />
          <span>React Hooks Guide</span>
        </a>

        <button
          type="button"
          className={`hamburger${isMenuOpen ? " is-open" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="hamburger__line" />
          <span className="hamburger__line" />
          <span className="hamburger__line" />
        </button>

        <nav
          id="site-nav"
          className={`site-nav${isMenuOpen ? " is-open" : ""}`}
          aria-label="Primary"
        >
          <a href="#usestate" onClick={closeMenu}>useState</a>
          <a href="#useeffect" onClick={closeMenu}>useEffect</a>
          <a href="#usecontext" onClick={closeMenu}>useContext</a>
          <a href="#useref" onClick={closeMenu}>useRef</a>
          <a href="#usememo" onClick={closeMenu}>useMemo</a>
          <a href="#usecallback" onClick={closeMenu}>useCallback</a>
          <a href="#usereducer" onClick={closeMenu}>useReducer</a>
          <a href="#custom" onClick={closeMenu}>Custom hooks</a>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;
