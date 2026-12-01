import { useNavigate } from "react-router-dom";
import Timeline from "../components/timeline";

function Home() {
  const navigate = useNavigate();

  return (
    <>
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