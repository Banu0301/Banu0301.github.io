const root = document.documentElement;
const btn = document.getElementById('themeBtn');
const menu = document.getElementById('menu');

function setTheme(t) {
  root.setAttribute('data-theme', t);
  try { localStorage.setItem('theme', t); } catch (e) {}
}
try { setTheme(localStorage.getItem('theme') || 'sun'); } catch (e) {}

btn.addEventListener('click', () => {
  setTheme(root.getAttribute('data-theme') === 'sun' ? 'night' : 'sun');
});
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.addEventListener('click', () => menu.classList.remove('open'));
document.getElementById('year').textContent = new Date().getFullYear();
