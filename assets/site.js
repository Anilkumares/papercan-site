// Papercan website: the feature slider, the film button and the scroll reveal.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Feature slider: one card in front, the next ones peeking behind. Arrows, dots, swipe and the keyboard move it;
  // it advances by itself every few seconds while on screen, and pauses on hover.
  const root = document.querySelector(".slider");
  if (root) {
    const slides = [...root.querySelectorAll(".slide")];
    const dotsBox = root.querySelector(".dots");
    const N = slides.length, MS = 6000, pad = (n) => String(n).padStart(2, "0");
    const dots = slides.map((s, i) => {
      s.querySelector(".n").textContent = pad(i + 1);
      s.querySelector(".step em").textContent = " / " + pad(N);
      s.setAttribute("aria-roledescription", "slide"); s.setAttribute("aria-label", `${i + 1} of ${N}`);
      const d = document.createElement("button");
      d.setAttribute("role", "tab"); d.setAttribute("aria-label", `Feature ${i + 1}`);
      d.addEventListener("click", () => go(i));
      dotsBox.appendChild(d); return d;
    });
    let cur = -1, t0 = performance.now(), held = false, seen = false, heldAt = 0;
    function go(i) {
      i = (i + N) % N;
      slides.forEach((s, k) => { s.classList.toggle("on", k === i); s.classList.toggle("out", k === cur && k !== i); s.inert = k !== i; });
      dots.forEach((d, k) => d.setAttribute("aria-selected", k === i));
      cur = i; t0 = performance.now();
      slides.forEach((s, k) => { const v = s.querySelector("video"); if (!v) return; if (k === i && !still) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); });
    }
    const msOf = () => +slides[cur].dataset.ms || MS;
    root.querySelectorAll(".arrow").forEach((b) => b.addEventListener("click", () => go(cur + +b.dataset.dir)));
    root.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); });
    let sx = null;
    root.addEventListener("pointerdown", (e) => { sx = e.clientX; });
    root.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) go(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
    const stack = root.querySelector(".stack");
    stack.addEventListener("pointerenter", () => { held = true; heldAt = performance.now(); });
    stack.addEventListener("pointerleave", () => { held = false; t0 += performance.now() - heldAt; });
    go(0);
    if (!still) {
      new IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen) t0 = performance.now(); }, { threshold: 0.3 }).observe(root);
      (function tick(now) {
        const k = held || !seen ? (held ? (heldAt - t0) / msOf() : 0) : (now - t0) / msOf();
        slides[cur].style.setProperty("--k", Math.min(1, Math.max(0, k)).toFixed(3));
        if (seen && !held && k >= 1) go(cur + 1);
        requestAnimationFrame(tick);
      })(performance.now());
    } else slides.forEach((s) => s.style.setProperty("--k", 1));
  }

  // Film: the play button starts the trailer with controls
  for (const film of document.querySelectorAll(".film")) {
    const v = film.querySelector("video");
    film.querySelector(".play").addEventListener("click", () => { document.querySelectorAll(".film video").forEach((o) => o !== v && o.pause()); v.controls = true; film.classList.add("playing"); v.play(); });
  }

  // Scroll reveal, cards in the same row a beat apart
  const items = [...document.querySelectorAll(".reveal")];
  if (still || !("IntersectionObserver" in window)) { items.forEach((c) => c.classList.add("in")); return; }
  const stagger = () => items.forEach((c, i) => { let k = 0; for (let j = i - 1; j >= 0 && items[j].parentElement === c.parentElement && items[j].offsetTop === c.offsetTop; j--) k++; c.style.setProperty("--rd", `${k * 0.09}s`); });
  stagger(); addEventListener("resize", stagger);
  const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  items.forEach((c) => io.observe(c));
})();
