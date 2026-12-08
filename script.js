const root = document.documentElement;
const topbar = document.querySelector(".topbar");
const menu = topbar.querySelector(".menu");
const theme = topbar.querySelector(".theme");

const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const setMenu = (open) => {
  topbar.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
};
menu.addEventListener("click", () => setMenu(!topbar.classList.contains("open")));
topbar.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

const labelTheme = () =>
  theme.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
theme.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  labelTheme();
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // Storage can be blocked; the choice then lasts only for this visit.
  }
});
labelTheme();

// The Email button is a normal mailto link; this makes a click copy the address instead.
document.querySelectorAll("[data-copy]").forEach((link) => {
  const label = link.querySelector("span");
  link.addEventListener("click", async (event) => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(link.dataset.copy);
      label.textContent = "Copied";
      setTimeout(() => (label.textContent = "Email"), 2000);
    } catch {
      window.location.href = link.href;
    }
  });
});
