import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import cors from "cors";
import express from "express";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, "..", "data");
const DATA_FILE = join(DATA_DIR, "songs.json");
const PORT = Number(process.env.PORT ?? 3001);

const SEED_SONGS = [
  { title: "Hallelujah", artist: "Leonard Cohen" },
  { title: "Someone Like You", artist: "Adele" },
];

function ensureStore() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!existsSync(DATA_FILE)) {
    const seeded = SEED_SONGS.map((song) => ({
      id: randomUUID(),
      title: song.title,
      artist: song.artist,
      practiced: false,
      createdAt: new Date().toISOString(),
    }));
    writeFileSync(DATA_FILE, JSON.stringify(seeded, null, 2));
  }
}

function readSongs() {
  ensureStore();
  return JSON.parse(readFileSync(DATA_FILE, "utf8"));
}

function writeSongs(songs) {
  ensureStore();
  writeFileSync(DATA_FILE, JSON.stringify(songs, null, 2));
}

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "singeasy-api" });
});

app.get("/api/songs", (_req, res) => {
  res.json(readSongs());
});

app.post("/api/songs", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  const artist = String(req.body?.artist ?? "").trim();

  if (!title) {
    return res.status(400).json({ error: "title is required" });
  }

  const songs = readSongs();
  const song = {
    id: randomUUID(),
    title,
    artist: artist || "Unknown artist",
    practiced: false,
    createdAt: new Date().toISOString(),
  };
  songs.unshift(song);
  writeSongs(songs);
  res.status(201).json(song);
});

app.patch("/api/songs/:id", (req, res) => {
  const songs = readSongs();
  const song = songs.find((item) => item.id === req.params.id);
  if (!song) {
    return res.status(404).json({ error: "song not found" });
  }
  if (typeof req.body?.practiced === "boolean") {
    song.practiced = req.body.practiced;
  }
  writeSongs(songs);
  res.json(song);
});

app.delete("/api/songs/:id", (req, res) => {
  const songs = readSongs();
  const next = songs.filter((item) => item.id !== req.params.id);
  if (next.length === songs.length) {
    return res.status(404).json({ error: "song not found" });
  }
  writeSongs(next);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`SingEasy API listening on http://localhost:${PORT}`);
});
