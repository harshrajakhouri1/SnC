// Toggle mobile menu
function toggleMobileMenu() {
  const nav = document.querySelector(".nav-desktop");
  nav.classList.toggle("hidden");
}

// Animate on scroll
const elements = document.querySelectorAll(".animate-on-scroll");

function checkScroll() {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);
