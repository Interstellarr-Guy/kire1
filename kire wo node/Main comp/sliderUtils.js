// sliderUtils.js
// Imperative approach — exported functions that work with a container node.

export function startSlides(container, interval = 4000) {
  if (!container) {
    // return a noop cleanup if container is missing
    return () => {};
  }

  const slides = Array.from(container.querySelectorAll(".mySlides"));
  if (slides.length === 0) return () => {};

  // initialize
  slides.forEach(s => (s.style.display = "none"));
  let index = 0;
  slides[index].style.display = "block";

  const id = setInterval(() => {
    slides.forEach(s => (s.style.display = "none"));
    index = (index + 1) % slides.length;
    slides[index].style.display = "block";
  }, interval);

  // return cleanup function
  return () => {
    clearInterval(id);
    // optional: hide all slides on stop
    slides.forEach(s => (s.style.display = ""));
  };
}
