import { useEffect, useState } from "react";

import {
  createSong,
  deleteSong,
  fetchSongs,
  togglePracticed,
  type Song,
} from "./api";

export default function App() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSongs()
      .then(setSongs)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    setError(null);
    try {
      const song = await createSong(title.trim(), artist.trim());
      setSongs((prev) => [song, ...prev]);
      setTitle("");
      setArtist("");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleToggle(song: Song) {
    try {
      const updated = await togglePracticed(song.id, !song.practiced);
      setSongs((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteSong(id);
      setSongs((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const practicedCount = songs.filter((song) => song.practiced).length;

  return (
    <main className="app">
      <header className="hero">
        <h1>
          <span className="logo">♪</span> SingEasy
        </h1>
        <p>Build your practice setlist and track what you&apos;ve nailed.</p>
      </header>

      <form className="add-form" onSubmit={handleAdd}>
        <input
          aria-label="Song title"
          placeholder="Song title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <input
          aria-label="Artist"
          placeholder="Artist (optional)"
          value={artist}
          onChange={(event) => setArtist(event.target.value)}
        />
        <button type="submit">Add song</button>
      </form>

      {error && <p className="error">{error}</p>}

      <section className="stats">
        <span>{songs.length} songs</span>
        <span>{practicedCount} practiced</span>
      </section>

      {loading ? (
        <p className="muted">Loading your setlist…</p>
      ) : songs.length === 0 ? (
        <p className="muted">No songs yet — add your first one above.</p>
      ) : (
        <ul className="song-list">
          {songs.map((song) => (
            <li key={song.id} className={song.practiced ? "practiced" : ""}>
              <label className="song-main">
                <input
                  type="checkbox"
                  checked={song.practiced}
                  onChange={() => handleToggle(song)}
                />
                <span className="song-text">
                  <strong>{song.title}</strong>
                  <em>{song.artist}</em>
                </span>
              </label>
              <button
                className="delete"
                aria-label={`Delete ${song.title}`}
                onClick={() => handleDelete(song.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
