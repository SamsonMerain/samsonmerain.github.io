const root = document.documentElement;
const theme = document.querySelector('.theme');
const themeColor = document.querySelector('meta[name="theme-color"]');
const cat = document.querySelector('.cat');

function showTheme(isNight) {
  root.dataset.theme = isNight ? 'night' : 'day';
  theme.title = isNight ? '切换到日景' : '切换到夜景';
  theme.setAttribute('aria-label', theme.title);
  themeColor.content = isNight ? '#020d45' : '#65c9fa';
}

showTheme(root.dataset.theme === 'night');
theme.hidden = false;
theme.addEventListener('click', () => {
  showTheme(root.dataset.theme !== 'night');
  try {
    localStorage.setItem('merain-theme', root.dataset.theme);
  } catch {
    // Keep the switch usable when a browser blocks storage.
  }
});

let heartTimeout;
cat.hidden = false;
cat.addEventListener('click', () => {
  cat.classList.add('loved');
  clearTimeout(heartTimeout);
  heartTimeout = setTimeout(() => cat.classList.remove('loved'), 1100);
});
