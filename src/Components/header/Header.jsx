import './Header.css';
import { MdNightlight,MdLightMode } from "react-icons/md";
function Header({ theme, setTheme }) {
  return (
    <header>
      <h1>Code Editor</h1>
      <button
        className={`theme-toggle ${theme}`}
        onClick={() => setTheme(theme === "vs-dark" ? "light" : "vs-dark")}
      >
        <span className="icon">
            {theme === "vs-dark" ? <MdLightMode /> : <MdNightlight />}
        </span>
      </button>
    </header>
  );
}

export default Header;
