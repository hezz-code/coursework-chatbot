/**
 * @fileoverview Privacy page. Currently shows placeholder text; intended to
 * hold the site's privacy policy. Served at the `/privacy` route.
 */

/**
 * Privacy page component.
 *
 * Renders the page heading and the privacy policy text. Takes no props.
 * Rendered at `/privacy` inside the `WithJumbotron` layout in `App.jsx` and
 * linked from the footer.
 *
 * @component
 * @todo Replace the placeholder (lorem ipsum) text with the real privacy policy.
 * @returns {JSX.Element} The rendered privacy page.
 */
function Privacy() {
  return (
    <div className="privacy-page">
      <h1>Privacy Policy</h1>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>

    </div>
  );
}

export default Privacy;
