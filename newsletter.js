// Usuario de Buttondown: comprueba que coincide con el de tu cuenta.
const BUTTONDOWN_USERNAME = 'totaly';

const form = document.getElementById('newsletter-form');
const email = document.getElementById('email');
const button = form.querySelector('button');
const note = document.getElementById('form-note');
const label = button.textContent;

function reset(message) {
  button.disabled = false;
  button.textContent = label;
  note.textContent = message;
}

if (BUTTONDOWN_USERNAME.trim()) {
  form.action = 'https://buttondown.com/api/emails/embed-subscribe/' + encodeURIComponent(BUTTONDOWN_USERNAME.trim());
  reset('');
  // La confirmación real la muestra Buttondown tras el envío.
  form.addEventListener('submit', (event) => {
    if (!navigator.onLine) {
      event.preventDefault();
      note.textContent = 'No hay conexión. Conéctate y vuelve a intentarlo.';
      return;
    }
    button.disabled = true;
    button.textContent = 'Enviando…';
  });
  email.addEventListener('invalid', () => {
    email.setAttribute('aria-invalid', 'true');
    note.textContent = 'Escribe un correo válido, por ejemplo nombre@correo.com.';
  });
  email.addEventListener('input', () => {
    email.removeAttribute('aria-invalid');
    note.textContent = '';
  });
  // Restaura el botón si se vuelve atrás desde Buttondown.
  window.addEventListener('pageshow', (event) => { if (event.persisted) reset(''); });
} else {
  note.textContent = 'El registro estará disponible próximamente.';
}