import "../Styles/Navbar.css";
import Logo from "../assets/logo.svg";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
  <img src={Logo} alt="CloudWhisper" />
</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Blog</li>
        <li>Pages</li>
        <li>Pricing</li>
      </ul>

      <button className="nav-btn">
        Start Free Trial
      </button>
    </nav>
  );
}

export default Navbar;