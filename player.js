const status = document.getElementById("status");
async function start() {
  try {
    const id = new URLSearchParams(location.search).get("id");
    const response = await fetch("games.json", {cache: "no-store"});
    if (!response.ok) throw new Error("The game list could not be loaded.");
    const games = await response.json();
    const game = games.find(g => g.id === id);
    if (!game) throw new Error("Game not found.");
    window.EJS_player = "#game";
    window.EJS_core = game.core;
    window.EJS_gameUrl = game.file;
    window.EJS_gameName = game.title;
    window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
    window.EJS_startOnLoaded = true;
    window.EJS_disableDatabases = true;
    window.EJS_ready = () => { status.hidden = true; };
    const script = document.createElement("script");
    script.src = window.EJS_pathtodata + "loader.js";
    script.onload = () => { status.hidden = true; };
    script.onerror = () => { status.textContent = "Could not load EmulatorJS. Check your internet connection, then close and reopen the game."; };
    document.body.append(script);
  } catch (error) { status.textContent = error.message; }
}
start();
