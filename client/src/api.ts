export interface Song {
  id: string;
  title: string;
  artist: string;
  practiced: boolean;
  createdAt: string;
}

const BASE = "/api";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `Request failed with ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchSongs(): Promise<Song[]> {
  return handle<Song[]>(await fetch(`${BASE}/songs`));
}

export async function createSong(
  title: string,
  artist: string,
): Promise<Song> {
  const res = await fetch(`${BASE}/songs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, artist }),
  });
  return handle<Song>(res);
}

export async function togglePracticed(
  id: string,
  practiced: boolean,
): Promise<Song> {
  const res = await fetch(`${BASE}/songs/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ practiced }),
  });
  return handle<Song>(res);
}

export async function deleteSong(id: string): Promise<void> {
  const res = await fetch(`${BASE}/songs/${id}`, { method: "DELETE" });
  if (!res.ok) {
    throw new Error(`Failed to delete song (${res.status})`);
  }
}
