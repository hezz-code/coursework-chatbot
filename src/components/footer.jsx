/**
 * @fileoverview Site-wide footer with links to the legal pages.
 */

import { Link } from "react-router-dom";

/**
 * Footer component.
 *
 * Renders on every page (see `App.jsx`) and links to the Terms of Service,
 * Cookies and Privacy Policy pages. Takes no props.
 *
 * @component
 * @returns {JSX.Element} The rendered `<footer>` element.
 */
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