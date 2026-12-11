/**
 * @fileoverview Site-wide navigation bar. Shows the app title and links to the
 * main pages, and applies a style variant depending on the current route.
 */

import { Link, useLocation } from "react-router-dom";

/**
 * Navigation bar component.
 *
 * Reads the current URL path and adds a modifier class so the navbar's corners
 * match the page layout:
 * - `/` and `/chat*` use `navbar--rounded`
 * - `/information*` uses `navbar--top-rounded`
 * - any other path has no modifier
 *
 * @component
 * @returns {JSX.Element} The rendered `<nav>` element.
 */
function Navbar() {
  const { pathname } = useLocation();

  // Determine the variant of the navbar based on the current route
  let variant = "";
  if (pathname === "/" || pathname.startsWith("/chat")) variant = "navbar--rounded";
  if (pathname.startsWith("/information")) variant = "navbar--top-rounded";

  return (
    <nav className={`navbar ${variant}`}>
      <h1>Queen Elizabeth II Chatbot</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/information">Information</Link></li>
        <li><Link to="/chat">Chat</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;