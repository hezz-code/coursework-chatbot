import { useEffect, useRef, useState } from "react";
import "./chatbox.css";
import guardLeft from "../assets/queens_guard_1_nobg.png";
import guardRight from "../assets/queens_guard_2_nobg.png";

const API_URL = "http://localhost:3001/api/message";

export default function ChatBox() {

  // State for messages, input, and loading status
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Greetings. I am Queen Elizabeth II, what you like to ask me?" },
  ]);
  const [suggestions, setSuggestions] = useState([]);
  
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const logRef = useRef(null);

  const [guarded, setGuarded] = useState(false);

  // Keep the newest message in view
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  // Send a message to the server and handle the response
  async function sendMessage(text, e) {
    e?.preventDefault();
    text = text.trim();
    if (!text || loading) return;
    const history = messages
      .filter((message) => message.role === "user")
      .map((message) => message.content);

    // Add the user's message to the chat
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    // Clear suggestions and input, set loading state
    setSuggestions([]);
    setInput("");
    setLoading(true);

    // Send the message to the server
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, history, guarded }),
      });
      // Check for server errors
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      console.log(data);
      // Add the server's reply to the messages
      setMessages((prev) => [
        ...prev, 
        { role: "assistant", content: data.reply, guarded: data.guarded },
      ]);
      // Update the suggestions
      setSuggestions(data.suggestions);
      // Update the guarded state
      setGuarded(data.guarded);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I couldn't reach the server." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={`pb-layout${guarded ? " pb-layout--guarded" : ""}`}>
      <img
        className={`pb-guard${guarded ? " pb-guard--visible" : ""}`}
        src={guardLeft}
        alt=""
        aria-hidden="true"
      />

      <div className="pb" aria-label="Chat">
        {/* Telephone box top */}
        <svg className="pb-roof" viewBox="0 0 340 56" aria-hidden="true" preserveAspectRatio="none">
          <path d="M0 56 L0 40 Q0 24 24 20 Q170 -6 316 20 Q340 24 340 40 L340 56 Z" fill="var(--pb-red)" />
          <path d="M0 56 L0 40 Q0 24 24 20 Q170 -6 316 20 Q340 24 340 40" fill="none" stroke="var(--pb-red-dark)" strokeWidth="2" />
          <path d="M152 30 L150 16 L160 23 L170 12 L180 23 L190 16 L188 30 Z" fill="var(--pb-brass)" />
        </svg>

        <div className="pb-body">
          <div className="pb-sign">TELEPHONE</div>

          {/* Message window */}
          <div className="pb-background">
            <div className="pb-log" ref={logRef} role="log" aria-live="polite" aria-label="Conversation">
              {messages.map((m, i) => (
                <p key={i} className={`pb-msg pb-msg--${m.role}${m.role === "assistant" && m.guarded ? " pb-msg--guarded" : ""}`}>
                  {m.content}
                </p>
              ))}
              {!loading && suggestions.length > 0 && (
                <div className="pb-suggestions">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => sendMessage(s, null)}>{s}</button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Input slot */}
          <form className="pb-slot" onSubmit={(e) => sendMessage(input, e)}>
            <label className="pb-sr" htmlFor="pb-input">Your message</label>
            <input
              id="pb-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message"
              autoComplete="off"
              maxLength={500}
            />
            <button type="submit" disabled={loading || !input.trim()}>Send</button>
          </form>
        </div>

        <div className="pb-plinth" aria-hidden="true" />
      </div>

      <img
        className={`pb-guard${guarded ? " pb-guard--visible" : ""}`}
        src={guardRight}
        alt=""
        aria-hidden="true"
      />
  </section>
  );
}