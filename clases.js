/* =========================================================
   DENTRO DEL HÁBITO · Lógica de la plataforma de clases
   (Modo simple: validación en la misma página.
    Para editar videos/códigos, usa config-clases.js)
   ========================================================= */

const WA_HELP = "https://wa.me/573144671236?text=" + encodeURIComponent(
  "Hola 🙏 necesito ayuda con el código de acceso a mis clases de DENTRO DEL HÁBITO."
);

const el = (sel, ctx = document) => ctx.querySelector(sel);
const els = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

let currentVersion = null;

/* Normaliza un código: sin espacios, mayúsculas */
const norm = (s) => (s || "").replace(/\s+/g, "").toUpperCase();

/* ¿El código pertenece a esta versión? */
function codeMatchesVersion(code, version) {
  const list = (CONFIG_CLASES.codigos[version] || []).map(norm);
  return list.includes(norm(code));
}

/* Construye el embed de Vimeo o un placeholder si aún no hay ID */
function videoCard(cls) {
  const id = String(cls.vimeo || "").trim();
  const idOk = /^\d+$/.test(id);
  const hash = String(cls.hash || "").trim();
  const params = (hash ? "h=" + encodeURIComponent(hash) + "&" : "") + "title=0&byline=0&portrait=0";
  const src = `https://player.vimeo.com/video/${id}?${params}`;
  const frame = idOk
    ? `<div class="video-card__frame">
         <iframe src="${src}"
                 allow="autoplay; fullscreen; picture-in-picture" allowfullscreen
                 title="${cls.titulo}"></iframe>
       </div>`
    : `<div class="video-card__frame video-card__frame--empty">Video próximamente ·<br>estamos preparándolo para ti</div>`;
  return `
    <article class="video-card">
      ${frame}
      <div class="video-card__body">
        <span class="video-card__kicker">Clase</span>
        <h3 class="video-card__title">${cls.titulo}</h3>
        <p class="video-card__coach">${cls.coach}</p>
      </div>
    </article>`;
}

/* Muestra el estado desbloqueado con los videos de la versión */
function renderUnlocked(version) {
  const list = CONFIG_CLASES.videos[version] || [];
  el("[data-videos]").innerHTML = list.map(videoCard).join("");
  el("[data-lock]").hidden = true;
  el("[data-unlocked]").hidden = false;
}

/* Selecciona una versión (Mujer/Hombre) */
function selectVersion(version) {
  currentVersion = version;
  document.documentElement.setAttribute("data-version", version);

  els(".vopt").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.version === version)));
  els("[data-version-name]").forEach((s) => (s.textContent = version));
  const count = (CONFIG_CLASES.videos[version] || []).length;
  const cEl = el("[data-count]"); if (cEl) cEl.textContent = count;

  el("[data-prompt]").hidden = true;
  el("[data-panel]").hidden = false;

  // limpiar mensaje e input
  const msg = el("[data-msg]"); msg.textContent = ""; msg.className = "code-form__msg";
  el("[data-input]").value = "";

  // ¿ya estaba desbloqueada en este navegador?
  if (localStorage.getItem("ddh_unlock_" + version) === "1") {
    renderUnlocked(version);
  } else {
    el("[data-lock]").hidden = false;
    el("[data-unlocked]").hidden = true;
  }
}

/* Intento de desbloqueo */
function tryUnlock(e) {
  e.preventDefault();
  const code = el("[data-input]").value;
  const msg = el("[data-msg]");

  if (!norm(code)) {
    msg.textContent = "Escribe tu código de acceso.";
    msg.className = "code-form__msg is-error";
    return;
  }

  if (codeMatchesVersion(code, currentVersion)) {
    localStorage.setItem("ddh_unlock_" + currentVersion, "1");
    renderUnlocked(currentVersion);
    return;
  }

  // ¿El código es de la OTRA versión?
  const other = currentVersion === "Mujer" ? "Hombre" : "Mujer";
  if (codeMatchesVersion(code, other)) {
    msg.textContent = `Ese código es de la versión ${other}. Cámbiate a la pestaña "${other}" arriba.`;
    msg.className = "code-form__msg is-hint";
    return;
  }

  msg.textContent = "Código no válido. Revísalo o escríbenos por WhatsApp.";
  msg.className = "code-form__msg is-error";
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  els(".vopt").forEach((b) => b.addEventListener("click", () => selectVersion(b.dataset.version)));
  el("[data-form]").addEventListener("submit", tryUnlock);
  el("[data-wa-help]").href = WA_HELP;
  const y = el("#year"); if (y) y.textContent = new Date().getFullYear();
});
