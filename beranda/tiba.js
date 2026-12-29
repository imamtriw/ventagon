// Dipasang di awal <body> isi buku: cahaya dari animasi buka buku memudar di atas halaman ini.
(() => {
  try { if (!sessionStorage.getItem('vtg-tiba')) return; sessionStorage.removeItem('vtg-tiba'); } catch { return; }
  const t = document.createElement('div'); t.setAttribute('aria-hidden', 'true'); t.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:none;background:#fff'; document.body.prepend(t);
  const pudar = () => { const h = () => t.remove(), a = t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1000, delay: 120, fill: 'both', easing: 'ease-in-out' }); a.onfinish = h; setTimeout(h, 1600); };
  if (document.readyState === 'complete') pudar(); else { addEventListener('load', pudar, { once: true }); setTimeout(pudar, 6000); }
})();
