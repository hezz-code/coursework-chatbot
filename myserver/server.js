import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

const MAX_TEXT_LENGTH = 500;
const MAX_HISTORY_ITEMS = 50;

app.use(cors());
app.use(express.json({ limit: "10kb" }));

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
    keywords: ["died", "death", "passed", "die", "pass away"],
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
    reply: "Oh, nothing terribly grand, I'm afraid. I tend to prefer something quite simple in the morning like a bowl of cornflakes. ",
    followups: [],
  },
  {
    keywords: ["ask you", "what can i ask"],
    reply: "You can ask me when I was born, died, how long my reign was, my favourite breakfast etc.", /* change later */
    followups: ["When were you born?", "When were you crowned?", "How long was your reign?"],
  },
];

const fallback = {
  reply: "Sorry, I don't know about that yet. Try asking when I was born, crowned, or how long she reigned.",
  followups: ["When were you born?", "When were you crowned?"],
};

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Guarded state responses
const insults = {
    keywords: ['stupid', 'idiot', 'dumb', 'moron'],
    reply: 'How dare you! Apologise to the Queen at once.',
    followups: [],
};

const apologies = {
    keywords: ['sorry', 'apologise', 'apologize', 'apologies'],
    reply: 'Apology accepted. How may I help you?',
    followups: [],
};

const guardedFallback = {
    reply: 'You must first apologize to the Queen.',
    followups: ['My apologies', 'I am sorry'],
};

// Convert an array of words into a regex that matches any of them as whole words, case-insensitive
const toRegex = (words) => new RegExp(`\\b(${words.join('|')})\\b`, 'i');
const INSULT_RE = toRegex(insults.keywords);
const APOLOGY_RE = toRegex(apologies.keywords);

// Function to check if a message is rude or apologetic
const isRude = (text) => INSULT_RE.test(text);
const isApology = (text) => APOLOGY_RE.test(text);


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

function getReply(text, history = [], guarded) {
  // Find the response that matches the input text
  // Return the reply and up to 2 follow-up suggestions that haven't been asked yet and the current guarded state

  // Guarded state handling
  if (guarded) {
    // Only accept the apology if it isn't also an insult ("sorry, you idiot")
    if (isApology(text) && !isRude(text)) {
      return { guarded: false, reply: apologies.reply, suggestions: [] };
    }
    // If the user is still rude, remain in guarded state and return the guarded fallback reply
    return { guarded: true, reply: guardedFallback.reply, suggestions: guardedFallback.followups };
  }

  // If the user is rude, enter guarded state and return the insult reply
  if (isRude(text)) {
    return { guarded: true, reply: insults.reply, suggestions: [] };
  }


  // Find the response that matches the input text
  const matchedResponse = findResponse(text.toLowerCase());
  
  // Keep track of what has already been asked to avoid repeating suggestions
  const asked = new Set(history.map((message) => message.toLowerCase()));
  asked.add(text.toLowerCase());

  // Filter the follow-up suggestions to only include those that haven't been asked yet, and limit to 2 suggestions
  const suggestions = matchedResponse.followups
    .filter((suggestion) => !asked.has(suggestion.toLowerCase()))
    .slice(0, 2);
  
  return { guarded: false, reply: matchedResponse.reply, suggestions};
}

app.post("/api/message", (req, res) => {
  // Validate the request body
  const { text, history = [], guarded = false } = req.body ?? {};

  if (typeof text !== "string" || !text.trim() || text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({ error: "`text` must be a non-empty string (max 500 chars)." });
  }
  if (
    !Array.isArray(history) ||
    history.length > MAX_HISTORY_ITEMS ||
    !history.every((m) => typeof m === "string")
  ) {
    return res.status(400).json({ error: "`history` must be an array of strings." });
  }

  // Return the reply and suggestions
  res.json(getReply(text, history, guarded));
});

// Error handler
app.use((err, req, res, _next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: "Something went wrong." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});