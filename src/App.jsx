import { Routes, Route, Outlet } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer";
import Home from "./pages/home";
import Information from "./pages/information.jsx";
import Chat from "./pages/chat";
import Jumbotron from "./components/Jumbotron.jsx";
import Tos from "./pages/tos.jsx";
import Cookies from "./pages/cookies.jsx";
import Privacy from "./pages/privacy.jsx";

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

function WithoutJumbotron() {
  return (
    <main>
      <Outlet />
    </main>
  );
}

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