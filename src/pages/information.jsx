function About() {
  return (
    <>
      <h2>About the Queen</h2>
      <div className = "image-text">
        <img src="src/assets/queen.png" alt="Queen Elizabeth II" />
        <div>
          <h2>Heading</h2>
          <p>Text</p>
        </div>
      </div>
      <div className = "image-text-reverse">
        <div>
          <h2>Heading</h2>
          <p>Text</p>
        </div>
        <img src="src/assets/palace.png" alt="Buckingham Palace" />
      </div>
      <div className = "image-text">
        <img src="src/assets/bot.png" alt="Chatbot picture" />
        <div>
          <h2>Heading</h2>
          <p>Text</p>
        </div>
      </div>
      <div className = "image-text-reverse">
        <div>
          <h2>Heading</h2>
          <p>Text</p>
        </div>
        <img src="src/assets/botphone.png" alt="Chatbot phone" />
      </div>
    </>
  )
}

export default About;