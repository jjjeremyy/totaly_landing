const demo = document.getElementById('demo');
const add = document.getElementById('add');
const list = demo.querySelector('ul');
const initial = list.innerHTML;
const products = [['Aceite', '1 × 9,95 €', 995], ['Arroz', '2 × 1,35 €', 270], ['Queso', '1 × 4,20 €', 420]];
const BUDGET = 3000;
let cents = 1630;
let next = 0;
const money = (c) => (c / 100).toFixed(2).replace('.', ',');

function render() {
  demo.querySelector('[data-total]').textContent = money(cents);
  demo.querySelector('[data-left]').textContent =
    cents > BUDGET ? `Te pasas ${money(cents - BUDGET)} €` : `Te quedan ${money(BUDGET - cents)} €`;
  demo.querySelector('.bar i').style.setProperty('--p', Math.min(100, (cents / BUDGET) * 100) + '%');
  demo.classList.toggle('over-budget', cents > BUDGET);
  demo.classList.toggle('warn', cents >= BUDGET * 0.8 && cents <= BUDGET);
}

add.addEventListener('click', () => {
  if (next === products.length) {
    next = 0;
    cents = 1630;
    list.innerHTML = initial;
  } else {
    const [name, qty, price] = products[next++];
    list.insertAdjacentHTML('afterbegin', `<li><span>${name}<small>${qty}</small></span><b>${money(price)} €</b></li>`);
    cents += price;
  }
  add.textContent = next === products.length ? 'Reiniciar el ejemplo' : 'Añadir un producto';
  render();
});

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('seen'); observer.unobserve(e.target); }
  }));
  document.querySelectorAll('main h2').forEach((el) => { el.classList.add('reveal'); observer.observe(el); });
}