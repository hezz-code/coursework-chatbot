/**
 * @fileoverview Chat page. Wraps the {@link ChatBox} component with a page
 * heading. Served at the `/chat` route.
 */

import ChatBox from "../components/chatbox.jsx";
import "./chat.css";

/**
 * Chat page component.
 *
 * Renders the page title and the {@link ChatBox} where the user talks to the
 * Queen Elizabeth II chatbot. Takes no props. Rendered at `/chat` inside the
 * `WithoutJumbotron` layout in `App.jsx`.
 *
 * @component
 * @returns {JSX.Element} The rendered chat page.
 */
function Chat() {
  return (
    <section className="chat-page">
      <h2>Chat with the Queen Elizabeth II</h2>
      <ChatBox />
    </section>
  );
}

export default Chat;