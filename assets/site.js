// Local controls; no tracking or network calls.
document.querySelectorAll('[data-copy-email]').forEach(button => {
  let timer;
  button.addEventListener('click', async () => {
    const status = button.closest('.contact-card').querySelector('.copy-status');
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(button.dataset.copyEmail);
      button.classList.add('is-copied');
      button.setAttribute('aria-label', 'Email address copied');
      button.title = 'Copied';
      status.textContent = 'Email address copied.';
    } catch {
      const address = button.closest('.contact-card').querySelector('.contact-email');
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Email address selected. Copy it using your keyboard.';
      button.title = 'Address selected';
    }
    timer = setTimeout(() => {
      button.classList.remove('is-copied');
      button.setAttribute('aria-label', 'Copy email address');
      button.title = 'Copy email address';
      status.textContent = '';
    }, 1800);
  });
});
const themeRadios = [...document.querySelectorAll('input[name="theme"]')];
if (themeRadios.length) {
  const apply = value => {
    if (!['system','light','dark'].includes(value)) value='system';
    if (value === 'light' || value === 'dark') document.documentElement.dataset.theme = value;
    else delete document.documentElement.dataset.theme;
    themeRadios.forEach(radio => { radio.checked = radio.value === value; });
  };
  let value = 'system';
  try { value = localStorage.getItem('eo-theme') || 'system'; } catch {}
  apply(value);
  themeRadios.forEach(radio => radio.addEventListener('change', () => {
    if (!radio.checked) return;
    apply(radio.value);
    try { localStorage.setItem('eo-theme',radio.value); } catch {}
  }));
  window.addEventListener('storage', e => { if (e.key==='eo-theme') apply(e.newValue || 'system'); });
}
