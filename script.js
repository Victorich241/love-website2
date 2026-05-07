// Typing Animation
const text = [
  "You are my favorite person ❤️",
  "Every love story is beautiful, but ours is my favorite ✨",
  "Forever starts with you 💖"
];

let count = 0;
let index = 0;
let currentText = '';
let letter = '';

(function type() {

  if (count === text.length) {
    count = 0;
  }

  currentText = text[count];
  letter = currentText.slice(0, ++index);

  document.querySelector('.typing').textContent = letter;

  if (letter.length === currentText.length) {
    count++;
    index = 0;
  }

  setTimeout(type, 100);
})();

// Floating Hearts
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = Math.random() * 5 + 5 + 's';
  heart.style.opacity = Math.random();

  document.querySelector('.hearts').appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 300);

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
  '.story-box, .photo-card, .content, .letter-box'
);

window.addEventListener('scroll', () => {

  revealElements.forEach(el => {

    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
      el.style.transition = 'all 1s ease';
    }
  });
});

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(100px)';
});
