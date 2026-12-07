import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Each entry: keywords to look for, and the reply to give
const responses = [
  {
    keywords: ["hello", "hi", "hey"],
    reply: "Hello. What would you like to ask me?",
    followups: ["When were you born?", "How long was your reign?"],
  },
  {
    keywords: ["born", "birth"],
    reply: "I was born on 21 April 1926 in Mayfair, London.",
    followups: [],
  },
  {
    keywords: ["crowned", "coronation"],
    reply: "I was crowned on 2 June 1953 at Westminster Abbey.",
    followups: [],
  },
  {
    keywords: ["died", "death", "passed", "die", "pass"],
    reply: "Unfortunately, I died on 8 September 2022 at Balmoral Castle, aged 96.",
    followups: [],
  },
  {
    keywords: ["reign", "how long"],
    reply: "I reigned for 70 years, from 1952 to 2022, the longest of any British monarch.",
    followups: [],
  },
    {
    keywords: ["bye"],
    reply: "Cheerio",
    followups: [],
  },
    {
    keywords: ["stupid", "idiot"],
    reply: "Oh my, thats rude.",
    followups: [],
  },
    {
    keywords: ["breakfast"],
    reply: "Oh, nothing terribly grand, I’m afraid. I tends to prefer something quite simple in the morning like a bowl of cornflakes. ",
    followups: [],
  },
  {
    keywords: ["ask you", "what can i ask"],
    reply: "You can ask me when I was born, died, how long my reign was, my favourite breakfast etc.", /* change later */
    followups: [],
  },
];

const fallback = "Sorry, I don't know about that yet. Try asking when she was born, crowned, or how long she reigned.";

function getReply(text) {
  const lower = text.toLowerCase();
  const matchedResponse = findResponse(lower);

  const suggestions = matchedResponse.followups
    .filter((s) => !asked.has(s.toLowerCase()))
    .slice(0, 3);
    
  for (const item of responses) {
    if (item.keywords.some((word) => lower.includes(word))) {
      return { reply: matchedResponse.reply, suggestions};
    }
  }
  return { reply: fallback, suggestions: [] };
}

function findResponse(message) {
  const text = message.toLowerCase();
  return (
    Object.values(responses).find(
      (response) => response.keywords && response.keywords.some((keyword) => text.includes(keyword))
    ) || responses.fallback
  );
}

app.post("/api/message", (req, res) => {
  const { text } = req.body;
  console.log("Received:", text);
  res.json( getReply(text) );
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});