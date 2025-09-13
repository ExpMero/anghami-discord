![discord:8xp](preview.png)

# 🎶 Anghami → Discord Rich Presence  

This project integrates **Anghami** (music player) with **Discord Rich Presence**.  
It detects the currently playing track from the Anghami app window title, fetches metadata (album, artwork) from **Last.fm API**, and displays it in your Discord status in real time.  

---

## 🚀 Features
- Detects currently playing track from the **Anghami desktop app**  
- Fetches metadata (album, cover art) via **Last.fm API**  
- Updates your **Discord Rich Presence** with:  
  - Song name  
  - Artist  
  - Album  
  - Album cover  

---

## ⚙️ Requirements
- [Node.js](https://nodejs.org/) (v18+ recommended)  
- A registered **Discord Application** (for Rich Presence client ID)  
- A **Last.fm API key** ([Get one here](https://www.last.fm/api))  
- Anghami desktop app installed on **Windows** And link it with **Last.fm** via setting  

---

## 📦 Installation

1. **Clone the repository**:  
   ```bash
   git clone https://github.com/your-username/anghami-discord-rpc.git
   cd anghami-discord-rpc
   ```

2. **Install dependencies**:  
   ```bash
   npm install node-fetch discord-rpc dotenv node-window-manager
   ```

3. **Create a `.env` file** in the project root:  
   ```env
   DISCORD_CLIENT_ID=YOUR_DISCORD_APP_CLIENT_ID
   LASTFM_API_KEY=YOUR_LASTFM_API_KEY
   PATH_ANGHAMI=Anghami.exe
   ```

   - `DISCORD_CLIENT_ID`: Your Discord Application Client ID  
   - `LASTFM_API_KEY`: Your Last.fm API key  
   - `PATH_ANGHAMI`: Path (or executable name) of the Anghami app (`Anghami.exe`)  

---

## ▶️ Usage

Run the script with Node.js:
```bash
node index.js
```

- When Anghami is running and music is playing, the app will:  
  - Read the window title (e.g., `▶ Song Name - Artist`)  
  - Fetch metadata from Last.fm  
  - Update your Discord presence  

---

## 🖼 Example Output

In Discord, your status will show:  

- **Details:** `Song Name`  
- **State:** `by Artist`  
- **Large Image:** Album art  
- **Hover text:** Album title  

Console log:
```
✅ Connected to Discord RPC
🎵 Now Listening: Artist - Song Name
```

---

## ❓ Troubleshooting
- If nothing shows:  
  - Make sure Anghami is running.  
  - Check that the window title updates with the track name.  
  - Verify `.env` values are correct.  
- If album art doesn’t appear:  
  - The track might not exist on Last.fm.  
  - A fallback default image will be used.  

---

## 📌 Notes
- Only works on **Windows** (because of `node-window-manager`)  
- Discord Rich Presence only works in the **desktop client**, not in browser  
- Update interval is set to **15 seconds**  
