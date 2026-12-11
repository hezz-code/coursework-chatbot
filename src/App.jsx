/**
 * @fileoverview Root component of the app. Defines the page layout (navbar,
 * routed content, footer) and the client-side routes. Routes are grouped into
 * two layouts: pages with a jumbotron banner and pages without one.
 */
 
import { Routes, Route, Outlet } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer";
import Home from "./pages/home";
import Information from "./pages/information.jsx";
import Chat from "./pages/chat";
import Jumbotron from "./components/jumbotron.jsx";
import Tos from "./pages/tos.jsx";
import Cookies from "./pages/cookies.jsx";
import Privacy from "./pages/privacy.jsx";
 
/**
 * Layout route that renders the {@link Jumbotron} banner above the page content.
 * The matched child route is rendered inside `<main>` via `<Outlet />`.
 *
 * @component
 * @returns {JSX.Element} Jumbotron followed by the main content area.
 */
function WithJumbotron() {
  return (
    <>
      <Jumbotron />
      <main>
        <Outlet />
      </main>
    </>
  );
}
 
/**
 * Layout route that renders only the page content, with no jumbotron.
 * The matched child route is rendered inside `<main>` via `<Outlet />`.
 *
 * @component
 * @returns {JSX.Element} The main content area.
 */
function WithoutJumbotron() {
  return (
    <main>
      <Outlet />
    </main>
  );
}
 
/**
 * Root application component.
 *
 * Renders the {@link Navbar} and {@link Footer} on every page, with the
 * matched route between them:
 *
 * | Path           | Page          | Layout            |
 * | -------------- | ------------- | ----------------- |
 * | `/information` | `Information` | `WithJumbotron`   |
 * | `/tos`         | `Tos`         | `WithJumbotron`   |
 * | `/cookies`     | `Cookies`     | `WithJumbotron`   |
 * | `/privacy`     | `Privacy`     | `WithJumbotron`   |
 * | `/`            | `Home`        | `WithoutJumbotron`|
 * | `/chat`        | `Chat`        | `WithoutJumbotron`|
 *
 * Expects to be rendered inside a React Router `<BrowserRouter>` (or similar).
 *
 * @component
 * @returns {JSX.Element} The full application layout.
 */
function App() {
  return (
    <>
      <Navbar />
 
      <Routes>
        {/* Pages WITH the jumbotron */}
        <Route element={<WithJumbotron />}>
          <Route path="/information" element={<Information />} />
          <Route path="/tos" element={<Tos />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/privacy" element={<Privacy />} />
        </Route>
 
        {/* Pages WITHOUT the jumbotron */}
        <Route element={<WithoutJumbotron />}>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
        </Route>
      </Routes>
 
      <Footer />
    </>
  );
}
 
export default App;
 