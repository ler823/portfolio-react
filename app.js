const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");

function isOpen() {
  return nav.classList.contains("open");
}

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => {
  setMenu(!isOpen());
});

// Close the menu after picking a link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Escape closes the menu and returns focus to the button
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isOpen()) {
    setMenu(false);
    toggle.focus();
  }
});

// Clicking outside the menu, or tabbing out of it, closes it
document.addEventListener("click", (e) => {
  if (isOpen() && !nav.contains(e.target)) setMenu(false);
});

nav.addEventListener("focusout", (e) => {
  if (isOpen() && !nav.contains(e.relatedTarget)) setMenu(false);
});

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();

// Project video: pause/play button, and no autoplay for reduced motion
const video = document.querySelector(".project-video");
const videoToggle = document.querySelector(".video-toggle");

function updateVideoToggle() {
  videoToggle.firstChild.textContent = video.paused ? "Play" : "Pause";
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.removeAttribute("autoplay");
  video.pause();
}

video.addEventListener("play", updateVideoToggle);
video.addEventListener("pause", updateVideoToggle);
videoToggle.addEventListener("click", () => {
  if (video.paused) video.play();
  else video.pause();
});
updateVideoToggle();
videoToggle.hidden = false;
