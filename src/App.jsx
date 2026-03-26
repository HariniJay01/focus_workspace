import { useState, useEffect, useRef } from "react";
import MusicPlayer from "./components/MusicPlayer";
import Timer from "./components/Timer";
import TaskManager from "./components/TaskManager";

function App() {
  const [quote, setQuote] = useState("");
  const [theme, setTheme] = useState("city");
  const [volume, setVolume] = useState(0.3);

  const audioRef = useRef(new Audio());

  useEffect(() => {
    fetchQuote();
  }, []);

  // 🎧 Handle theme sound
  useEffect(() => {
    let soundURL = "";

    if (theme === "city") {
      soundURL =
        "https://www.soundjay.com/ambient/city-ambience-1.mp3";
    } else if (theme === "rain") {
      soundURL =
        "https://www.soundjay.com/nature/sounds/rain-01.mp3";
    }

    audioRef.current.pause();
    audioRef.current = new Audio(soundURL);
    audioRef.current.loop = true;
    audioRef.current.volume = volume;
    audioRef.current.play().catch(() => {});
  }, [theme]);

  // 🔊 Volume control
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

const fetchQuote = async () => {
  try {
    const res = await fetch(
      "https://api.quotable.io/random?ts=" + Date.now()
    );
    const data = await res.json();
    setQuote(data.content || "Stay focused 🚀");
  } catch {
    setQuote("Stay focused 🚀");
  }
};
  return (
    <div className={`app ${theme}`}>
      {/* HEADER */}
      <div className="header">
        <div className="header-box">
          <h2>VibeCraft</h2>
          <p className="small">Lofi | Pomodoro | Tasks</p>
        </div>

        <div className="header-box">
          <p onClick={fetchQuote}>💡 {quote}</p>
        </div>

        <div className="header-box">
          <p>Theme</p>

          <button onClick={() => setTheme("city")}>
            🌃 Late-night City
          </button>

          <button onClick={() => setTheme("rain")}>
            🌧 Rainy Window
          </button>

          <p className="small">Ambient Volume</p>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
          />
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid">
        <MusicPlayer />
        <Timer />
        <TaskManager />
      </div>
    </div>
  );
}

export default App;