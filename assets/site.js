// Papercan website: the feature slider, the film button and the scroll reveal.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Features: the list on the left, the chosen feature on the right. Advances by itself while on screen; pauses on hover.
  const root = document.querySelector(".slider");
  if (root) {
    const src = [...root.querySelectorAll(".stack .slide")];
    const list = root.querySelector(".flist"), title = root.querySelector(".ftitle"), media = root.querySelector(".fmedia");
    const N = src.length, MS = 6000, pad = (n) => String(n).padStart(2, "0");
    const items = src.map((s, i) => {
      const h = s.querySelector("h3"), spans = h.querySelector("span");
      const li = document.createElement("li"), b = document.createElement("button");
      b.setAttribute("role", "tab");
      b.innerHTML = '<span class="t"><em>' + pad(i + 1) + "</em><span></span></span><span class=\"d\"></span><div class=\"bar\"><i></i></div>";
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
