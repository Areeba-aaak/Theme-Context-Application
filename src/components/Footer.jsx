import ThemeToggle from "./ThemeToggle";

function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer__inner">
        <div>
          <p className="brand brand--footer">
            <span className="brand__mark" aria-hidden="true" />
            React Hooks Guide
          </p>
          <p className="site-footer__note">
            Theme is managed with the Context API and saved to localStorage —
            reload the page and it stays the way you left it.
          </p>
        </div>

        <ThemeToggle size="sm" />
      </div>
    </footer>
  );
}

export default Footer;
