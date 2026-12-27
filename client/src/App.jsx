import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Connecting...");
  const [match, setMatch] = useState(null);

  useEffect(() => {
    API.get("/health")
      .then(() => setStatus("Connected"))
      .catch(() => setStatus("Backend Offline"));

    API.get("/matches/demo")
      .then((res) => setMatch(res.data))
      .catch(() => setMatch(null));
  }, []);

  return (
    <div className="app">
      <header>
        <h1>🏏 Krikbuzz Live</h1>
        <p>Real-Time Cricket Match Centre</p>
      </header>

      <div className="status">
        Backend Status: {status}
      </div>

      <section className="scoreboard">
        <h2>Live Match</h2>

        {match ? (
          <>
            <h3>{match.team1} vs {match.team2}</h3>
            <p>{match.status}</p>
            <p>Match ID: {match.id}</p>
          </>
        ) : (
          <p>Match information unavailable.</p>
        )}
      </section>

      <section className="features">
        <div>📊 Live Scoreboard</div>
        <div>🏏 Ball-by-Ball Updates</div>
        <div>🎯 Match Predictions</div>
        <div>🏆 Leaderboard</div>
        <div>💬 Fan Chat</div>
        <div>🤖 Ask the Match</div>
      </section>

      <footer>
        <p>© 2026 Krikbuzz Live</p>
      </footer>
    </div>
  );
}

export default App;
