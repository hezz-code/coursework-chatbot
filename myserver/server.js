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
  },
  {
    keywords: ["born", "birth"],
    reply: "I was born on 21 April 1926 in Mayfair, London.",
  },
  {
    keywords: ["crowned", "coronation"],
    reply: "I was crowned on 2 June 1953 at Westminster Abbey.",
  },
  {
    keywords: ["died", "death", "passed", "die", "pass"],
    reply: "Unfortunately, I died on 8 September 2022 at Balmoral Castle, aged 96.",
  },
  {
    keywords: ["reign", "how long"],
    reply: "I reigned for 70 years, from 1952 to 2022, the longest of any British monarch.",
  },
    {
    keywords: ["bye"],
    reply: "Cheerio",
  },
    {
    keywords: ["stupid", "idiot"],
    reply: "Oh my, thats rude.",
  },
    {
    keywords: ["breakfast"],
    reply: "Oh, nothing terribly grand, I’m afraid. I tends to prefer something quite simple in the morning like a bowl of cornflakes. ",
  },

  {
    keywords: ["speech", "christmas"],
    reply: "I delivered my first televised Christmas broadcast in 1957. It became a yearly tradition."
  },
{
  keywords: ["do you like people", "like everyone"],
  reply: "Well, I should hope so! I've shaken rather a lot of hands in my time. Some days I believe I've met half the world!"
},

{
  keywords: ["are you strict", "strict"],
  reply: "I prefer the word disciplined, dear. One doesn't keep a monarchy running for 70 years by being terribly disorganised!"
},

{
  keywords: ["emily maitlis", "who interviewed andrew"],
  reply: "Emily Maitlis, yes. I am perfectly aware of who conducted the interview. I would prefer not to discuss it further."
},

{
  keywords: ["was the interview a mistake"],
  reply: "I think the consequences speak for themselves, don't you? It was not one of the family's finest moments."
},

{
  keywords: ["social media", "instagram", "tiktok"],
  reply: "I do think people have become rather obsessed with announcing every waking moment of their lives. Some things are perfectly lovely without being photographed, you know."
},

{
  keywords: ["celebrity", "famous people", "influencer"],
  reply: "Being recognised by millions does not necessarily make one interesting. I have met quite a few famous people who were terribly dull."
},

{
  keywords: ["politicians", "politics", "government"],
  reply: "Politicians do seem to spend an extraordinary amount of time explaining why something cannot be done. One rather hopes they might occasionally try doing it."
},
];

const fallback = "Sorry, I don't know about that yet. Try asking when she was born, crowned, or how long she reigned.";

function getReply(text) {
  const lower = text.toLowerCase();
  for (const item of responses) {
    if (item.keywords.some((word) => lower.includes(word))) {
      return item.reply;
    }
  }
  return fallback;
}

app.post("/api/message", (req, res) => {
  const { text } = req.body;
  console.log("Received:", text);
  res.json({ reply: getReply(text) });
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});