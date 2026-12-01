// Mobile menu
const btn = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
if (btn) btn.addEventListener('click', () => links.classList.toggle('open'));

// Bubbles in hero
document.querySelectorAll('.bubbles').forEach(box => {
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    const size = 6 + Math.random() * 22;
    s.style.width = s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = 8 + Math.random() * 12 + 's';
    s.style.animationDelay = -Math.random() * 18 + 's';
    box.appendChild(s);
  }
});

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Count-up stats
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count, suffix = el.dataset.suffix || '';
  const o = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; o.disconnect();
    const t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  o.observe(el);
});

// Gallery filter + lightbox
const filters = document.querySelectorAll('.filters button');
filters.forEach(b => b.addEventListener('click', () => {
  filters.forEach(x => x.classList.remove('active')); b.classList.add('active');
  const f = b.dataset.filter;
  document.querySelectorAll('.g-item').forEach(it =>
    it.classList.toggle('hide', f !== 'all' && it.dataset.cat !== f));
}));
const lb = document.querySelector('.lightbox');
if (lb) {
  const stage = lb.querySelector('.lb-stage');
  document.querySelectorAll('.g-item').forEach(it => it.addEventListener('click', () => {
    const v = it.querySelector('video'), im = it.querySelector('img');
    stage.innerHTML = v
      ? `<video src="${v.dataset.src || v.src}" controls autoplay playsinline></video>`
      : `<img src="${im.src}" alt="${im.alt}">`;
    lb.classList.add('open');
  }));
  const close = () => { lb.classList.remove('open'); stage.innerHTML = ''; };
  lb.querySelector('button').addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// WhatsApp order form
const form = document.querySelector('#orderForm');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const msg = `Hello Silver Oxy! I want to place an order.\n\n` +
    `Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nSize: ${d.get('size')}\n` +
    `Quantity: ${d.get('qty')}\nDelivery area: ${d.get('area')}` +
    (d.get('note') ? `\nNote: ${d.get('note')}` : '');
  window.open(`https://wa.me/918793990786?text=${encodeURIComponent(msg)}`, '_blank');
});

document.querySelectorAll('.year').forEach(y => y.textContent = new Date().getFullYear());
