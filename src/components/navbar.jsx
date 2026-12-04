import { Link, useLocation } from "react-router-dom";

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