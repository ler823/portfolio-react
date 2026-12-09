const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("open"));
});

// Close the menu after picking a link, or with Escape
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
