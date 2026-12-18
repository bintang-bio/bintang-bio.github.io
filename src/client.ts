const root = document.documentElement;
const menu = document.querySelector<HTMLButtonElement>("#menu")!;
const nav = document.querySelector("nav")!;
const english = root.lang === "en";
function setMenu(open: boolean) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? (english ? "Close" : "Tutup") : "Menu";
}
menu.onclick = () => setMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (nav.classList.contains("open") && e.target !== menu) setMenu(false);
});
const locale = document.querySelector<HTMLAnchorElement>("#locale")!;
locale.onclick = () => {
  locale.hash = location.hash;
};
document.querySelector<HTMLButtonElement>("#theme")!.onclick = () => {
  const light = root.classList.toggle("light");
  try {
    localStorage.theme = light ? "light" : "dark";
  } catch {
    /* Browsing without storage still allows switching. */
  }
  menu.focus({ preventScroll: true });
};
const ticker = document.querySelector<HTMLButtonElement>(".ticker")!;
ticker.onclick = () =>
  ticker.setAttribute(
    "aria-pressed",
    String(ticker.getAttribute("aria-pressed") !== "true"),
  );
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const boot = document.querySelector<HTMLElement>("#boot")!;
function finish(animate = false) {
  root.classList.remove("booting");
  if (!animate || reduced.matches) return;
  root.classList.add("entered");
  const chars = document.querySelectorAll("h1 i");
  chars.forEach((el, i) => {
    const letter = el.textContent;
    let count = 3 + i;
    const timer = setInterval(() => {
      if (--count <= 0 || reduced.matches) {
        el.textContent = letter;
        clearInterval(timer);
      } else el.textContent = "ABP#X@/"[Math.floor(Math.random() * 7)];
    }, 28);
  });
}
if (root.classList.contains("booting")) {
  const timer = setTimeout(() => finish(true), innerWidth < 760 ? 750 : 1150);
  boot.onclick = () => {
    clearTimeout(timer);
    finish();
  };
  document.addEventListener("keydown", (e) => {
    if (
      root.classList.contains("booting") &&
      (e.key === "Escape" || e.key === "Tab")
    )
      boot.click();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
const watch = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("seen");
        watch.unobserve(entry.target);
      }
  },
  { rootMargin: "0px 0px -12%" },
);
document
  .querySelectorAll("main section:not(.hero)")
  .forEach((s) => watch.observe(s));
const mail = document.querySelector<HTMLAnchorElement>("#contact .primary")!;
mail.onpointermove = (e) => {
  if (reduced.matches || e.pointerType !== "mouse") return;
  const rect = mail.getBoundingClientRect();
  mail.style.translate = `${(e.clientX - rect.left - rect.width / 2) * 0.06}px ${(e.clientY - rect.top - rect.height / 2) * 0.15}px`;
};
mail.onpointerleave = () => (mail.style.translate = "");
