// The website's own popup (replaces the browser's default confirm / alert box).
export function confirmDialog(message, { title = 'Please confirm', ok = 'Yes, continue', cancel = 'Cancel', danger = true } = {}) {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') return resolve(false);
    const prev = document.activeElement;
    const back = document.createElement('div');
    back.className = 'dlg-back';
    const box = document.createElement('div');
    box.className = 'dlg';
    box.setAttribute('role', 'alertdialog');
    box.setAttribute('aria-modal', 'true');
    const h = document.createElement('h3'); h.textContent = title; h.id = 'dlg-title';
    const p = document.createElement('p'); p.textContent = message;
    box.setAttribute('aria-labelledby', 'dlg-title');
    const row = document.createElement('div'); row.className = 'dlgrow';
    const done = (v) => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = oldOverflow;
      back.remove();
      if (prev && prev.focus) prev.focus();
      resolve(v);
    };
    let cancelBtn = null;
    if (cancel) {
      cancelBtn = document.createElement('button'); cancelBtn.type = 'button'; cancelBtn.className = 'dlgbtn dlgcancel'; cancelBtn.textContent = cancel;
      cancelBtn.onclick = () => done(false);
      row.appendChild(cancelBtn);
    }
    const okBtn = document.createElement('button'); okBtn.type = 'button'; okBtn.className = `dlgbtn dlgok${danger ? ' danger' : ''}`; okBtn.textContent = ok;
    okBtn.onclick = () => done(true);
    row.appendChild(okBtn);
    box.append(h, p, row);
    back.appendChild(box);
    back.addEventListener('click', (e) => { if (e.target === back) done(false); });
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); done(false); }
      if (e.key === 'Tab') { const els = [cancelBtn, okBtn].filter(Boolean); const i = els.indexOf(document.activeElement); e.preventDefault(); els[(i + (e.shiftKey ? -1 : 1) + els.length) % els.length].focus(); }
    };
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(back);
    (danger && cancelBtn ? cancelBtn : okBtn).focus();
  });
}
export const alertDialog = (message, opts = {}) => confirmDialog(message, { title: 'Notice', ok: 'OK', cancel: '', danger: false, ...opts }).then(() => undefined);
