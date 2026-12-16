/* Redirect old portfolio URLs to the new website */
(() => {
  const oldHost = "jayedhasan2001-eng.github.io";
  const oldPath = "/jayedhasan.github.io/";
  const newWebsite = "https://jayedhasansourov.github.io/";

  if (
    window.location.hostname === oldHost &&
    window.location.pathname.startsWith(oldPath)
  ) {
    let page = window.location.pathname.slice(oldPath.length);

    if (page === "index.html") {
      page = "";
    }

    window.location.replace(
      newWebsite +
        page +
        window.location.search +
        window.location.hash
    );
  }
})();const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const oldPages = new Set([
  "about",
  "education",
  "experience",
  "leadership",
  "projects",
  "world-mirror",
  "marketing",
  "photography",
  "achievements",
  "resume",
  "contact",
  "princeton",
  "get",
  "sga-website",
  "press",
]);
function legacy() {
  const key = location.hash.match(/^#page\/([a-z-]+)$/);
  if (key && oldPages.has(key[1])) location.replace(key[1] + ".html");
}
legacy();
window.addEventListener("hashchange", legacy);
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.08 },
  );
  $$(".reveal").forEach((e) => io.observe(e));
}
function update() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  let active = "home";
  for (const s of $$(".homeview section"))
    if (s.getBoundingClientRect().top <= 160) active = s.id;
  $$(".navlinks a").forEach((a) => {
    const on = a.getAttribute("href") === "#" + active;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", update, { passive: true });
update();
const menu = $("#menu"),
  nav = $("#navlinks");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  $$(".more[open]").forEach((d) => (d.open = false));
}
menu.addEventListener("click", () =>
  menu.setAttribute("aria-expanded", String(nav.classList.toggle("open"))),
);
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
const dialog = $("#lightbox");
document.addEventListener("click", (e) => {
  const tile = e.target.closest("[data-gallery]");
  if (tile) {
    const im = document.createElement("img");
    im.src = tile.dataset.gallery;
    im.alt = tile.dataset.caption;
    dialog.querySelector(".image").replaceChildren(im);
    dialog.querySelector("p").textContent = tile.dataset.caption;
    dialog.showModal();
  }
  if (e.target.closest("#lightbox .close") || e.target === dialog)
    dialog.close();
  const f = e.target.closest("[data-filter]");
  if (f) {
    $$("[data-filter]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === f)),
    );
    $$("[data-category]").forEach(
      (el) =>
        (el.hidden =
          f.dataset.filter !== "All" &&
          el.dataset.category !== f.dataset.filter),
    );
  }
});
document.addEventListener("submit", async (e) => {
  const f = e.target;
  if (!f.matches(".form")) return;
  e.preventDefault();
  if (!f.reportValidity()) return;
  const status = f.querySelector(".feedback"),
    btn = f.querySelector("button[type=submit]");
  status.hidden = false;
  status.textContent = "Sending your message…";
  btn.disabled = true;
  try {
    const data = Object.fromEntries(new FormData(f));
    const r = await fetch(f.action, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });
    const result = await r.json();
    if (!r.ok || result.success !== true) throw Error("Unable to send");
    f.reset();
    status.textContent = "Thank you! Your message was accepted for delivery.";
  } catch {
    status.textContent =
      "Your message could not be sent. Please try again or contact me on LinkedIn.";
  } finally {
    btn.disabled = false;
  }
});
