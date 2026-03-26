import { useState, useEffect, useRef } from "react";

function MusicPlayer() {
  const [songs, setSongs] = useState([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef(new Audio());

  useEffect(() => {
    fetch("https://cors-anywhere.herokuapp.com/https://api.deezer.com/search?q=lofi")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.data) {
          setSongs(data.data.slice(0, 10));
        } else {
          setSongs([]);
        }
      })
      .catch(() => {
        setSongs([]);
      });
  }, []);
  const playPause = () => {
    if (!songs.length) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.src = songs[index].preview;
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  const playNew = (i) => {
    audioRef.current.pause();
    audioRef.current.src = songs[i].preview;
    audioRef.current.play();
    setIndex(i);
    setPlaying(true);
  };

  const next = () => {
    const newIndex = (index + 1) % songs.length;
    playNew(newIndex);
  };

  const prev = () => {
    const newIndex = (index - 1 + songs.length) % songs.length;
    playNew(newIndex);
  };

  const changeVolume = (e) => {
    audioRef.current.volume = e.target.value;
  };

  return (
    <div className="card">
      <h2>🎧 Music</h2>

      {songs.length === 0 ? (
        <p>⚠️ Loading songs... (first time may take few seconds)</p>
      ) : (
        <>
          <select onChange={(e) => playNew(Number(e.target.value))}>
            {songs.map((s, i) => (
              <option key={i} value={i}>
                {s.title} - {s.artist.name}
              </option>
            ))}
          </select>

          <p>
            {songs[index]?.title} - {songs[index]?.artist.name}
          </p>

          <p>{playing ? "▶️ Playing" : "⏸️ Paused"}</p>

          <div>
            <button onClick={prev}>⏮</button>
            <button onClick={playPause}>
              {playing ? "Pause" : "Play"}
            </button>
            <button onClick={next}>⏭</button>
          </div>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            onChange={changeVolume}
          />
        </>
      )}
    </div>
  );
}

export default MusicPlayer;