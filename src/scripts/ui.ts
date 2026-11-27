// Small UI layer: header state, catalog tabs, menu closing, call bar, active nav item. No libraries.
const root = document.documentElement;

// Header shrinks once the page is scrolled (transform-only, see Header.astro).
const onScroll = () => root.classList.toggle("is-scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Catalog tabs (WAI-ARIA tabs with arrow keys). Without JS both panels are simply listed.
const tablist = document.querySelector<HTMLElement>("[data-tabs]");
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-tab]"));
const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
function selectTab(id: string, focus = false) {
  tabs.forEach((t) => {
    const on = t.dataset.tab === id;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  panels.forEach((p) => {
    const on = p.dataset.panel === id;
    p.dataset.active = String(on);
    if (on) p.removeAttribute("inert"); else p.setAttribute("inert", "");
  });
}
if (tablist && tabs.length) {
  tablist.hidden = false;
  selectTab(tabs[0].dataset.tab!);
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t.dataset.tab!));
    t.addEventListener("keydown", (e) => {
      let n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); selectTab(tabs[n].dataset.tab!, true); }
    });
  });
  // Hero entries open the matching tab before the anchor scroll.
  document.querySelectorAll<HTMLAnchorElement>("[data-tab-link]").forEach((a) =>
    a.addEventListener("click", () => selectTab(a.dataset.tabLink!)),
  );
}

// Mobile menu (popover): close after choosing a section.
const menu = document.getElementById("menu") as (HTMLElement & { hidePopover?: () => void }) | null;
menu?.querySelectorAll("[data-close]").forEach((a) =>
  a.addEventListener("click", () => { try { menu.hidePopover?.(); } catch { /* already closed */ } }),
);

// Call bar on phones: shown once the hero has left the screen.
const hero = document.getElementById("hero");
const bar = document.querySelector<HTMLElement>("[data-callbar]");
if (hero && bar && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle("is-shown", !e.isIntersecting), { rootMargin: "0px 0px -35% 0px" }).observe(hero);
} else bar?.classList.add("is-shown");

// Active nav item follows the section in view.
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
if (links.length && "IntersectionObserver" in window) {
  const map = new Map(links.map((l) => [l.hash.slice(1), l]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.removeAttribute("aria-current"));
      map.get(e.target.id)?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_l, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}
