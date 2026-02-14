const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
const PORT = 3000;


// Middleware
app.use(cors());
app.use(express.json()); // POST body okumak için

// Root route to fix 'Cannot GET /' error
app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.post("/leaderboard", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.raw365.gg/v2/affiliate-api/leaderboard?apiKey=9a0255b5-aebc-4c45-ba03-9c1f974a7680&start=2025-08-20%2000:00:00&end=2025-08-24%2023:59:59",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to fetch leaderboard", details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
