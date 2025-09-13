import fetch from "node-fetch";
import RPC from "discord-rpc";
import dotenv from "dotenv";
import { windowManager } from "node-window-manager";
dotenv.config();

const clientId = process.env.DISCORD_CLIENT_ID;
const API_KEY = process.env.LASTFM_API_KEY;
const PATH_ANGHAMI = process.env.PATH_ANGHAMI;

const rpc = new RPC.Client({ transport: "ipc" });
RPC.register(clientId);

let lastTrackId = null;

function getAnghamiWindow() {
    const windows = windowManager.getWindows();
  
    const anghamiWindow = windows.find(w =>
      w.path &&
      w.path.toLowerCase().includes(
        PATH_ANGHAMI.toLowerCase()
      ) &&
      w.getTitle() && w.getTitle().trim() !== "" // ✅ تأكد أن العنوان موجود
    );
  
    if (!anghamiWindow) return null;
  
    return anghamiWindow.getTitle();
  }
  

function parseTrackTitle(title) {
  title = title.replace(/^▶\s*/, "");
  const parts = title.split(" - ");
  if (parts.length >= 2) {
    return {
      trackName: parts[0].trim(),
      artist: parts[1].trim()
    };
  }
  return {
    trackName: title.trim(),
    artist: "Unknown Artist"
  };
}

async function getNowPlaying() {
    const winTitle = getAnghamiWindow();
    if (!winTitle) return null;
  
    const parsed = parseTrackTitle(winTitle);
  
    // استخدام track.getInfo بدل track.search
    const url = `https://ws.audioscrobbler.com/2.0/?method=track.getInfo&api_key=${API_KEY}&artist=${encodeURIComponent(parsed.artist)}&track=${encodeURIComponent(parsed.trackName)}&format=json`;
  
    try {
      const res = await fetch(url);
      const data = await res.json();
      const trackInfo = data.track;
  
      return {
        trackName: parsed.trackName,
        artist: parsed.artist,
        album: trackInfo?.album?.title || "Unknown Album",
        albumArt: trackInfo?.album?.image?.find(img => img.size === "extralarge")?.["#text"],
        trackUrl: `https://play.anghami.com/search/song?q=${encodeURIComponent(parsed.trackName + " " + parsed.artist)}`,
        trackId: parsed.artist + parsed.trackName
      };
    } catch (err) {
      console.error("Error fetching Last.fm:", err);
      return parsed;
    }
  }
  

async function updatePresence() {
    const track = await getNowPlaying();
    if (!track) {
      rpc.clearActivity();
      return;
    }
  
    lastTrackId = track.trackId; // نحتفظ بالقيمة لكن لا نمنع التحديث
    rpc.setActivity({

      details: track.trackName,
      state: `by ${track.artist}`,
      largeImageKey: track.albumArt || 'default',
      largeImageText: track.album,


    });
  
    console.log(`🎵 Now Listening: ${track.artist} - ${track.trackName}`);
  }
  

rpc.on("ready", () => {
  console.log("✅ Connected to Discord RPC");
  updatePresence();
  setInterval(updatePresence, 15 * 1000);
});

rpc.login({ clientId }).catch(console.error);
