/**
 * @fileoverview Cookies page. Currently shows placeholder text; intended to
 * hold the site's cookie policy. Served at the `/cookies` route.
 */

/**
 * Cookies page component.
 *
 * Renders the page heading and the cookie policy text. Takes no props.
 * Rendered at `/cookies` inside the `WithJumbotron` layout in `App.jsx` and
 * linked from the footer.
 *
 * @component
 * @todo Replace the placeholder (lorem ipsum) text with the real cookie policy.
 * @returns {JSX.Element} The rendered cookies page.
 */
function Cookies() {
  return (
    <div className="cookies-page">
      <h1>Cookies</h1>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>

    </div>
  );
}

export default Cookies;