import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <img></img>
      <ul>
        <li><Link to="/tos">Terms of Service</Link></li>
        <li><Link to="/cookies">Cookies</Link></li>
        <li><Link to="/privacy">Privacy Policy</Link></li>
      </ul>
    </footer>
  );
}

export default Footer;