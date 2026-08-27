
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn?.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

const copyBtn = document.getElementById('copyHash');
copyBtn?.addEventListener('click', async () => {
  const value = document.getElementById('hashValue').textContent.trim();
  try {
    await navigator.clipboard.writeText(value);
    copyBtn.textContent = 'Copiado ✓';
    setTimeout(() => copyBtn.textContent = 'Copiar hash', 1800);
  } catch {
    copyBtn.textContent = 'Selecciona y copia';
  }
});
