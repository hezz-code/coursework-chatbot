function Home() {
  return (
    <>
      <div className = "image-text-reverse">
        <div>
          <h3>Welcome to the Queen Elizabeth II Chat Bot</h3>
          <p className="subtitle">Ask about her life, reign and legacy here.</p>
          <button onClick={() => window.location.href = '/information'}>Chat with our Bot!</button>
        </div>
        <img src="src/assets/queen_ai.png" alt="Queen Elizabeth II AI image"  fetchPriority="high" style={{ height: "600px"}} />
      </div>
    </>
  );
}

export default Home;