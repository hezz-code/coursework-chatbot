import Timeline from "../components/timeline";

function Home() {
  return (
    <>
      <h2>Welcome to the home page</h2>
      <div className="image-text-reverse">
        <div>
          <h2>Welcome to the Queen Elizabeth II Chat Bot</h2><br />
          <button onClick={() => window.location.href = '/chat'}>Chat with our bot</button>
      <div className = "image-text-reverse">
        <div>
          <h3>Welcome to the Queen Elizabeth II Chat Bot</h3>
          <p className="subtitle">Ask about her life, reign and legacy here.</p>
          <button onClick={() => window.location.href = '/information'}>Chat with our Bot!</button>
        </div>
        <img src="src/assets/queen_ai.png" alt="Queen Elizabeth II AI image" fetchPriority="high" style={{ height: "600px", objectFit: "cover" }} />
      </div>

      <Timeline />
    </>
  );
}

export default Home;