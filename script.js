// Sky picker: changes the colors and remembers the choice for next time.
const buttons = document.querySelectorAll('.sky-picker button');

function setSky(name) {
  document.documentElement.dataset.sky = name;
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sky === name)));
}

buttons.forEach((b) => b.addEventListener('click', () => {
  setSky(b.dataset.sky);
  try { localStorage.setItem('sky', b.dataset.sky); } catch { /* storage is blocked */ }
}));

try {
  const saved = localStorage.getItem('sky');
  if ([...buttons].some((b) => b.dataset.sky === saved)) setSky(saved);
} catch { /* storage is blocked */ }

// Stars: white ones go anywhere, colored ones stay near the edges, away from the text.
const colors = ['#fff', '#fff', '#B3A2E6', '#F29DB8', '#F5CF6B'];
document.querySelector('.stars').innerHTML = Array.from({ length: 64 }, (_, i) => {
  const white = i % 5 < 2;
  const left = white ? (i * 61.8 + 7) % 97 : (i % 2 ? 1 : 94) + (i * 7) % 3;
  const size = 9 + ((i * 7) % 5) * 4;
  return `<svg class="twinkle" viewBox="-10 -10 20 20" width="${size}" height="${size}" fill="${colors[i % 5]}"
    style="left:${left}%;top:${i * 1.5 + 1}%;animation-delay:-${(i * 1.3) % 4}s"><use href="#sparkle"/></svg>`;
}).join('');
