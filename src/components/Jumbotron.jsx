/**
 * @fileoverview Promotional banner that links visitors to the chat page.
 */

import { Link } from "react-router-dom";

/**
 * Jumbotron banner component.
 *
 * Displays a call-to-action link to the `/chat` page. Takes no props. Rendered
 * above the page content by the `WithJumbotron` layout in `App.jsx`.
 *
 * @component
 * @returns {JSX.Element} The rendered banner.
 */
function Jumbotron() {
  return (
    <div className="jumbotron">
      <Link to="/chat" className="jumbotron-link">
        Try our chat bot →
      </Link>
    </div>
  );
}

export default Jumbotron;