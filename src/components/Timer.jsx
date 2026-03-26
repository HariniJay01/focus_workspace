import { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(1500);
  const [initialTime, setInitialTime] = useState(1500);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(0);
  const [name, setName] = useState("Study");
  const [message, setMessage] = useState("");

  const [history, setHistory] = useState(() => {
    return JSON.parse(localStorage.getItem("timerHistory")) || [];
  });

  useEffect(() => {
    let interval;

    if (running && seconds > 0) {
      interval = setInterval(() => setSeconds((s) => s - 1), 1000);
    }

    if (seconds === 0 && running) {
      setRunning(false);
      setCycles((c) => c + 1);

      const session = {
        name,
        duration: format(initialTime),
        completedAt: new Date().toLocaleString(),
      };

      const updated = [session, ...history];
      setHistory(updated);
      localStorage.setItem("timerHistory", JSON.stringify(updated));

      setMessage("⏰ Timer Completed!");
      setTimeout(() => setMessage(""), 3000);
    }

    return () => clearInterval(interval);
  }, [running, seconds]);

  const format = (s) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const setMinutes = (min) => {
    const sec = min * 60;
    setSeconds(sec);
    setInitialTime(sec);
  };

  return (
    <div className="card">
      <h2>⏱️ Pomodoro</h2>

      <input
        placeholder="Session Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h1>{format(seconds)}</h1>

      <input
        type="number"
        placeholder="Minutes"
        onChange={(e) => setMinutes(e.target.value)}
      />

      <p>Status: {running ? "Running" : "Paused"}</p>
      <p>Cycles Completed: {cycles}</p>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Pause</button>
      <button onClick={() => setMinutes(25)}>Reset</button>

      {message && <p className="alert">{message}</p>}

      {/* 📜 HISTORY */}
      <h3 style={{ marginTop: "15px" }}>📜 Completed Sessions</h3>

      {history.length === 0 ? (
        <p className="small">No sessions yet</p>
      ) : (
        <div className="history">
          {history.map((h, i) => (
            <div key={i} className="history-item">
              <div>
                <strong>{h.name}</strong>
                <p className="small">⏱ {h.duration}</p>
              </div>

              <div className="small">
                {h.completedAt}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Timer;