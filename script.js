// MENU TOGGLE
function toggleMenu() {
  document.getElementById("myTopnav").classList.toggle("responsive");
}

// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// NAVBAR SCROLL EFFECT
(function () {
  const nav = document.getElementById("myTopnav");
  window.addEventListener("scroll", () =>
    nav.classList.toggle("scrolled", window.scrollY > 50)
  );
})(); // Added () to invoke the function immediately


// LAZY SCROLL ANIMATION
const lazyItems = document.querySelectorAll(".heig");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.2 }
);

lazyItems.forEach((item) => observer.observe(item));
