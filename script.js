const progress = document.querySelector(".scroll-progress");
const revealItems = document.querySelectorAll(".reveal");

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const width = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = `${width}%`;
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
