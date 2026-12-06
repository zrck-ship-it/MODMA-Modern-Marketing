const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.namedItem('name').value.trim();
  const email = form.elements.namedItem('email').value.trim();
  const message = form.elements.namedItem('message').value.trim();
  const subject = encodeURIComponent(`Nuevo contacto desde la web | ${name}`);
  const body = encodeURIComponent(`Hola MODMA,\n\nMi nombre es ${name}.\nMi correo es: ${email}.\n\n${message}\n\nEnviado desde el sitio web de MODMA.`);
  window.location.href = `mailto:modmaagmkt@gmail.com?subject=${subject}&body=${body}`;
});
