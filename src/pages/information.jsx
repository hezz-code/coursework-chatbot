function About() {
  return (
    <>
    <meta name="viewport" content="width=device-width, initial-scale=1"></meta>
      <div className = "image-text">
        <img src="src/assets/queen.png" alt="Queen Elizabeth II" />
        <div>
          <h2>Queen Elizabeth II</h2>
          <p>Elizabeth Alexandra Mary was born in London on 21 April 1926. She became Queen on 6 February 1952, following the death of her father, King George VI, and was crowned at Westminster Abbey on 2 June 1953.</p>
        </div>
      </div>
      <div className = "image-text-reverse-background">
        <div className = "image-text-reverse">
          <div>
            <h2>A Record-Breaking Reign</h2>
            <p>Her reign lasted 70 years, the longest of any British monarch. She celebrated her Platinum Jubilee in 2022 and passed away at Balmoral Castle on 8 September 2022, aged 96.</p>
          </div>
          <img src="src/assets/palace2.png" alt="Buckingham Palace" />
        </div>
      </div>
      <div className = "image-text">
        <img src="src/assets/bot.png" alt="Chatbot picture" />
        <div>
          <h2>Meet the Chat Bot</h2>
          <p>Our chat bot lets you ask questions about the Queen’s life, reign and legacy in plain English. Ask about key dates, famous events, or what life was like during her time on the throne.</p>
        </div>
      </div>
      <div className = "image-text-reverse-background">
        <div className = "image-text-reverse">
          <div>
            <h2>How to Use It</h2>
            <p>Head to the Chat page, type your question into the box and press send. Try something like “When was the coronation?” or “What was the Platinum Jubilee?” Please note the bot is an AI, so it can make mistakes.</p>
          </div>
          <img src="src/assets/botphone.png" alt="Chatbot phone" />
        </div>
      </div>
    </>
  )
}

export default About;