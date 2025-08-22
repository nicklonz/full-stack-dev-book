// Lesson 3: Modern JavaScript (ESNext) + Express
// Features used: import/export (ESM), arrow functions, template literals,
// destructuring, spread/rest, async/await, default values.

import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

// Built-in JSON body parser
app.use(express.json());

// Tiny util to simulate async work
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * GET /
 * Simple greeting using a template literal
 */
app.get("/", (req, res) => {
  res.send(`Hello World! Server running at http://localhost:${PORT}`);
});

/**
 * GET /about
 * Returns JSON; shows a clean, modern object literal
 */
app.get("/about", (req, res) => {
  res.json({
    name: "PostBoard",
    version: "1.0.0",
    description: "Example app for Lesson 3: Modern JavaScript"
  });
});

/**
 * GET /joke
 * Demonstrates async/await + a tiny artificial delay
 */
app.get("/joke", async (req, res) => {
  const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "There are only 10 types of people: those who understand binary and those who don't.",
    "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'",
    "Debugging: being the detective in a crime movie where you are also the murderer."
  ];

  await delay(500); // pretend to fetch from a slow service
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  res.send(`😂 ${randomJoke}`);
});

/**
 * GET /user
 * Demonstrates object destructuring
 */
app.get("/user", (req, res) => {
  const user = { name: "Alice", role: "Tester" };
  const { name, role } = user; // destructuring
  res.json({ message: `${name} is a ${role}` });
});

/**
 * GET /sum?a=1&b=2
 * Demonstrates query destructuring + default values + validation
 */
app.get("/sum", (req, res) => {
  const { a = "0", b = "0" } = req.query; // destructure with defaults
  const [aNum, bNum] = [Number(a), Number(b)];

  if (Number.isNaN(aNum) || Number.isNaN(bNum)) {
    return res.status(400).json({ error: "Both a and b must be numbers" });
  }

  res.json({ a: aNum, b: bNum, sum: aNum + bNum });
});

/**
 * POST /merge
 * Body: { "list": [1,2], "item": 3 } or { "list":[1], "item":[2,3] }
 * Demonstrates spread/rest and defensive merging
 */
app.post("/merge", (req, res) => {
  const { list = [], item } = req.body;
  const merged = [
    ...list,
    ...(Array.isArray(item) ? item : [item])
  ].filter((v) => v !== undefined);
  res.json({ merged });
});

/**
 * 404 handler (last middleware)
 */
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
});
