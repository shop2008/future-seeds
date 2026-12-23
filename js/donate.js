// A local-only portfolio preview. There is no form, API call or storage.
document.addEventListener('DOMContentLoaded', () => {
  const demo = document.getElementById('donationDemo');
  if (!demo) return;

  const buttons = [...demo.querySelectorAll('[data-amount]')];
  const display = demo.querySelector('#selectedAmount');
  const result = demo.querySelector('#demoResult');
  const preview = demo.querySelector('#previewDonation');
  let amount = 20;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      amount = Number(button.dataset.amount);
      display.textContent = '$' + amount;
      buttons.forEach((option) => {
        const selected = option === button;
        option.classList.toggle('active', selected);
        option.setAttribute('aria-pressed', String(selected));
      });
      result.textContent = '';
    });
  });

  demo.querySelectorAll('input[name="donationType"]').forEach((radio) => {
    radio.addEventListener('change', () => { result.textContent = ''; });
  });

  preview.disabled = false;
  preview.addEventListener('click', () => {
    const monthly = demo.querySelector('#monthly').checked;
    result.textContent = 'Demo preview: $' + amount +
      (monthly ? ' monthly' : ' one-time') +
      '. No donation was made, and no data was sent.';
  });
});
