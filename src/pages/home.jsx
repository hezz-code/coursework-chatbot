function Home() {
  return (
    <>
      <h2>Welcome to the home page</h2>
      <div className = "image-text-reverse">
        <div>
          <h2>Welcome to the Queen Elizabeth II Chat Bot</h2><br></br>
          <button onClick={() => window.location.href = '/information'}>Chat with our bot</button>
        </div>
        <img src="src/assets/queen_ai.png" alt="Queen Elizabeth II AI image"  fetchPriority="high" style={{ height: "600px"}} />
      </div>
    </>
  );
}

export default Home;