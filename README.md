# Retro Arcade — GitHub Pages
The red-and-black library lists 97 games: 26 NES, 28 SNES, 4 Nintendo 64, 20 Sega Mega Drive, 8 Game Boy Color, and 11 Game Boy Advance. All use the supplied public Supabase URLs. ROMs are not included. All 97 front box art scans are bundled locally in the covers/ folder. See covers/SOURCES.txt for image sources.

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

Mega Drive entries use the segaMD core and the supplied .7z URLs. The stable EmulatorJS CDN provides a 7z extractor. Actual gameplay has not been verified; if an archive fails, extract the cartridge ROM (.md, .gen, .bin, or .smd), upload it to Supabase, and update the corresponding file URL.

Yoshi’s Safari was designed for the Super Scope; it may need light-gun/pointer input configuration for play.

Game Boy Color uses the gb (Gambatte) core and Game Boy Advance uses gba (mGBA). All 19 new titles correspond to official releases. Individual ROM dumps have not been authenticated by checksum; Tetris Advance is a Japanese release.

PS1 entries were not added: the supplied cue sheets reference disc images which are not accessible in Supabase.
