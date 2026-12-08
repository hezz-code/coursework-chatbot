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
    reply: "Oh, nothing terribly grand, I'm afraid. I tends to prefer something quite simple in the morning like a bowl of cornflakes. ",
    followups: [],
  },
  {
    keywords: ["ask you", "what can i ask"],
    reply: "You can ask me when I was born, died, how long my reign was, my favourite breakfast etc.", /* change later */
    followups: ["When were you born?", "When were you crowned?", "How long was your reign?"],
  },
];

const fallback = {
  reply: "Sorry, I don't know about that yet. Try asking when she was born, crowned, or how long she reigned.",
  followups: ["When were you born?", "When were you crowned?"],
};

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findResponse(message) {
  // Find the first response that has a keyword matching the message, or return the fallback if none match
  return (
    responses.find((response) =>
      response.keywords.some((keyword) => 
        new RegExp(`\\b${escapeRegex(keyword)}\\b`, "i").test(message)
      )
    ) ?? fallback
  );
}

function getReply(text, history = []) {
  // Find the response that matches the input text
  // Return the reply and up to 2 follow-up suggestions that haven't been asked yet

  // Find the response that matches the input text
  const matchedResponse = findResponse(text.toLowerCase());
  console.log("Matched response:", matchedResponse);
  
  // Keep track of what has already been asked to avoid repeating suggestions
  const asked = new Set(history.map((message) => message.toLowerCase()));
  asked.add(text.toLowerCase());

  // Filter the follow-up suggestions to only include those that haven't been asked yet, and limit to 2 suggestions
  const suggestions = matchedResponse.followups
    .filter((suggestion) => !asked.has(suggestion.toLowerCase()))
    .slice(0, 2);
  
  return { reply: matchedResponse.reply, suggestions};
}

app.post("/api/message", (req, res) => {
  const { text, history = [] } = req.body;
  console.log("Received:", text);
  res.json( getReply(text, history) );
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});