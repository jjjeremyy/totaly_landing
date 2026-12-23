// Escribe aquí tu nombre de usuario de Buttondown cuando tengas la cuenta.
const BUTTONDOWN_USERNAME = 'totaly';

const form = document.getElementById('newsletter-form');
const button = form.querySelector('button');
const note = document.getElementById('form-note');

if (BUTTONDOWN_USERNAME.trim()) {
  form.action = 'https://buttondown.com/api/emails/embed-subscribe/' + encodeURIComponent(BUTTONDOWN_USERNAME.trim());
  button.disabled = false;
  note.textContent = 'Podrás darte de baja desde cualquier correo.';
}
