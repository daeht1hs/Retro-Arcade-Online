const grid = document.getElementById("gameGrid");
const search = document.getElementById("search");
const filter = document.getElementById("systemFilter");
const modal = document.getElementById("playerModal");
let games = [];

async function init() {
  try {
    const response = await fetch("games.json", {cache: "no-store"});
    if (!response.ok) throw new Error("Could not read games.json");
    games = await response.json();
    if (!Array.isArray(games)) throw new Error("games.json must contain a list");
    const preferred = ["NES", "SNES", "Nintendo 64"];
    const systems = [...new Set(games.map(g => g.system).filter(Boolean))].sort((a,b) => (preferred.indexOf(a) < 0 ? 99 : preferred.indexOf(a)) - (preferred.indexOf(b) < 0 ? 99 : preferred.indexOf(b)) || a.localeCompare(b));
    systems.forEach(system => {
      const option = document.createElement("option");
      option.value = system;
      option.textContent = system;
      filter.append(option);
    });
    render();
  } catch (error) {
    grid.innerHTML = `<div class="empty">Couldn't load games.json. Check that it exists beside index.html.</div>`;
    console.error(error);
  }
}

function render() {
  const term = search.value.trim().toLowerCase();
  const system = filter.value;
  const visible = games.filter(g =>
    (system === "all" || g.system === system) &&
    (`${g.title} ${g.system} ${g.description || ""}`).toLowerCase().includes(term)
  );
  if (!visible.length) {
    grid.innerHTML = `<div class="empty">No games match your search.</div>`;
    return;
  }
  grid.innerHTML = "";
  visible.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";
    const cover = document.createElement("div");
    cover.className = "cover";
    if (game.cover) {
      const img = document.createElement("img");
      img.src = game.cover; img.alt = `${game.title} front box art`;
      img.loading = "lazy"; img.decoding = "async";
      img.onerror = () => { img.remove(); cover.insertAdjacentHTML("afterbegin", '<div class="cover-fallback">▶</div>'); };
      cover.append(img);
    } else {
      const fallback = document.createElement("div");
      fallback.className = "cover-fallback"; fallback.textContent = "▶";
      cover.append(fallback);
    }
    const tag = document.createElement("span");
    tag.className = "system-tag"; tag.textContent = game.system || "RETRO";
    cover.append(tag);
    const info = document.createElement("div"); info.className = "card-info";
    const title = document.createElement("h3"); title.textContent = game.title || "Untitled game";
    const desc = document.createElement("p"); desc.textContent = game.description || "Ready to play.";
    const play = document.createElement("button"); play.className = "play-button"; play.textContent = "▶  PLAY GAME";
    play.addEventListener("click", () => playGame(game));
    info.append(title, desc, play); card.append(cover, info); grid.append(card);
  });
}

let lastPlayButton = null;
function playGame(game) {
  if (!game.file || !game.core || !game.id) {
    alert("This game needs an ID, file URL and EmulatorJS core in games.json.");
    return;
  }
  lastPlayButton = document.activeElement;
  document.getElementById("playingTitle").textContent = game.title;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const screen = document.getElementById("game");
  const frame = document.createElement("iframe");
  frame.title = game.title + " emulator";
  frame.src = "player.html?id=" + encodeURIComponent(game.id);
  frame.allow = "fullscreen; autoplay; gamepad";
  frame.allowFullscreen = true;
  screen.replaceChildren(frame);
  document.getElementById("closePlayer").focus();
}
function closeGame() {
  const screen = document.getElementById("game");
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  screen.replaceChildren();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastPlayButton) lastPlayButton.focus();
}
search.addEventListener("input", render);
filter.addEventListener("change", render);
document.getElementById("closePlayer").addEventListener("click", closeGame);
document.getElementById("fullscreenBtn").addEventListener("click", () => {
  const target = document.getElementById("game");
  if (document.fullscreenElement) document.exitFullscreen().catch(console.error);
  else if (target.requestFullscreen) target.requestFullscreen().catch(console.error);
});
modal.addEventListener("click", e => { if (e.target === modal) closeGame(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeGame(); });
init();
