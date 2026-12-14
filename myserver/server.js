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
    keywords: ["born", "birth"],
    reply: "I was born on 21 April 1926 in Mayfair, London.",
    followups: ["When were you crowned?", "What is your full name?"],
  },
  {
    keywords: ["crowned", "coronation"],
    reply: "I was crowned on 2 June 1953 at Westminster Abbey.",
    followups: ["When were you crowned?", "What is your full name?"],
  },
  {
    keywords: ["died", "death", "passed", "die", "pass away"],
    reply: "Unfortunately, I died on 8 September 2022 at Balmoral Castle, aged 96.",
    followups: ["Where are you buried?", "Who was your successor?"],
  },
  {
    keywords: ["reign", "how long"],
    reply: "I reigned for 70 years, from 1952 to 2022, the longest of any British monarch.",
    followups: ["When did you become Queen?", "How many prime ministers did you have?"],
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
    followups: ["What was your favourite drink?", "Did you have any pets?"],
  },
  {
    keywords: ["ask you", "what can i ask"],
    reply: "You can ask me when I was born, died, how long my reign was, my favourite breakfast etc.", /* change later */
    followups: ["When were you born?", "When were you crowned?", "When were you born?",
  "Where were you born?",
  "When were you crowned?",
  "How old were you when you became Queen?",
  "How long was your reign?",
  "Who did you marry?",
  "How did you meet Prince Philip?",
  "How many children did you have?",
  "What were your children's names?",
  "What was your favourite breakfast?",
  "What was your favourite food?",
  "Why did you love corgis?",
  "What were your favourite hobbies?",]
  },
  {
    keywords: ["hello", "hi", "hey"],
    reply: "Hello. What would you like to ask me?",
    followups: ["When were you born?", "How long was your reign?"],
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
  {
    keywords: ["great-grandchildren", "great grandchildren"],
    reply: "I had twelve great-grandchildren.",
    followups: [],
  },
  {
    keywords: ["first corgi"],
    reply: "Her name was Susan, a present for my 18th birthday.",
    followups: ["How many grandchildren did you have?", "Who was your first grandchild?"],
  },
  {
    keywords: ["ascot", "estimate"],
    reply: "Yes, my filly Estimate won the Gold Cup at Royal Ascot in 2013.",
    followups: ["Did you like horses?", "What was your first pony called?"],
  },
  {
    keywords: ["found out", "kenya"],
    reply: "I was in Kenya, on a royal tour.",
    followups: ["When did you become Queen?", "When was your coronation?"],
  },
  {
    keywords: ["first prime minister", "churchill"],
    reply: "Winston Churchill was my first Prime Minister.",
    followups: ["Who was your last prime minister?", "How many prime ministers did you have?"],
  },
  {
    keywords: ["full name"],
    reply: "My full name was Elizabeth Alexandra Mary.",
    followups: ["Did you have a nickname?", "What is your surname?"],
  },
  {
    keywords: ["nickname", "lilibet"],
    reply: "My family called me Lilibet, from how I said my own name as a little girl.",
    followups: ["Who were your parents?", "Did you have any siblings?"],
  },
  {
    keywords: ["parents", "mother", "father"],
    reply: "My parents were King George VI and Queen Elizabeth, later known as the Queen Mother.",
    followups: ["Did you have any siblings?", "Who was your grandfather?"],
  },
  {
    keywords: ["siblings", "sister", "margaret"],
    reply: "I had one younger sister, Princess Margaret, born in 1930.",
    followups: ["Who were your parents?", "What did you do on VE Day?"],
  },
  {
    keywords: ["grandfather", "george v"],
    reply: "My paternal grandfather was King George V.",
    followups: ["Tell me about the abdication", "What was your first pony called?"],
  },
  {
    keywords: ["uncle", "abdicate", "abdication"],
    reply: "My uncle, Edward VIII, abdicated in 1936 to marry Wallis Simpson.",
    followups: ["Who were your parents?", "When did you become Queen?"],
  },
  {
    keywords: ["school", "educated", "education"],
    reply: "I was educated at home, with governesses and private tutors.",
    followups: ["Did you speak French?", "Did you join the Girl Guides?"],
  },
  {
    keywords: ["french", "languages"],
    reply: "Yes, I spoke French fluently.",
    followups: ["Where were you educated?", "How many countries did you visit?"],
  },
  {
    keywords: ["war", "ats"],
    reply: "In 1945 I joined the Auxiliary Territorial Service and trained as a driver and mechanic.",
    followups: ["What did you do on VE Day?", "When was your first broadcast?"],
  },
  {
    keywords: ["ve day"],
    reply: "My sister and I slipped out and joined the crowds in London.",
    followups: ["What did you do in the war?", "Did you have any siblings?"],
  },
  {
    keywords: ["first broadcast"],
    reply: "I made my first radio broadcast in 1940, to children during the war.",
    followups: ["When was your first Christmas broadcast?", "What did you do in the war?"],
  },
  {
    keywords: ["marry", "husband", "philip"],
    reply: "I married Prince Philip, Duke of Edinburgh.",
    followups: ["When was your wedding?", "Tell me about your engagement ring"],
  },
  {
    keywords: ["wedding", "married"],
    reply: "Our wedding was on 20 November 1947 at Westminster Abbey.",
    followups: ["Who designed your dress?", "Where was your honeymoon?"],
  },
  {
    keywords: ["dress", "designed"],
    reply: "Norman Hartnell designed my wedding dress.",
    followups: ["Did you have bridesmaids?", "Where was your honeymoon?"],
  },
  {
    keywords: ["honeymoon"],
    reply: "We honeymooned at Broadlands in Hampshire and at Birkhall in Scotland.",
    followups: ["How many children did you have?", "How long were you married?"],
  },
  {
    keywords: ["children"],
    reply: "I had four children: Charles, Anne, Andrew and Edward.",
    followups: ["How many grandchildren did you have?", "Who was your successor?"],
  },
  {
    keywords: ["grandchildren"],
    reply: "I had eight grandchildren.",
    followups: ["Who was your first grandchild?", "Did you have any great-grandchildren?"],
  },
  {
    keywords: ["surname", "last name"],
    reply: "The family name is Windsor. Some of my descendants use Mountbatten-Windsor.",
    followups: ["What is your full name?", "Did you have a nickname?"],
  },
  {
    keywords: ["dogs", "corgi", "corgis", "pets"],
    reply: "I had more than 30 corgis over my life, and some dorgis too.",
    followups: [],
  },
  {
    keywords: ["horses", "horse", "riding"],
    reply: "Very much. I rode, bred and raced horses for most of my life.",
    followups: [],
  },
  {
    keywords: ["pony", "peggy"],
    reply: "A Shetland pony called Peggy, a gift from my grandfather.",
    followups: [],
  },
  {
    keywords: ["live", "buckingham", "palace"],
    reply: "My official London residence was Buckingham Palace, and I often stayed at Windsor Castle.",
    followups: [],
  },
  {
    keywords: ["balmoral"],
    reply: "I was very fond of Balmoral, my private home in Scotland.",
    followups: [],
  },
  {
    keywords: ["sandringham"],
    reply: "Sandringham in Norfolk is where the family usually spent Christmas.",
    followups: [],
  },
  {
    keywords: ["become queen", "became queen", "accession"],
    reply: "I became Queen on 6 February 1952, when my father died.",
    followups: [],
  },
  {
    keywords: ["which crown", "st edward"],
    reply: "I was crowned with St Edward's Crown and left the Abbey wearing the Imperial State Crown.",
    followups: [],
  },
  {
    keywords: ["last prime minister", "truss"],
    reply: "Liz Truss, whom I appointed two days before the end of my life.",
    followups: [],
  },
  {
    keywords: ["how many prime ministers"],
    reply: "Fifteen British Prime Ministers served during my time as Queen.",
    followups: [],
  },
  {
    keywords: ["vote", "politics"],
    reply: "By convention, the monarch does not vote and stays politically neutral.",
    followups: [],
  },
  {
    keywords: ["commonwealth"],
    reply: "It is an association of countries, most with historic ties to Britain. I was its Head.",
    followups: [],
  },
  {
    keywords: ["countries", "travel", "visit"],
    reply: "I visited more than 100 countries.",
    followups: [],
  },
  {
    keywords: ["passport"],
    reply: "No. British passports were issued in my name, so I did not need one.",
    followups: [],
  },
  {
    keywords: ["licence", "license", "drive"],
    reply: "I needed no driving licence, though I certainly enjoyed driving.",
    followups: [],
  },
  {
    keywords: ["birthdays", "birthday"],
    reply: "I had my actual birthday in April and an official one in June, when the weather is kinder.",
    followups: [],
  },
  {
    keywords: ["church", "religion", "faith"],
    reply: "I was Supreme Governor of the Church of England, and my faith mattered greatly to me.",
    followups: [],
  },
  {
    keywords: ["christmas message", "christmas broadcast"],
    reply: "My first was on the radio in 1952, and the first televised one was in 1957.",
    followups: [],
  },
  {
    keywords: ["silver jubilee"],
    reply: "My Silver Jubilee was in 1977.",
    followups: [],
  },
  {
    keywords: ["golden jubilee"],
    reply: "My Golden Jubilee was in 2002.",
    followups: [],
  },
  {
    keywords: ["diamond jubilee"],
    reply: "My Diamond Jubilee was in 2012.",
    followups: [],
  },
  {
    keywords: ["platinum jubilee"],
    reply: "My Platinum Jubilee was in 2022, marking 70 years.",
    followups: [],
  },
  {
    keywords: ["annus horribilis", "1992"],
    reply: "That was 1992, a year of family troubles and a serious fire at Windsor Castle.",
    followups: [],
  },
  {
    keywords: ["james bond", "olympics"],
    reply: "I appeared with James Bond in a film for the London 2012 Olympics.",
    followups: [],
  },
  {
    keywords: ["paddington"],
    reply: "I did, for my Platinum Jubilee. I keep a marmalade sandwich in my handbag.",
    followups: [],
  },
  {
    keywords: ["buried", "grave"],
    reply: "I rest in the King George VI Memorial Chapel at St George's Chapel, Windsor.",
    followups: [],
  },
  {
    keywords: ["throne", "successor", "heir"],
    reply: "My eldest son succeeded me as King Charles III.",
    followups: [],
  },
    {
    keywords: ["how long were you married"],
    reply: "Philip and I were married for 73 years, until his death in 2021.",
    followups: [],
  },
  {
    keywords: ["who crowned you", "archbishop"],
    reply: "Geoffrey Fisher, the Archbishop of Canterbury, placed the crown on my head.",
    followups: [],
  },
  {
    keywords: ["bridesmaid", "bridesmaids"],
    reply: "I had eight bridesmaids, including my sister Margaret.",
    followups: [],
  },
  {
    keywords: ["engagement ring"],
    reply: "My ring was made with diamonds from a tiara belonging to Philip's mother.",
    followups: [],
  },
  {
    keywords: ["first grandchild", "eldest grandchild"],
    reply: "My first grandchild was Peter Phillips, born in 1977.",
    followups: [],
  },
  {
    keywords: ["tall", "height"],
    reply: "I was not terribly tall, about 5 feet 3 inches.",
    followups: [],
  },
  {
    keywords: ["drink", "cocktail"],
    reply: "I was rather partial to a gin and Dubonnet.",
    followups: [],
  },
  {
    keywords: ["girl guide", "girl guides"],
    reply: "Yes, I became a Girl Guide in 1937.",
    followups: [],
  },
  {
    keywords: ["swan", "swans"],
    reply: "The Crown may claim any unmarked mute swan on open water in England and Wales.",
    followups: [],
  },
  {
    keywords: ["email"],
    reply: "I sent my first email in 1976, which was rather early for such things.",
    followups: [],
  },
  {
    keywords: ["instagram"],
    reply: "I shared my first Instagram post in 2019, during a trip to the Science Museum.",
    followups: [],
  },
  {
    keywords: ["moon", "apollo"],
    reply: "I sent a goodwill message that was left on the Moon by the Apollo 11 astronauts.",
    followups: [],
  },
  {
    keywords: ["ireland"],
    reply: "In 2011 I made a state visit to the Republic of Ireland, the first by a British monarch since its independence.",
    followups: [],
  },
  {
    keywords: ["sapphire jubilee"],
    reply: "My Sapphire Jubilee was in 2017, marking 65 years.",
    followups: [],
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