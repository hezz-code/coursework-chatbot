/**
 * @fileoverview Express server for a "Queen" chatbot. Matches keywords in the
 * user's message to canned replies, suggests follow-up questions, and supports
 * a "guarded" state that is entered when the user is rude and exited when they
 * apologise.
 */

import express from "express";
import cors from "cors";

const app = express();

/**
 * Port the server listens on.
 * @constant {number}
 */
const PORT = 3001;

/**
 * Maximum allowed length of a single user message, in characters.
 * @constant {number}
 */
const MAX_TEXT_LENGTH = 500;

/**
 * Maximum number of previous messages accepted in the request `history`.
 * @constant {number}
 */
const MAX_HISTORY_ITEMS = 50;

app.use(cors());
app.use(express.json({ limit: "10kb" }));

/**
 * A canned response and the keywords that trigger it.
 *
 * @typedef {Object} ResponseEntry
 * @property {string[]} keywords - Words/phrases that trigger this response (matched as whole words, case-insensitive).
 * @property {string} reply - The text sent back to the user.
 * @property {string[]} followups - Suggested follow-up questions to offer the user.
 */

/**
 * The result returned by {@link getReply} and sent to the client.
 *
 * @typedef {Object} ReplyResult
 * @property {boolean} guarded - Whether the conversation is (still) in the guarded state.
 * @property {string} reply - The text reply to show the user.
 * @property {string[]} suggestions - Up to 2 follow-up questions not yet asked.
 */

/**
 * Standard responses, checked in order. The first entry with a matching
 * keyword wins.
 * @type {ResponseEntry[]}
 */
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

/**
 * Reply used when no entry in {@link responses} matches the message.
 * @type {{reply: string, followups: string[]}}
 */
const fallback = {
  reply: "Sorry, I don't know about that yet. Try asking when I was born, crowned, or how long she reigned.",
  followups: ["When were you born?", "When were you crowned?"],
};

/**
 * Escapes characters that have special meaning in regular expressions so a
 * string can be safely embedded in a `RegExp`.
 *
 * @param {string} str - The raw string to escape.
 * @returns {string} The escaped string.
 */
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Guarded state responses

/**
 * Keywords that put the conversation into the guarded state, and the reply given.
 * @type {{keywords: string[], reply: string, followups: string[]}}
 */
const insults = {
  keywords: ["stupid", "idiot", "dumb", "moron"],
  reply: "How dare you! Apologise to the Queen at once.",
  followups: [],
};

/**
 * Keywords that take the conversation out of the guarded state, and the reply given.
 * @type {{keywords: string[], reply: string, followups: string[]}}
 */
const apologies = {
  keywords: ["sorry", "apologise", "apologize", "apologies"],
  reply: "Apology accepted. How may I help you?",
  followups: [],
};

/**
 * Reply used while guarded and the user has not yet apologised.
 * @type {{reply: string, followups: string[]}}
 */
const guardedFallback = {
  reply: "You must first apologize to the Queen.",
  followups: ["My apologies", "I am sorry"],
};

/**
 * Converts an array of words into a regex that matches any of them as whole
 * words, case-insensitive.
 *
 * @param {string[]} words - Words to match.
 * @returns {RegExp} A case-insensitive, whole-word regular expression.
 */
const toRegex = (words) => new RegExp(`\\b(${words.join("|")})\\b`, "i");

/** @type {RegExp} Matches any word in {@link insults}. */
const INSULT_RE = toRegex(insults.keywords);

/** @type {RegExp} Matches any word in {@link apologies}. */
const APOLOGY_RE = toRegex(apologies.keywords);

/**
 * Checks whether a message contains an insult.
 *
 * @param {string} text - The user's message.
 * @returns {boolean} `true` if the message is rude.
 */
const isRude = (text) => INSULT_RE.test(text);

/**
 * Checks whether a message contains an apology.
 *
 * @param {string} text - The user's message.
 * @returns {boolean} `true` if the message contains an apology keyword.
 */
const isApology = (text) => APOLOGY_RE.test(text);

/**
 * Finds the first response whose keywords match the message as whole words.
 *
 * @param {string} message - The (lower-cased) user message to match against.
 * @returns {ResponseEntry | typeof fallback} The matching entry, or the fallback if none match.
 */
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

/**
 * Works out the reply to a user message, taking the guarded state into account.
 *
 * - If guarded: an apology (without an insult) lifts the guard; anything else
 *   keeps the guard and returns the guarded fallback.
 * - If not guarded: an insult enters the guarded state; otherwise the message
 *   is matched against {@link responses}.
 *
 * @param {string} text - The user's message.
 * @param {string[]} [history=[]] - Previous user messages, used to avoid repeating suggestions.
 * @param {boolean} guarded - Whether the conversation is currently in the guarded state.
 * @returns {ReplyResult} The reply, up to 2 unasked follow-up suggestions, and the new guarded state.
 */
function getReply(text, history = [], guarded) {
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

  return { guarded: false, reply: matchedResponse.reply, suggestions };
}

/**
 * POST /api/message
 *
 * Request body:
 * - `text` {string} - The user's message (required, non-empty, max {@link MAX_TEXT_LENGTH} chars).
 * - `history` {string[]} - Previous user messages (optional, max {@link MAX_HISTORY_ITEMS}).
 * - `guarded` {boolean} - Whether the conversation is currently guarded (optional, default `false`).
 *
 * Responds with a {@link ReplyResult} as JSON, or `400` with `{ error }` if validation fails.
 *
 * @param {import("express").Request} req - Express request.
 * @param {import("express").Response} res - Express response.
 * @returns {void}
 */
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

/**
 * Global error-handling middleware. Logs the error and returns a generic
 * JSON message so internal details aren't leaked to the client.
 *
 * @param {Error & {status?: number}} err - The error thrown by a handler or middleware.
 * @param {import("express").Request} req - Express request.
 * @param {import("express").Response} res - Express response.
 * @param {import("express").NextFunction} _next - Unused, but required for Express to treat this as an error handler.
 * @returns {void}
 */
app.use((err, req, res, _next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: "Something went wrong." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});