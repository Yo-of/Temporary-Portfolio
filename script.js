// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Animate skill bars when scrolled into view
const bars = document.querySelectorAll(".skill-fill");
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.style.animationPlayState = "running";
    });
  },
  { threshold: 0.1 },
);
bars.forEach((b) => {
  b.style.animationPlayState = "paused";
  obs.observe(b);
});

// Nav border on scroll
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
  nav.style.borderBottomColor =
    window.scrollY > 40 ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.08)";
});
