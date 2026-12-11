/**
 * @fileoverview Terms of Service page. Currently shows placeholder text; intended to
 * hold the site's terms of service. Served at the `/terms` route.
 */

/**
 * Terms of Service page component.
 *
 * Renders the page heading and the terms of service text. Takes no props.
 * Rendered at `/terms` inside the `WithJumbotron` layout in `App.jsx` and
 * linked from the footer.
 *
 * @component
 * @todo Replace the placeholder (lorem ipsum) text with the real terms of service.
 * @returns {JSX.Element} The rendered terms of service page.
 */
function TermsOfService() {
  return (
    <div className="terms-page">
      <h1>Terms of Service</h1>

      <p>
       Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    

    </div>
  );
}

export default TermsOfService;