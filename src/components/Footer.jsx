import "../Styles/Footer.css";
import Logo from "../assets/logo.svg";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <img
            src={Logo}
            alt="CloudWhisper Logo"
            className="footer-logo"
          />

          <p>
            Lorem ipsum dolor sit amet consectetur.
            Sed eleifend ultrices sed eget.
          </p>
        </div>

        <div className="footer-links">
          <h4>Main Pages</h4>

          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-links">
          <h4>Utility Pages</h4>

          <a href="#">Start Here</a>
          <a href="#">Style Guide</a>
          <a href="#">Licenses</a>
          <a href="#">Changelog</a>
        </div>

      </div>

      <div className="footer-divider"></div>

      <div className="footer-cta">

        <p className="footer-tag">
          Download now
        </p>

        <h2>
          Everything you need to amplify
          <br />
          your voice
        </h2>

        <div className="footer-users">

          <div className="footer-avatars">
            <img src="https://i.pravatar.cc/50?img=1" alt="" />
            <img src="https://i.pravatar.cc/50?img=2" alt="" />
            <img src="https://i.pravatar.cc/50?img=3" alt="" />
            <img src="https://i.pravatar.cc/50?img=4" alt="" />
          </div>

          <span>150K+ people already joined</span>

        </div>

        <button>
          Start free trial
        </button>

      </div>

      <div className="footer-bottom">
        <p>© 2026 CloudWhisper</p>
      </div>

    </footer>
  );
}

export default Footer;