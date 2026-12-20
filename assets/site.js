// Papercan website: the feature slider, the film button and the scroll reveal.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Features: the list on the left, the chosen feature on the right. Advances by itself while on screen; pauses on hover.
  const root = document.querySelector(".slider");
  if (root) {
    const src = [...root.querySelectorAll(".stack .slide:not([data-skip])")];
    const list = root.querySelector(".flist"), title = root.querySelector(".ftitle"), media = root.querySelector(".fmedia");
    const N = src.length, MS = 6000, pad = (n) => String(n).padStart(2, "0");
    const ICONS = {"Work together":"<path d=\"M10 2.5V12.5M14.16 6.66L10 2.5L5.83 6.66\"/><path d=\"M4.16 11.66V15.83C4.16 16.27 4.34 16.69 4.65 17.01C4.96 17.32 5.39 17.5 5.83 17.5H14.16C14.60 17.5 15.03 17.32 15.34 17.01C15.65 16.69 15.83 16.27 15.83 15.83V11.66\"/>","Ask Fello":"<path d=\"M9.16 2.5L10.66 6.83L15 8.33L10.66 9.83L9.16 14.16L7.66 9.83L3.33 8.33L7.66 6.83L9.16 2.5Z\"/><path d=\"M15.41 12.08L16.08 13.91L17.91 14.58L16.08 15.25L15.41 17.08L14.75 15.25L12.91 14.58L14.75 13.91L15.41 12.08Z\"/>","Stamp it":"<path d=\"M8.3 8.3C7.3 7.4 6.9 6.5 6.9 5.4A3.1 3.1 0 0 1 10 2.5a3.1 3.1 0 0 1 3.1 2.9c0 1.1-.4 2-1.4 2.9V10.8H15c1 0 1.7.8 1.7 1.7V14H3.3v-1.5c0-.9.7-1.7 1.7-1.7H8.3V8.3Z\"/><path d=\"M3.3 16.7h13.4\"/>","Unsorted":"<path d=\"M2.5 10.83L5 4.16H15L17.5 10.83V15.83H2.5V10.83Z\"/><path d=\"M2.5 10.83H6.66L7.5 13.33H12.5L13.33 10.83H17.5\"/>","Boards inside":"<path d=\"M14.16 2.5H5.83C3.99 2.5 2.5 3.99 2.5 5.83V14.16C2.5 16.00 3.99 17.5 5.83 17.5H14.16C16.00 17.5 17.5 16.00 17.5 14.16V5.83C17.5 3.99 16.00 2.5 14.16 2.5Z\"/><path d=\"M8.33 5.83H6.66C6.20 5.83 5.83 6.20 5.83 6.66V8.33C5.83 8.79 6.20 9.16 6.66 9.16H8.33C8.79 9.16 9.16 8.79 9.16 8.33V6.66C9.16 6.20 8.79 5.83 8.33 5.83Z\"/><path d=\"M13.33 5.83H11.66C11.20 5.83 10.83 6.20 10.83 6.66V13.33C10.83 13.79 11.20 14.16 11.66 14.16H13.33C13.79 14.16 14.16 13.79 14.16 13.33V6.66C14.16 6.20 13.79 5.83 13.33 5.83Z\"/><path d=\"M8.33 10.83H6.66C6.20 10.83 5.83 11.20 5.83 11.66V13.33C5.83 13.79 6.20 14.16 6.66 14.16H8.33C8.79 14.16 9.16 13.79 9.16 13.33V11.66C9.16 11.20 8.79 10.83 8.33 10.83Z\"/>","Smart Arrange":"<path d=\"M6.66 2.5H4.16C3.24 2.5 2.5 3.24 2.5 4.16V9.16C2.5 10.08 3.24 10.83 4.16 10.83H6.66C7.58 10.83 8.33 10.08 8.33 9.16V4.16C8.33 3.24 7.58 2.5 6.66 2.5Z\"/><path d=\"M6.66 13.33H4.16C3.24 13.33 2.5 14.07 2.5 15V15.83C2.5 16.75 3.24 17.5 4.16 17.5H6.66C7.58 17.5 8.33 16.75 8.33 15.83V15C8.33 14.07 7.58 13.33 6.66 13.33Z\"/><path d=\"M15.83 2.5H13.33C12.41 2.5 11.66 3.24 11.66 4.16V5C11.66 5.92 12.41 6.66 13.33 6.66H15.83C16.75 6.66 17.5 5.92 17.5 5V4.16C17.5 3.24 16.75 2.5 15.83 2.5Z\"/><path d=\"M15.83 9.16H13.33C12.41 9.16 11.66 9.91 11.66 10.83V15.83C11.66 16.75 12.41 17.5 13.33 17.5H15.83C16.75 17.5 17.5 16.75 17.5 15.83V10.83C17.5 9.91 16.75 9.16 15.83 9.16Z\"/>"};
    const iconFor = (t) => ICONS[Object.keys(ICONS).find((k) => t.startsWith(k))] || "";
    const items = src.map((s, i) => {
      const h = s.querySelector("h3"), spans = h.querySelector("span");
      const li = document.createElement("li"), b = document.createElement("button");
      b.setAttribute("role", "tab");
      b.innerHTML = '<span class="t"><svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconFor(h.textContent.trim()) + "</svg><span></span></span><span class=\"d\"></span><div class=\"bar\"><i></i></div>";
      b.querySelector(".t span:last-child").textContent = [...h.childNodes].map((n) => n.textContent.trim()).join(" ");
      b.querySelector(".d").textContent = s.querySelector("p").textContent;
      b.addEventListener("click", () => go(i));
      li.appendChild(b); list.appendChild(li); return b;
    });
    let cur = -1, t0 = performance.now(), held = false, seen = false, heldAt = 0;
    const msOf = () => +src[cur].dataset.ms || MS;
    function go(i) {
      i = (i + N) % N;
      const s = src[i], h = s.querySelector("h3");
      title.innerHTML = h.innerHTML;
      media.replaceChildren();
      const m = s.querySelector(".img > *").cloneNode(true);
      m.removeAttribute("loading");
      media.appendChild(m);
      if (m.tagName === "VIDEO") { m.muted = true; if (!still) m.play().catch(() => {}); }
      items.forEach((b, k) => b.setAttribute("aria-selected", k === i));
      { const li = items[i].parentElement; if (li.offsetTop < list.scrollTop || li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTo({ top: li.offsetTop - 8, behavior: still ? "auto" : "smooth" }); }
      cur = i; t0 = performance.now();
    }
    root.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowUp" || e.key === "ArrowLeft") go(cur - 1); });
    for (const el of [root.querySelector(".fstage"), list]) {
      el.addEventListener("pointerenter", () => { if (!held) { held = true; heldAt = performance.now(); } });
      el.addEventListener("pointerleave", () => { if (held) { held = false; t0 += performance.now() - heldAt; } });
    }
    // the card is as tall as the list, so the picture lines up with it
    const stage = root.querySelector(".fstage"), fit = () => { stage.style.height = matchMedia("(min-width: 981px)").matches ? list.offsetHeight + "px" : ""; };
    new ResizeObserver(fit).observe(list); addEventListener("resize", fit); fit();
    go(0);
    const barOf = (k) => items[cur].querySelector(".bar i").style.setProperty("--k", Math.min(1, Math.max(0, k)).toFixed(3));
    if (!still) {
      new IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen) t0 = performance.now(); }, { threshold: 0.3 }).observe(root);
      (function tick(now) {
        const k = held || !seen ? (held ? (heldAt - t0) / msOf() : 0) : (now - t0) / msOf();
        barOf(k);
        if (seen && !held && k >= 1) go(cur + 1);
        requestAnimationFrame(tick);
      })(performance.now());
    } else barOf(1);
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
