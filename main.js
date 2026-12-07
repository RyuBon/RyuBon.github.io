/* =========================================================
   EDIT THIS BLOCK — everything on the site comes from here
   Images: put files in /images and reference them like
   "images/project-one/01.jpg". The picsum.photos links are
   placeholders so the site looks complete before you add yours.
   ========================================================= */
const SITE = {
  name: "Ryu Bondoc",
  role: "Creative Technologist: Photographer & Visual Artist",
  tagline: "Quiet light, long shadows, small moments.",
  about:
    "I'm a Creative Technologist based in California, drawn to patient frames, natural light and the in-between moments most people walk past.",
  email: "jaybezryu@gmail.com",
  socials: [
    { label: "Instagram", url: "https://instagram.com/ryusuperdump" },
    { label: "GitHub", url: "https://github.com/RyuBon" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ryu-bondoc-4a97a9274/" },
  ],
  // Hero background slideshow (2–5 wide images work best)
  hero: [
    "https://picsum.photos/seed/hero-a/2000/1200",
    "https://picsum.photos/seed/hero-b/2000/1200",
    "https://picsum.photos/seed/hero-c/2000/1200",
  ],
  projects: [
    {
      title: "Hawk Hill",
      meta: "2026 — Landscape",
      caption: "A season of cold winds along the coast.",
      images: [
        "https://picsum.photos/seed/gh1/1200/1600",
        "https://picsum.photos/seed/gh2/1800/1200",
        "https://picsum.photos/seed/gh3/1200/1500",
        "https://picsum.photos/seed/gh4/1800/1200",
        "https://picsum.photos/seed/gh5/1200/1600",
      ],
    },
    {
      title: "The Ever-Bustling Solvang",
      meta: "2026 — Street",
      caption: "The Danish Capital of America, in the flesh.",
      images: [
        "https://picsum.photos/seed/cn1/1800/1200",
        "https://picsum.photos/seed/cn2/1200/1600",
        "https://picsum.photos/seed/cn3/1800/1200",
        "https://picsum.photos/seed/cn4/1200/1500",
        "https://picsum.photos/seed/cn5/1800/1200",
      ],
    },
    {
      title: "Sun, Set, Philippines",
      meta: "2026 - Street",
      caption: "Glimpse of The Sub-Urban Philippines",
      images: [
        "images/SET1/SET1_0.JPG",
        "images/SET1/SET1_1.JPG",
        "images/SET1/SET1_2.JPG",
        "images/SET1/SET1_3.JPG",
        "images/SET1/SET1_4.JPG",
        "images/SET1/SET1_5.JPG",
        "images/SET1/SET1_6.JPG",
      ],
    },
  ],
};

/* =========================================================
   Engine — no need to touch below unless you want to
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const pad = (n) => String(n).padStart(2, "0");

// Text
document.title = `${SITE.name} — Portfolio`;
$("#navName").textContent = SITE.name;
$("#heroName").textContent = SITE.name;
$("#heroRole").textContent = SITE.role;
$("#heroLine").textContent = SITE.tagline;
$("#aboutText").textContent = SITE.about;
$("#footName").textContent = SITE.name;
$("#year").textContent = new Date().getFullYear();
const mail = $("#contactMail");
mail.textContent = SITE.email;
mail.href = `mailto:${SITE.email}`;
$("#socials").innerHTML = SITE.socials
  .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`)
  .join("");

// Hero crossfade
(function hero() {
  const bg = $("#heroBg");
  const layers = SITE.hero.map((src) => {
    const d = document.createElement("div");
    d.className = "layer";
    d.style.backgroundImage = `url("${src}")`;
    bg.appendChild(d);
    return d;
  });
  let i = 0;
  const show = () => {
    layers.forEach((l, n) => {
      if (n === i) { l.classList.remove("on"); void l.offsetWidth; l.classList.add("on"); }
      else l.classList.remove("on");
    });
    i = (i + 1) % layers.length;
  };
  show();
  if (layers.length > 1) setInterval(show, 7000);
})();

// Projects + carousels
const work = $("#work");
SITE.projects.forEach((p) => {
  const el = document.createElement("article");
  el.className = "project";
  el.innerHTML = `
    <div class="project-head">
      <h2 class="project-title reveal">${p.title}</h2>
      <p class="project-meta reveal" style="--d:.15s">${p.meta || ""}</p>
    </div>
    <div class="carousel reveal">
      <div class="track" tabindex="0" aria-label="${p.title} image carousel">
        ${p.images
          .map((src, n) => `<figure class="slide"><img src="${src}" alt="${p.title} — image ${n + 1}" draggable="false"></figure>`)
          .join("")}
      </div>
      <div class="controls">
        <span class="count"></span>
        <div class="progress"><i></i></div>
        <div class="arrows">
          <button class="prev" aria-label="Previous image">←</button>
          <button class="next" aria-label="Next image">→</button>
        </div>
      </div>
      ${p.caption ? `<p class="caption">${p.caption}</p>` : ""}
    </div>`;
  work.appendChild(el);
  initCarousel(el);
});

function initCarousel(root) {
  const track = $(".track", root);
  const slides = [...track.children];
  const count = $(".count", root);
  const bar = $(".progress i", root);
  let active = 0;

  function update() {
    const pad0 = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const maxScroll = track.scrollWidth - track.clientWidth;
    let best = 0, bestDist = Infinity;
    slides.forEach((s, n) => {
      const d = Math.abs(s.offsetLeft - pad0 - track.scrollLeft);
      if (d < bestDist) { bestDist = d; best = n; }
    });
    // only treat "end of track" as the last slide when the track can truly scroll
    if (maxScroll > 8 && track.scrollLeft >= maxScroll - 4) best = slides.length - 1;
    active = best;
    slides.forEach((s, n) => s.classList.toggle("active", n === active));
    count.textContent = `${pad(active + 1)} / ${pad(slides.length)}`;
    const max = track.scrollWidth - track.clientWidth;
    bar.style.transform = `scaleX(${max > 0 ? Math.max(0.04, track.scrollLeft / max) : 1})`;
  }

  const go = (n) => {
    n = Math.max(0, Math.min(slides.length - 1, n));
    track.scrollTo({ left: slides[n].offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: "smooth" });
  };
  $(".prev", root).onclick = () => go(active - 1);
  $(".next", root).onclick = () => go(active + 1);
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  });
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  slides.forEach((s) => {
    const img = $("img", s);
    const done = () => { s.classList.add("loaded"); update(); };
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener("load", done); img.addEventListener("error", done); }
  });
  window.addEventListener("resize", update);

  // Mouse drag
  let down = false, startX = 0, startLeft = 0, moved = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = 0; startX = e.clientX; startLeft = track.scrollLeft;
    track.classList.add("dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    moved = e.clientX - startX;
    track.scrollLeft = startLeft - moved;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    track.classList.remove("dragging");
    go(active + (moved < -40 ? 1 : moved > 40 ? -1 : 0));
  });

  update();
}

// Scroll reveals (staggered)
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  if (el.closest(".hero")) el.style.setProperty("--d", `${0.3 + (i % 3) * 0.25}s`);
  io.observe(el);
});
