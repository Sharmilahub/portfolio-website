// Fade-in animation when scrolling
const fadeIns = document.querySelectorAll('.fade-in');

function checkFade() {
  fadeIns.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);
