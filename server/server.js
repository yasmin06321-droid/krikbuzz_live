const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Get all matches
app.get("/api/matches", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM matches ORDER BY created_at DESC"
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch matches" });
  }
});

// Get a particular match
app.get("/api/matches/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM matches WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Match not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch match" });
  }
});

// Get ball-by-ball updates
app.get("/api/matches/:id/balls", async (req, res) => {
  try {
    const since = Number(req.query.since || 0);

    if (!Number.isInteger(since) || since < 0) {
      return res.status(400).json({ error: "Invalid sequence number" });
    }

    const result = await pool.query(
      `SELECT * FROM balls
       WHERE match_id = $1 AND seq > $2
       ORDER BY seq ASC`,
      [req.params.id, since]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch balls" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Krikbuzz Live running on port ${PORT}`);
});
