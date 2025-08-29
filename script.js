// small helpers: set year and mobile nav toggle
document.getElementById('year').textContent = new Date().getFullYear();
const navToggle = document.getElementById('nav-toggle');
const nav = document.querySelector('.nav-links');
navToggle && navToggle.addEventListener('click', ()=> {
  if (!nav) return;
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});
