// Keep the language switch at the same reading position across the two root layouts.
// Only ephemeral navigation coordinates are stored; no form or personal data.
export const languageScrollKey = "pascal:language-scroll:v1"

export function rememberLanguageScroll(destination: string) {
  const line = Math.min(window.innerHeight * .25, 180)
  const y = window.scrollY
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(
    "main section[id], [data-language-anchor]"
  )).map(element => ({ element, rect: element.getBoundingClientRect() }))
    .filter(({rect}) => rect.height > 0 && rect.top <= line && rect.bottom > line)
    .sort((a,b) => a.rect.height-b.rect.height)
  const current = y > 20 ? candidates[0] : undefined
  const anchor = current?.element.id || current?.element.dataset.languageAnchor || null
  const fraction = current ? (line-current.rect.top)/current.rect.height : null
  const max = Math.max(0, document.documentElement.scrollHeight-window.innerHeight)
  try {
    sessionStorage.setItem(languageScrollKey, JSON.stringify({
      path: new URL(destination, window.location.origin).pathname,
      at: Date.now(), top: y <= 20, anchor, fraction, progress: max ? y/max : 0,
    }))
    document.documentElement.setAttribute("data-language-switch", "")
  } catch { /* Storage may be unavailable. The link remains usable. */ }
}

// Runs before the new document is painted. The matching entry is consumed once,
// and a short fail-safe always reveals the document if rendering is interrupted.
export const restoreLanguageScrollScript = `(() => {
  const root = document.documentElement;
  try {
    const key = ${JSON.stringify(languageScrollKey)};
    const raw = sessionStorage.getItem(key);
    if (!raw) return;
    sessionStorage.removeItem(key);
    const saved = JSON.parse(raw);
    if (saved.path !== location.pathname || Date.now()-saved.at > 20000) return;
    root.setAttribute("data-language-switch", "");
    root.setAttribute("data-language-restoring", "");
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      root.removeAttribute("data-language-restoring");
      history.scrollRestoration = previous;
    };
    const safety = setTimeout(reveal, 1200);
    const restore = () => {
      if (done) return;
      const line = Math.min(innerHeight * .25, 180);
      const max = Math.max(0, root.scrollHeight-innerHeight);
      let top = saved.top ? 0 : Math.min(1, Math.max(0, saved.progress || 0))*max;
      const element = saved.anchor && (document.getElementById(saved.anchor) ||
        Array.from(document.querySelectorAll("[data-language-anchor]")).find(e => e.dataset.languageAnchor === saved.anchor));
      if (!saved.top && element && Number.isFinite(saved.fraction)) {
        const rect = element.getBoundingClientRect();
        top = scrollY + rect.top + rect.height * saved.fraction - line;
      }
      window.scrollTo({top: Math.min(max, Math.max(0, top)), behavior:"instant"});
    };
    const ready = () => {
      restore();
      requestAnimationFrame(() => {
        restore();
        reveal();
        clearTimeout(safety);
        setTimeout(() => root.removeAttribute("data-language-switch"), 500);
      });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready, {once:true});
    else ready();
  } catch {
    root.removeAttribute("data-language-restoring");
    root.removeAttribute("data-language-switch");
  }
})();`
