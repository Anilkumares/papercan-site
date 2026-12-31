// Papercan website: the feature slider, the film button and the scroll reveal.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Features: the list on the left, the chosen feature on the right. Advances by itself while on screen; pauses on hover.
  const root = document.querySelector(".slider");
  if (root) {
    const all = [...root.querySelectorAll(".stack .slide:not([data-skip])")];
    const src = [...all.filter((s) => !s.hasAttribute("data-more")), ...all.filter((s) => s.hasAttribute("data-more"))];
    const FIRST = all.filter((s) => !s.hasAttribute("data-more")).length;
    let open = false;
    const list = root.querySelector(".flist"), title = root.querySelector(".ftitle"), media = root.querySelector(".fmedia");
    const N = src.length, MS = 6000, pad = (n) => String(n).padStart(2, "0");
    const ICONS = {"Work together":"<path d=\"M10 2.5V12.5M14.16 6.66L10 2.5L5.83 6.66\"/><path d=\"M4.16 11.66V15.83C4.16 16.27 4.34 16.69 4.65 17.01C4.96 17.32 5.39 17.5 5.83 17.5H14.16C14.60 17.5 15.03 17.32 15.34 17.01C15.65 16.69 15.83 16.27 15.83 15.83V11.66\"/>","Ask Fello":"<path d=\"M9.16 2.5L10.66 6.83L15 8.33L10.66 9.83L9.16 14.16L7.66 9.83L3.33 8.33L7.66 6.83L9.16 2.5Z\"/><path d=\"M15.41 12.08L16.08 13.91L17.91 14.58L16.08 15.25L15.41 17.08L14.75 15.25L12.91 14.58L14.75 13.91L15.41 12.08Z\"/>","Stamp it":"<path d=\"M8.3 8.3C7.3 7.4 6.9 6.5 6.9 5.4A3.1 3.1 0 0 1 10 2.5a3.1 3.1 0 0 1 3.1 2.9c0 1.1-.4 2-1.4 2.9V10.8H15c1 0 1.7.8 1.7 1.7V14H3.3v-1.5c0-.9.7-1.7 1.7-1.7H8.3V8.3Z\"/><path d=\"M3.3 16.7h13.4\"/>","Unsorted":"<path d=\"M2.5 10.83L5 4.16H15L17.5 10.83V15.83H2.5V10.83Z\"/><path d=\"M2.5 10.83H6.66L7.5 13.33H12.5L13.33 10.83H17.5\"/>","Boards inside":"<path d=\"M14.16 2.5H5.83C3.99 2.5 2.5 3.99 2.5 5.83V14.16C2.5 16.00 3.99 17.5 5.83 17.5H14.16C16.00 17.5 17.5 16.00 17.5 14.16V5.83C17.5 3.99 16.00 2.5 14.16 2.5Z\"/><path d=\"M8.33 5.83H6.66C6.20 5.83 5.83 6.20 5.83 6.66V8.33C5.83 8.79 6.20 9.16 6.66 9.16H8.33C8.79 9.16 9.16 8.79 9.16 8.33V6.66C9.16 6.20 8.79 5.83 8.33 5.83Z\"/><path d=\"M13.33 5.83H11.66C11.20 5.83 10.83 6.20 10.83 6.66V13.33C10.83 13.79 11.20 14.16 11.66 14.16H13.33C13.79 14.16 14.16 13.79 14.16 13.33V6.66C14.16 6.20 13.79 5.83 13.33 5.83Z\"/><path d=\"M8.33 10.83H6.66C6.20 10.83 5.83 11.20 5.83 11.66V13.33C5.83 13.79 6.20 14.16 6.66 14.16H8.33C8.79 14.16 9.16 13.79 9.16 13.33V11.66C9.16 11.20 8.79 10.83 8.33 10.83Z\"/>","Smart Arrange":"<path d=\"M6.66 2.5H4.16C3.24 2.5 2.5 3.24 2.5 4.16V9.16C2.5 10.08 3.24 10.83 4.16 10.83H6.66C7.58 10.83 8.33 10.08 8.33 9.16V4.16C8.33 3.24 7.58 2.5 6.66 2.5Z\"/><path d=\"M6.66 13.33H4.16C3.24 13.33 2.5 14.07 2.5 15V15.83C2.5 16.75 3.24 17.5 4.16 17.5H6.66C7.58 17.5 8.33 16.75 8.33 15.83V15C8.33 14.07 7.58 13.33 6.66 13.33Z\"/><path d=\"M15.83 2.5H13.33C12.41 2.5 11.66 3.24 11.66 4.16V5C11.66 5.92 12.41 6.66 13.33 6.66H15.83C16.75 6.66 17.5 5.92 17.5 5V4.16C17.5 3.24 16.75 2.5 15.83 2.5Z\"/><path d=\"M15.83 9.16H13.33C12.41 9.16 11.66 9.91 11.66 10.83V15.83C11.66 16.75 12.41 17.5 13.33 17.5H15.83C16.75 17.5 17.5 16.75 17.5 15.83V10.83C17.5 9.91 16.75 9.16 15.83 9.16Z\"/>"};
    Object.assign(ICONS, {"Shapes for":"<path d=\"M10 2.5L14 6.5L10 10.5L6 6.5L10 2.5Z\"/><path d=\"M2.5 12.5H8.33V17.5H2.5V12.5Z\"/><path d=\"M14.58 17.5C15.96 17.5 17.08 16.38 17.08 15C17.08 13.62 15.96 12.5 14.58 12.5C13.2 12.5 12.08 13.62 12.08 15C12.08 16.38 13.2 17.5 14.58 17.5Z\"/>","Every emoji":"<path d=\"M16.66 6.66C16.66 4.82 15.17 3.33 13.33 3.33C11.95 3.33 10.66 4.16 10 5.41C9.33 4.16 8.04 3.33 6.66 3.33C4.82 3.33 3.33 4.82 3.33 6.66C3.33 11.66 10 16.66 10 16.66C10 16.66 16.66 11.66 16.66 6.66Z\"/>","A new look":"<path d=\"M15.83 3.33H4.16C3.24 3.33 2.5 4.07 2.5 5V12.5C2.5 13.42 3.24 14.16 4.16 14.16H15.83C16.75 14.16 17.5 13.42 17.5 12.5V5C17.5 4.07 16.75 3.33 15.83 3.33Z\"/><path d=\"M6.66 17.5H13.33M10 14.16V17.5\"/>","Paste a link":"<path d=\"M8.33 11.66C8.64 11.98 9.01 12.23 9.42 12.40C9.82 12.57 10.26 12.66 10.70 12.66C11.15 12.66 11.58 12.57 11.99 12.40C12.40 12.23 12.77 11.98 13.08 11.66L15.58 9.16C16.21 8.53 16.56 7.68 16.56 6.79C16.56 5.90 16.21 5.04 15.58 4.41C14.95 3.78 14.09 3.43 13.20 3.43C12.31 3.43 11.46 3.78 10.83 4.41L10 5.25\"/><path d=\"M11.66 8.33C11.35 8.01 10.98 7.76 10.57 7.59C10.17 7.42 9.73 7.33 9.29 7.33C8.84 7.33 8.41 7.42 8.00 7.59C7.59 7.76 7.22 8.01 6.91 8.33L4.41 10.83C3.78 11.46 3.43 12.31 3.43 13.20C3.43 14.09 3.78 14.95 4.41 15.58C5.04 16.21 5.90 16.56 6.79 16.56C7.68 16.56 8.53 16.21 9.16 15.58L10 14.75\"/>","To-dos sit":"<path d=\"M14.16 2.5H5.83C3.99 2.5 2.5 3.99 2.5 5.83V14.16C2.5 16.00 3.99 17.5 5.83 17.5H14.16C16.00 17.5 17.5 16.00 17.5 14.16V5.83C17.5 3.99 16.00 2.5 14.16 2.5Z\"/><path d=\"M6.66 10L9.16 12.5L13.33 7.5\"/>","Find anything":"<path d=\"M9.16 15C12.38 15 15 12.38 15 9.16C15 5.94 12.38 3.33 9.16 3.33C5.94 3.33 3.33 5.94 3.33 9.16C3.33 12.38 5.94 15 9.16 15Z\"/><path d=\"M16.66 16.66L13.33 13.33\"/>","Easy on the eyes":"<path d=\"M16.66 11.66C16.32 12.76 15.71 13.75 14.87 14.54C14.04 15.33 13.01 15.89 11.90 16.17C10.78 16.45 9.61 16.43 8.51 16.12C7.40 15.82 6.39 15.23 5.58 14.41C4.76 13.60 4.17 12.59 3.87 11.48C3.56 10.38 3.54 9.21 3.82 8.09C4.10 6.98 4.66 5.95 5.45 5.12C6.24 4.28 7.23 3.67 8.33 3.33C7.22 4.43 6.60 5.93 6.60 7.5C6.60 9.06 7.22 10.56 8.33 11.66C9.43 12.77 10.93 13.39 12.5 13.39C14.06 13.39 15.56 12.77 16.66 11.66Z\"/>"});
    const iconFor = (t) => ICONS[Object.keys(ICONS).find((k) => t.startsWith(k))] || "";
    const items = src.map((s, i) => {
      const h = s.querySelector("h3"), spans = h.querySelector("span");
      const li = document.createElement("li"), b = document.createElement("button"); li.setAttribute("role", "presentation");
      b.setAttribute("role", "tab");
      b.innerHTML = '<span class="t"><svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconFor(s.dataset.icon || h.textContent.trim()) + "</svg><span></span></span><span class=\"d\"></span><div class=\"bar\"><i></i></div>";
      b.querySelector(".t span:last-child").textContent = [...h.childNodes].map((n) => n.textContent.trim()).join(" ");
      b.querySelector(".d").textContent = s.querySelector("p").textContent;
      b.addEventListener("click", () => pick(i));
      li.appendChild(b); list.appendChild(li); return b;
    });
    let cur = -1, t0 = performance.now(), held = false, seen = false, heldAt = 0;
    const msOf = () => +src[cur].dataset.ms || MS;
    // each feature has a still picture and a GIF recorded in the app. A GIF is fetched when its turn is near and always starts from its first frame
    const gifs = new Map(), light = still || navigator.connection?.saveData;
    const gif = (s) => { const u = s.querySelector(".img img")?.dataset.gif; if (!u || light) return null; if (!gifs.has(u)) gifs.set(u, fetch(u).then((r) => (r.ok ? r.blob() : Promise.reject())).catch(() => { gifs.delete(u); return null; })); return gifs.get(u); };
    // on the search pages the card stays in place while the page scrolls, and scrolling moves through the features.
    // Only where the whole card fits in the window; elsewhere it works like the landing page
    const track = root.closest(".scrolly");
    let pinned = false;
    const NAV = 72; let TOP = NAV;
    const room = () => track.offsetHeight - root.offsetHeight;
    const along = () => Math.min(0.9999, Math.max(0, (TOP - track.getBoundingClientRect().top) / room()));
    function pick(i) {
      i = (i + N) % N;
      if (!pinned) return go(i);
      scrollTo({ top: scrollY + track.getBoundingClientRect().top - TOP + (room() * (i + 0.08)) / N, behavior: still ? "auto" : "smooth" });
    }
    let shown = null;
    function play(i) {
      if (shown) { URL.revokeObjectURL(shown); shown = null; }
      gif(src[i])?.then((b) => {
        if (!b || cur !== i) return;
        const m = media.querySelector("img"), g = m.cloneNode(); shown = g.src = URL.createObjectURL(b); g.style.animation = "none";
        g.onload = () => { if (cur !== i) return; m.replaceWith(g); t0 = performance.now(); if (held) heldAt = t0; gif(src[(i + 1) % N]); };
      });
    }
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
      cur = i; t0 = performance.now(); if (seen) play(i);
    }
    root.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") pick(cur + 1); if (e.key === "ArrowUp" || e.key === "ArrowLeft") pick(cur - 1); });
    for (const el of [root.querySelector(".fstage"), list]) {
      el.addEventListener("pointerenter", () => { if (!held) { held = true; heldAt = performance.now(); } });
      el.addEventListener("pointerleave", () => { if (held) { held = false; t0 += performance.now() - heldAt; } });
    }
    // all 12 are in the list; it opens showing the first six and half of the seventh, and scrolls for the rest
    const peek = () => { if (N <= FIRST) return; const li = list.children[Math.min(FIRST, list.children.length - 1)]; if (li) list.style.maxHeight = Math.round(li.offsetTop + li.offsetHeight * 0.55) + "px"; };
    new ResizeObserver(peek).observe(list.parentElement); addEventListener("resize", peek); peek();
    go(0);
    const barOf = (k) => items[cur].querySelector(".bar i").style.setProperty("--k", Math.min(1, Math.max(0, k)).toFixed(3));
    if (track) {
      const follow = () => { if (!pinned) return; const x = along() * N, i = Math.floor(x); if (i !== cur) go(i); barOf(x - i); };
      const fit = () => {
        root.style.minHeight = "0"; track.classList.add("pin"); track.style.setProperty("--n", N);
        // the tallest the card gets: each feature's text can take a different number of lines
        const was = items.map((b) => b.getAttribute("aria-selected"));
        let h = 0;
        for (const on of items) { items.forEach((b) => b.setAttribute("aria-selected", b === on)); h = Math.max(h, root.offsetHeight); }
        items.forEach((b, k) => b.setAttribute("aria-selected", was[k]));
        pinned = innerWidth > 980 && h <= innerHeight - NAV;
        TOP = NAV + Math.max(0, Math.floor((innerHeight - NAV - h) / 2));
        track.style.setProperty("--top", TOP + "px"); track.style.setProperty("--h", h + "px"); root.style.minHeight = pinned ? h + "px" : "";
        track.classList.toggle("pin", pinned); follow();
      };
      addEventListener("scroll", follow, { passive: true }); addEventListener("resize", fit); document.fonts?.ready.then(fit); fit();
    }
    if (!still) {
      new IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen) { t0 = performance.now(); play(cur); } }, { threshold: 0.3 }).observe(root);
      (function tick(now) {
        if (pinned) { t0 = now; if (held) heldAt = now; requestAnimationFrame(tick); return; }
        const k = held || !seen ? (held ? (heldAt - t0) / msOf() : 0) : (now - t0) / msOf();
        barOf(k);
        if (seen && !held && k >= 1) go(cur + 1);
        requestAnimationFrame(tick);
      })(performance.now());
    } else barOf(1);
  }

  // The top video is large, so it's fetched only once the page itself has loaded; its poster shows until then
  const top = document.querySelector(".product video[data-src]");
  if (top) {
    const start = () => { top.src = top.dataset.src; top.play().catch(() => {}); };
    if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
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
