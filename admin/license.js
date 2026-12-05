'use strict';

const form = document.getElementById('draft');
const shop = document.getElementById('shop');
const plan = document.getElementById('plan');
const until = document.getElementById('until');
const billing = document.getElementById('billing');
const result = document.getElementById('result');
const initialMessage = result.textContent;

function syncDraft() {
  const monthly = plan.value === 'Mensal';
  billing.hidden = !monthly;
  until.disabled = !monthly;
  until.required = monthly;
  shop.setCustomValidity(shop.value && !shop.value.trim() ? 'Informe o nome da loja.' : '');
  result.textContent = initialMessage;
}

form.addEventListener('input', syncDraft);
plan.addEventListener('change', syncDraft);
form.addEventListener('submit', event => {
  event.preventDefault();
  syncDraft();
  if (!form.reportValidity()) return;
  const lines = [shop.value.trim(), 'Plano ' + plan.value.toLowerCase()];
  if (!until.disabled) lines.push('Pago até ' + until.value.split('-').reverse().join('/'));
  lines.push('', 'Simulação concluída. Nenhuma licença foi emitida.');
  result.textContent = lines.join('\n');
});
syncDraft();
document.getElementById('review').disabled = false;
