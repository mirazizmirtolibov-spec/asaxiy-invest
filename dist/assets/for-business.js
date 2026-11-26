(() => {
  'use strict';
  const form = document.querySelector('#business-application');
  if (!form) return;

  const sections = [...form.querySelectorAll('fieldset')];
  const progress = [...document.querySelectorAll('.biz-application .biz-form-progress button')];
  const next = form.querySelector('.biz-next');
  const back = form.querySelector('.biz-back');
  const submit = form.querySelector('.biz-submit');
  const status = form.querySelector('.biz-form-status');
  const result = form.querySelector('.form-result');
  const phone = form.elements.phone;
  const channels = [...form.querySelectorAll('[name="sales_channels"]')];
  const titles = ['Kontakt ma’lumotlari', 'Biznes haqida', 'Sarmoya ehtiyoji'];
  const last = sections.length - 1;
  let step = 0;

  function firstInvalid(index) {
    if (index === 0) {
      const digits = phone.value.replace(/\D/g, '');
      const validPhone = digits.length === 9 || (digits.length === 12 && digits.startsWith('998'));
      phone.setCustomValidity(validPhone ? '' : 'Telefon raqamini to‘liq kiriting: +998 90 123 45 67.');
    }
    if (index === 1 && channels.length) {
      channels[0].setCustomValidity(channels.some(channel => channel.checked)
        ? '' : 'Mahsulotlaringizni qayerda sotishingizni tanlang.');
    }
    return [...sections[index].querySelectorAll('input, select, textarea')].find(input => !input.checkValidity());
  }

  function updateButtons() {
    next.disabled = step === last || Boolean(firstInvalid(step));
    submit.disabled = step !== last || sections.some((_, index) => firstInvalid(index));
    next.parentElement?.setAttribute('tabindex', next.disabled && step < last ? '0' : '-1');
  }

  function show(index, focus = false) {
    step = index;
    sections.forEach((section, i) => { section.hidden = i !== index; });
    progress.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    status.textContent = `${index + 1} / ${sections.length} · ${titles[index]}`;
    back.hidden = index === 0;
    next.hidden = index === last;
    submit.hidden = index !== last;
    updateButtons();
    if (focus) sections[index].querySelector('input, select, textarea').focus();
  }

  function advance() {
    if (step < last && !firstInvalid(step)) show(step + 1, true);
  }

  progress.forEach((button, index) => button.addEventListener('click', () => show(index, true)));
  next.addEventListener('click', advance);
  back.addEventListener('click', () => show(step - 1, true));
  form.addEventListener('input', updateButtons);
  form.addEventListener('change', updateButtons);
  form.addEventListener('calculator-application', event => {
    event.preventDefault();
    const missing = sections.map(section => [...section.querySelectorAll('input, select, textarea')].find(input => {
      if (input.name === 'sales_channels') return !channels.some(channel => channel.checked);
      return input.required && (input.type === 'checkbox' ? !input.checked : !input.value.trim());
    }));
    const invalid = missing.some(Boolean) ? missing : sections.map((_, index) => firstInvalid(index));
    const index = invalid.findIndex(Boolean);
    show(index === -1 ? last : index);
    const target = invalid[index] || submit;
    target.focus({preventScroll: true});
    target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center'});
  });
  window.addEventListener('pageshow', updateButtons);
  form.noValidate = true;

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (step < last) {
      advance();
      return;
    }
    for (let index = 0; index < sections.length; index++) {
      const invalid = firstInvalid(index);
      if (invalid) {
        show(index);
        invalid.reportValidity();
        return;
      }
    }

    const entries = new FormData(form);
    const data = Object.fromEntries(entries);
    data.sales_channels = entries.getAll('sales_channels');
    data.created = new Date().toISOString();
    result.hidden = false;
    try {
      let drafts = JSON.parse(localStorage.getItem('asaxiy-demo-business-applications') || '[]');
      if (!Array.isArray(drafts)) drafts = [];
      drafts.push(data);
      localStorage.setItem('asaxiy-demo-business-applications', JSON.stringify(drafts.slice(-20)));
      result.textContent = 'Ariza namunasi saqlandi. Demo versiyada ma’lumotlar jamoaga yuborilmaydi. Bog‘lanish uchun: +998 78 555 05 22.';
    } catch {
      result.textContent = 'Arizani saqlab bo‘lmadi. +998 78 555 05 22 raqamiga qo‘ng‘iroq qiling yoki Telegram orqali yozing.';
    }
    result.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest'});
  });
  show(0);
})();
