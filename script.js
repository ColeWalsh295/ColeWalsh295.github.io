// Cole Walsh — personal site interactions

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Nav: background on scroll + scroll progress bar
const nav = document.getElementById("nav");
const progress = document.getElementById("scrollProgress");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 24);

  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? (y / docH) * 100 : 0;
  progress.style.width = pct + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu toggle
const toggle = document.getElementById("navToggle");
const links = document.querySelector(".nav__links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
});

// Close mobile menu when a link is tapped
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Reveal-on-scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // slight stagger for grouped elements
          entry.target.style.transitionDelay = Math.min(i * 60, 240) + "ms";
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
