
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn?.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

const copyBtn = document.getElementById('copyHash');
copyBtn?.addEventListener('click', async () => {
  const value = document.getElementById('hashValue')?.textContent.trim();
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    copyBtn.textContent = 'Copiado ✓';
    setTimeout(() => copyBtn.textContent = 'Copiar hash', 1600);
  } catch {
    copyBtn.textContent = 'Selecciona y copia';
  }
});

const slides = [...document.querySelectorAll('.slide')];
const dotsWrap = document.getElementById('slideDots');
let slideIndex = 0;

function renderDots(){
  if(!dotsWrap) return;
  dotsWrap.innerHTML = '';
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'dot' + (i === slideIndex ? ' active' : '');
    b.setAttribute('aria-label', `Ir a diapositiva ${i+1}`);
    b.addEventListener('click', () => { slideIndex = i; showSlide(); });
    dotsWrap.appendChild(b);
  });
}
function showSlide(){
  slides.forEach((s,i) => s.classList.toggle('active', i === slideIndex));
  renderDots();
}
document.getElementById('prevSlide')?.addEventListener('click', () => {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length; showSlide();
});
document.getElementById('nextSlide')?.addEventListener('click', () => {
  slideIndex = (slideIndex + 1) % slides.length; showSlide();
});
document.getElementById('fullDeck')?.addEventListener('click', () => {
  const deck = document.getElementById('deck');
  if (deck?.requestFullscreen) deck.requestFullscreen();
});
document.addEventListener('keydown', (e) => {
  if(e.key === 'ArrowRight'){slideIndex=(slideIndex+1)%slides.length;showSlide();}
  if(e.key === 'ArrowLeft'){slideIndex=(slideIndex-1+slides.length)%slides.length;showSlide();}
});
showSlide();
