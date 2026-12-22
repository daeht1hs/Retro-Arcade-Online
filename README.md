[# Retro Arcade — GitHub Pages
The red-and-black library lists 25 games: 10 NES, 13 SNES, and 2 Nintendo 64. All use the supplied public Supabase URLs. ROMs are not included. All 25 front box art scans are bundled locally in the covers/ folder. See covers/SOURCES.txt for image sources.

## Publish or update
1. Extract the ZIP and open the retro-arcade folder.
2. Upload all files inside it to the root of your GitHub repository, replacing the previous copies. Keep index.html, style.css, app.js, games.json, player.html, player.js and the covers/ folder together.
3. In Settings → Pages, select Deploy from a branch, main and / (root), if not already configured.
4. Wait for Pages to publish, open your site and select Contra → Play Game.

## Local test
With Python installed, open a terminal in the extracted retro-arcade folder and run:
```
python -m http.server 8000
```
Open http://localhost:8000 in Chrome or Edge. Do not double-click index.html.

## More games
Upload a legally distributable ROM to Supabase, copy its public URL, and add an object to games.json with a unique id, title, system, core, file, cover and description. Use an encoded URL, especially for spaces and plus signs. Public buckets expose files to anyone who has their URLs; do not upload ROMs you are not authorised to distribute. No API key or database password is needed.

Playback requires the EmulatorJS CDN and browser access to the game's Supabase URL. The NES, SNES and N64 entries use the documented nes, snes and n64 core identifiers. The Nintendo 64 files use the byte-swapped .v64 format; supported browsers require WebGL for N64 emulation. Other systems may need different core IDs or BIOS files. Duck Hunt and World Class Track Meet may require special controller configuration. This is a static library, not a cloud-save or upload service.
](https://daeht1hs.github.io./Retro-Arcade-Online/)
