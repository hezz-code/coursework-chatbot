/**
 * @fileoverview Home page. Introduces the chatbot with a welcome hero section
 * and shows a timeline of the Queen's life. Served at the `/` route.
 */

import { useNavigate } from "react-router-dom";
import Timeline from "../components/timeline";

/**
 * Home page component.
 *
 * Contains two sections:
 * 1. A hero with a welcome message, a button that navigates to `/chat`, and an image.
 * 2. A timeline section rendering the {@link Timeline} component.
 *
 * Takes no props. Rendered at `/` inside the `WithoutJumbotron` layout in `App.jsx`.
 *
 * @component
 * @returns {JSX.Element} The rendered home page.
 */
function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero: welcome text, call-to-action button and image */}
      <div className="image-text-reverse">
        <div>
          <h3>Welcome to the Queen Elizabeth II Chat Bot</h3>
          <p className="subtitle">Ask about her life, reign and legacy here.</p>
          <button onClick={() => navigate("/chat")}>Chat with our Bot!</button>
        </div>
        <img
          src="src/assets/queen_ai.png"
          alt="Queen Elizabeth II AI image"
          fetchPriority="high"
          style={{ height: "800px", objectFit: "cover" }}
        />
      </div>

      {/* Timeline of key events in her life */}
      <section className="timeline-section">
        <h2>The Life of Queen Elizabeth II</h2>
        <p className="subtitle">
          Key moments from 1926 to 2022. Hover over a year to find out more.
        </p>
        <Timeline />
      </section>
    </>
  );
}

export default Home;