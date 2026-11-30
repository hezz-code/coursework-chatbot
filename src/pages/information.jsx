function About() {
  return (
    <>
      <h2>About the Queen</h2>
      <div className = "image-text">
        <img src="src/images/queen.png" alt="Queen Elizabeth II" />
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
        <img src="src/images/palace.png" alt="Buckingham Palace" />
      </div>
      <div className = "image-text">
        <img src="src/images/bot.png" alt="Chatbot picture" />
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
        <img src="src/images/botphone.png" alt="Chatbot phone" />
      </div>
    </>
  )
}

export default About;