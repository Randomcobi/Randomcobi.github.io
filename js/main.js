// ---------- Utilidades ----------
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ytEmbed = (id, autoplay = false) =>
  `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0${autoplay ? "&autoplay=1&mute=1" : ""}"
     title="Vídeo del juego" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;

const PLAY_ICON = `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>`;
const pad = (n) => String(n).padStart(2, "0");

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Showreel ----------
document.querySelectorAll(".screen[data-youtube]").forEach((el) => {
  const id = el.dataset.youtube.trim();
  if (id) el.innerHTML = ytEmbed(id);
});

// ---------- Tarjetas ----------
const grid = document.getElementById("games-grid");

// Orden: el destacado primero. Las tarjetas que sobran tras la primera fila
// se reparten en filas de 2 anchas o de 3 normales para que no queden huecos.
const ordered = [...GAMES].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
const hasFeatured = !!ordered[0]?.featured;
const restStart = hasFeatured ? 3 : 0;
const restCount = Math.max(0, ordered.length - restStart);
const restWide = restCount % 3 !== 0 && restCount % 2 === 0;

function coverHTML(g, i) {
  if (g.clip) {
    return `<video src="${esc(g.clip)}" ${g.cover ? `poster="${esc(g.cover)}"` : ""} muted loop playsinline preload="metadata"></video>`;
  }
  if (g.cover) return `<img src="${esc(g.cover)}" alt="Captura de ${esc(g.title)}" loading="lazy" />`;
  return `<div class="cover-art"><span class="num">${pad(i + 1)}</span><span class="big">${esc(g.title)}</span></div>`;
}

grid.innerHTML = ordered
  .map((g, i) => {
    const cls = [
      "game-card",
      g.featured ? "is-featured" : "",
      i >= restStart && restWide ? "is-wide" : "",
    ].join(" ");
    return `
    <button class="${cls}" data-index="${GAMES.indexOf(g)}" style="--c:${esc(g.color)};--k:${esc(g.ink)}">
      <div class="game-cover">${coverHTML(g, i)}</div>
      <div class="game-meta">
        <div class="flex items-start justify-between gap-3 mb-1">
          <h3>${esc(g.title)}</h3>
          <span class="text-sm text-mute whitespace-nowrap pt-1">${esc(g.year)}</span>
        </div>
        <p class="text-mute text-[0.95rem] mb-4">${esc(g.tagline)}</p>
        <div class="flex items-center justify-between gap-3 flex-wrap">
          <div class="flex flex-wrap gap-1.5">
            <span class="game-tag is-color">${esc(g.engine)}</span>
            ${g.tags.map((t) => `<span class="game-tag">${esc(t)}</span>`).join("")}
          </div>
          <span class="watch">${g.youtube || g.video ? `${PLAY_ICON} Ver vídeo` : "Ver detalles →"}</span>
        </div>
      </div>
    </button>`;
  })
  .join("");

// Los clips se reproducen al pasar el ratón o al enfocar con teclado
grid.querySelectorAll(".game-card").forEach((card) => {
  const v = card.querySelector("video");
  if (!v) return;
  const play = () => v.play().catch(() => {});
  const stop = () => { v.pause(); v.currentTime = 0; };
  card.addEventListener("mouseenter", play);
  card.addEventListener("focus", play);
  card.addEventListener("mouseleave", stop);
  card.addEventListener("blur", stop);
});

// ---------- Detalle del juego ----------
const modal = document.getElementById("game-modal");
const modalContent = document.getElementById("modal-content");

function openGame(g) {
  const video = g.youtube
    ? ytEmbed(g.youtube, true)
    : g.video
      ? `<video src="${esc(g.video)}" ${g.cover ? `poster="${esc(g.cover)}"` : ""} controls autoplay playsinline preload="metadata"></video>`
    : g.clip
      ? `<video src="${esc(g.clip)}" controls autoplay muted loop playsinline></video>`
      : `<div class="screen-empty">${PLAY_ICON.replace("w-4 h-4", "w-10 h-10")}<p>Vídeo en camino</p></div>`;

  modal.style.setProperty("--c", g.color);
  modal.style.setProperty("--k", g.ink);
  modalContent.innerHTML = `
    <div class="modal-band">
      <div class="screen">${video}</div>
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 id="modal-title" class="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">${esc(g.title)}</h3>
          <p class="mt-1 text-[1.05rem] opacity-80">${esc(g.tagline)}</p>
        </div>
        ${g.itch ? `<a href="${esc(g.itch)}" target="_blank" rel="noopener" class="btn btn-play">Jugar en itch.io</a>` : ""}
      </div>
    </div>
    <div class="modal-inner">
      <dl class="facts mb-7">
        ${[["Mi rol", g.role], ["Motor", g.engine], ["Equipo", g.team], ["Año", g.year]]
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`)
          .join("")}
      </dl>
      <p class="text-lg leading-relaxed mb-7">${esc(g.description)}</p>
      <h4 class="label text-mute mb-2">Qué programé y cómo</h4>
      <ul class="highlights">
        ${g.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
      </ul>
    </div>`;
  modal.showModal();
}

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".game-card");
  if (card) openGame(GAMES[+card.dataset.index]);
});

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
// Al cerrar se vacía el contenido para cortar el vídeo
modal.addEventListener("close", () => { modalContent.innerHTML = ""; });
