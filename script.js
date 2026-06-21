/* ============================================================
   MARMITEX DO GORDÃO — SCRIPT
   ============================================================ */

// ---- PRODUCTS ----
const PRODUCTS = [
  {
    id: 1,
    name: 'Marmita Pequena',
    short: 'Marmita P',
    emoji: '🍱',
    price: 18.00,
    cat: 'marmita',
    desc: 'Arroz, feijão, 1 proteína e 1 acompanhamento. Ideal pra apetites moderados.',
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=480&h=220&fit=crop&auto=format&q=82',
    ingredients: {
      'Base': ['Arroz', 'Feijão'],
      'Proteína': ['Frango Grelhado'],
      'Acompanhamento': ['Salada']
    }
  },
  {
    id: 2,
    name: 'Marmita Média',
    short: 'Marmita M',
    emoji: '🍱',
    price: 22.00,
    cat: 'marmita',
    desc: 'Arroz, feijão, 1 proteína e 2 acompanhamentos. Nosso clássico mais pedido!',
    badge: 'Mais pedido',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=480&h=220&fit=crop&auto=format&q=82',
    ingredients: {
      'Base': ['Arroz', 'Feijão'],
      'Proteína': ['Frango Grelhado'],
      'Acompanhamentos': ['Macarrão', 'Salada']
    }
  },
  {
    id: 3,
    name: 'Marmita Grande',
    short: 'Marmita G',
    emoji: '🍱',
    price: 28.00,
    cat: 'marmita',
    desc: 'Arroz, feijão, 2 proteínas e 3 acompanhamentos. Pra quem tem fome de verdade!',
    badge: null,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=480&h=220&fit=crop&auto=format&q=82',
    ingredients: {
      'Base': ['Arroz', 'Feijão'],
      'Proteínas': ['Frango Grelhado', 'Linguiça'],
      'Acompanhamentos': ['Macarrão', 'Legumes Refogados', 'Farofa']
    }
  },
  {
    id: 4,
    name: 'Marmita Família',
    short: 'Marmita GG',
    emoji: '🍛',
    price: 35.00,
    cat: 'marmita',
    desc: 'Arroz, feijão, 2 proteínas e 4 acompanhamentos. Serve 2 a 3 pessoas!',
    badge: 'Família',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=480&h=220&fit=crop&auto=format&q=82',
    ingredients: {
      'Base': ['Arroz', 'Feijão'],
      'Proteínas': ['Frango Grelhado', 'Bife'],
      'Acompanhamentos': ['Macarrão', 'Salada', 'Legumes Refogados', 'Farofa']
    }
  },
  {
    id: 5,
    name: 'Marmita Fit',
    short: 'Fit',
    emoji: '🥗',
    price: 24.00,
    cat: 'fit',
    desc: 'Arroz integral, feijão, frango grelhado e legumes no vapor. Saudável e gostosa!',
    badge: 'Fit',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=480&h=220&fit=crop&auto=format&q=82',
    ingredients: {
      'Base': ['Arroz Integral', 'Feijão'],
      'Proteína': ['Frango Grelhado'],
      'Acompanhamentos': ['Legumes no Vapor', 'Salada Verde']
    }
  },
  {
    id: 6,
    name: 'Prato Executivo',
    short: 'Executivo',
    emoji: '🍽️',
    price: 30.00,
    cat: 'especial',
    desc: 'Arroz, feijão, proteína, acompanhamentos, sobremesa e suco. Almoço completo!',
    badge: 'Especial',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=480&h=220&fit=crop&auto=format&q=82',
    ingredients: {
      'Base': ['Arroz', 'Feijão'],
      'Proteína': ['Bife Grelhado'],
      'Acompanhamentos': ['Macarrão', 'Vinagrete', 'Ovo Frito'],
      'Extras': ['Sobremesa', 'Suco Natural']
    }
  }
];

// ---- STATE ----
let cart = JSON.parse(localStorage.getItem('gordao-cart') || '[]');
let activeProduct = null;
let removedIngs = [];
let qty = 1;
let _scrollLockY = 0;

// ---- SCROLL LOCK (iOS Safari) ----
function lockScroll() {
  _scrollLockY = window.scrollY;
  document.body.style.overflow  = 'hidden';
  document.body.style.position  = 'fixed';
  document.body.style.top       = `-${_scrollLockY}px`;
  document.body.style.width     = '100%';
}
function unlockScroll() {
  document.body.style.overflow  = '';
  document.body.style.position  = '';
  document.body.style.top       = '';
  document.body.style.width     = '';
  window.scrollTo(0, _scrollLockY);
}

// ---- DOM ----
const $ = id => document.getElementById(id);
const cartBtn     = $('cartBtn');
const cartSidebar = $('cartSidebar');
const cartOverlay = $('cartOverlay');
const cartClose   = $('cartClose');
const cartItems   = $('cartItems');
const cartEmpty   = $('cartEmpty');
const cartFooter  = $('cartFooter');
const cartCount   = $('cartCount');
const cartTotalEl = $('cartTotal');
const checkoutBtn = $('checkoutBtn');
const shopNowBtn  = $('shopNowBtn');
const modal       = $('modal');
const modalOver   = $('modalOverlay');
const modalClose  = $('modalClose');
const modalBody   = $('modalBody');
const modalTitle  = $('modalTitle');
const modalPrice  = $('modalPrice');
const qtyMinus    = $('qtyMinus');
const qtyPlus     = $('qtyPlus');
const qtyValue    = $('qtyValue');
const addBtn      = $('addToCartBtn');
const menuGrid    = $('menuGrid');
const toastEl     = $('toast');
const statusBadge = $('statusBadge');
const statusText  = $('statusText');
const header      = $('header');
const nav         = $('nav');
const menuToggle  = $('menuToggle');
const progressBar = $('scrollProgress');

// ---- RENDER MENU ----
function renderMenu(filter) {
  menuGrid.innerHTML = '';
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);

  list.forEach((p, i) => {
    const tags = Object.values(p.ingredients).flat();
    const card = document.createElement('article');
    card.className = 'menu-card tilt-card reveal';
    card.dataset.cat = p.cat;
    card.style.transitionDelay = `${i * 70}ms`;

    card.innerHTML = `
      <div class="menu-card__img" id="img-wrap-${p.id}">
        <div class="menu-card__emoji-fb">${p.emoji}</div>
        <img
          src="${p.image}"
          alt="Foto de ${p.name}"
          loading="lazy"
          data-id="${p.id}"
          decoding="async"
        >
        ${p.badge ? `<span class="menu-card__badge-tag">${p.badge}</span>` : ''}
      </div>
      <div class="menu-card__body">
        <h3 class="menu-card__name">${p.name}</h3>
        <p class="menu-card__desc">${p.desc}</p>
        <div class="menu-card__tags">
          ${tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="menu-card__footer">
          <div class="menu-card__price"><sup>R$</sup>${p.price.toFixed(2).replace('.', ',')}</div>
          <div class="menu-card__actions">
            <button class="btn-customize" data-id="${p.id}">
              <i class="fa-solid fa-sliders"></i> Personalizar
            </button>
            <button class="btn-add-card" data-id="${p.id}">
              <i class="fa-solid fa-plus"></i> Adicionar
            </button>
          </div>
        </div>
      </div>`;

    menuGrid.appendChild(card);
    requestAnimationFrame(() => requestAnimationFrame(() => observer.observe(card)));
  });

  // Image load handlers
  menuGrid.querySelectorAll('img[data-id]').forEach(img => {
    const wrap = $(`img-wrap-${img.dataset.id}`);
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('loaded');
      wrap.classList.add('img-loaded');
    } else {
      img.addEventListener('load', () => {
        img.classList.add('loaded');
        wrap.classList.add('img-loaded');
      });
      img.addEventListener('error', () => {
        img.style.display = 'none';
        wrap.classList.add('img-loaded');
      });
    }
  });

  // Card buttons
  menuGrid.querySelectorAll('.btn-customize').forEach(btn =>
    btn.addEventListener('click', () => openModal(+btn.dataset.id)));
  menuGrid.querySelectorAll('.btn-add-card').forEach(btn =>
    btn.addEventListener('click', e => {
      const p = PRODUCTS.find(x => x.id === +btn.dataset.id);
      addToCart(p, [], 1);
      ripple(e, btn);
    }));

  // 3D tilt (desktop only)
  if (window.matchMedia('(hover: hover)').matches) {
    menuGrid.querySelectorAll('.tilt-card').forEach(attachTilt);
  }
}

// ---- 3D TILT ----
function attachTilt(card) {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    card.style.transition = 'transform .1s ease';
    card.style.boxShadow  = `${-x * 10}px ${y * 10}px 30px rgba(0,0,0,.18)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.boxShadow  = '';
    card.style.transition = 'transform .45s ease, box-shadow .45s ease';
  });
}

// ---- RIPPLE ----
function ripple(e, el) {
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 1.8;
  const dot  = document.createElement('span');
  dot.className = 'ripple';
  dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size/2}px;top:${e.clientY - r.top - size/2}px`;
  el.appendChild(dot);
  dot.addEventListener('animationend', () => dot.remove());
}

// Add ripple to all btn on click
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (btn) ripple(e, btn);
});

// ---- FILTER ----
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.filter);
  });
});

// ---- CART ----
function saveCart() { localStorage.setItem('gordao-cart', JSON.stringify(cart)); }

function addToCart(product, removed, amount) {
  cart.push({ uid: Date.now(), id: product.id, name: product.name, emoji: product.emoji, image: product.image, price: product.price, qty: amount, removed });
  saveCart();
  updateCartBadge();
  renderCartItems();
  showToast(`${product.emoji} ${product.short} adicionada!`);
  cartCount.classList.add('bump');
  setTimeout(() => cartCount.classList.remove('bump'), 300);
}

function removeItem(uid) {
  cart = cart.filter(i => i.uid !== uid);
  saveCart(); updateCartBadge(); renderCartItems();
}

function changeQty(uid, delta) {
  const item = cart.find(i => i.uid === uid);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeItem(uid); return; }
  saveCart(); updateCartBadge(); renderCartItems();
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = total;
  const price = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartTotalEl.textContent = `R$ ${price.toFixed(2).replace('.', ',')}`;
}

function renderCartItems() {
  Array.from(cartItems.children).forEach(c => { if (c.id !== 'cartEmpty') c.remove(); });
  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.hidden = true;
    return;
  }
  cartEmpty.style.display = 'none';
  cartFooter.hidden = false;

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    const iconInner = item.image
      ? `<img src="${item.image}" alt="${item.name}" class="cart-item__img">`
      : `<span>${item.emoji}</span>`;
    el.innerHTML = `
      <div class="cart-item__icon">${iconInner}</div>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        ${item.removed.length ? `<div class="cart-item__removed"><i class="fa-solid fa-ban"></i> Sem: ${item.removed.join(', ')}</div>` : ''}
        <div class="cart-item__row">
          <div class="cart-item__qty">
            <button onclick="changeQty(${item.uid},-1)" aria-label="Diminuir">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.uid},+1)" aria-label="Aumentar">+</button>
          </div>
          <span class="cart-item__price">R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</span>
          <button class="cart-item__del" onclick="removeItem(${item.uid})" aria-label="Remover">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>`;
    cartItems.appendChild(el);
    if (item.image) {
      const img = el.querySelector('.cart-item__img');
      if (img) img.addEventListener('error', () => {
        const span = document.createElement('span');
        span.textContent = item.emoji;
        img.replaceWith(span);
      });
    }
  });
}

// ---- MODAL ----
function openModal(productId) {
  activeProduct = PRODUCTS.find(p => p.id === productId);
  if (!activeProduct) return;
  removedIngs = [];
  qty = 1;
  qtyValue.textContent = '1';
  modalTitle.textContent = `Personalizar: ${activeProduct.name}`;
  updateModalPrice();

  const icons = { 'Base': 'fa-seedling', 'Proteína': 'fa-drumstick-bite', 'Proteínas': 'fa-drumstick-bite', 'Acompanhamento': 'fa-leaf', 'Acompanhamentos': 'fa-leaf', 'Extras': 'fa-star' };

  let html = `
    <div class="modal__product">
      <div class="modal__product-emoji">${activeProduct.emoji}</div>
      <div>
        <h3>${activeProduct.name}</h3>
        <p>${activeProduct.desc}</p>
      </div>
    </div>`;

  for (const [section, ings] of Object.entries(activeProduct.ingredients)) {
    html += `<div class="modal__section">
      <div class="modal__section-title">
        <i class="fa-solid ${icons[section] || 'fa-circle-dot'}"></i> ${section}
      </div>
      ${ings.map(ing => `
        <div class="ing-toggle" data-ing="${ing}" role="checkbox" aria-checked="true" tabindex="0">
          <div class="ing-label">
            <div class="ing-check"><i class="fa-solid fa-check"></i></div>
            ${ing}
          </div>
          <span class="ing-hint">toque para remover</span>
        </div>`).join('')}
    </div>`;
  }

  html += `<p style="font-size:.76rem;color:var(--txt3);text-align:center;margin-top:.5rem">
    Clique em um ingrediente para removê-lo. Clique novamente para incluir de volta.</p>`;

  modalBody.innerHTML = html;

  modalBody.querySelectorAll('.ing-toggle').forEach(el => {
    const toggle = () => {
      const ing = el.dataset.ing;
      const icon = el.querySelector('.ing-check i');
      if (removedIngs.includes(ing)) {
        removedIngs = removedIngs.filter(x => x !== ing);
        el.classList.remove('off');
        el.setAttribute('aria-checked', 'true');
        icon.className = 'fa-solid fa-check';
        el.querySelector('.ing-hint').textContent = 'toque para remover';
      } else {
        removedIngs.push(ing);
        el.classList.add('off');
        el.setAttribute('aria-checked', 'false');
        icon.className = 'fa-solid fa-xmark';
        el.querySelector('.ing-hint').textContent = 'removido';
      }
    };
    el.addEventListener('click', toggle);
    el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
  });

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  modalOver.classList.add('open');
  lockScroll();
  modalClose.focus();
}

function updateModalPrice() {
  if (!activeProduct) return;
  modalPrice.textContent = `R$ ${(activeProduct.price * qty).toFixed(2).replace('.', ',')}`;
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalOver.classList.remove('open');
  unlockScroll();
}

// ---- CART SIDEBAR ----
function openCart() {
  cartSidebar.classList.add('open');
  cartSidebar.setAttribute('aria-hidden', 'false');
  cartOverlay.classList.add('open');
  lockScroll();
  renderCartItems();
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartSidebar.setAttribute('aria-hidden', 'true');
  cartOverlay.classList.remove('open');
  unlockScroll();
}

// ---- CHECKOUT ----
function buildMessage() {
  const obs = $('cartObs').value.trim();
  let msg = '🍱 *Pedido — Marmitex do Gordão*\n\n';
  cart.forEach((item, i) => {
    msg += `*${i + 1}. ${item.name}* (x${item.qty})\n`;
    if (item.removed.length) msg += `   ❌ Sem: ${item.removed.join(', ')}\n`;
    msg += `   💰 R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}\n\n`;
  });
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  msg += `*Total: R$ ${total.toFixed(2).replace('.', ',')}*\n`;
  if (obs) msg += `\n📍 *Entrega / Observação:*\n${obs}`;
  return encodeURIComponent(msg);
}

// ---- STATUS ----
function updateStatus() {
  const now  = new Date();
  const day  = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = day >= 1 && day <= 6 && mins >= 660 && mins < 900;
  statusBadge.className = 'status-badge ' + (open ? 'open' : 'closed');
  statusText.textContent = open ? 'Aberto agora'
    : day === 0 ? 'Abre amanhã 11h'
    : mins < 660 ? 'Abre às 11h'
    : day < 6   ? 'Abre amanhã 11h'
    :              'Abre segunda 11h';
}

// ---- TOAST ----
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, duration = 1200) {
  const startTime = performance.now();
  const update = now => {
    const p = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target);
    if (p < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

// ---- SCROLL REVEAL ----
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    // Stats counter
    const num = e.target.querySelector('.stat-num');
    if (num && !num.dataset.done) {
      num.dataset.done = '1';
      animateCounter(num, +num.dataset.target);
    }
    observer.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// ---- SCROLL — parallax + progress ----
let ticking = false;
const heroBg      = document.querySelector('.hero__bg');
const heroContent = document.querySelector('.hero__content');
const heroVisual  = document.querySelector('.hero__visual');

window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;

    // Header scrolled state
    header.classList.toggle('scrolled', y > 50);

    // Scroll progress bar
    const max = document.body.scrollHeight - window.innerHeight;
    if (progressBar && max > 0) {
      progressBar.style.width = `${Math.min((y / max) * 100, 100)}%`;
    }

    ticking = false;
  });
});

// ---- EVENTS ----
cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
modalClose.addEventListener('click', closeModal);
modalOver.addEventListener('click', closeModal);

shopNowBtn.addEventListener('click', () => {
  closeCart();
  document.querySelector('#cardapio').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

qtyMinus.addEventListener('click', () => {
  if (qty > 1) { qty--; qtyValue.textContent = qty; updateModalPrice(); }
});
qtyPlus.addEventListener('click', () => {
  qty++; qtyValue.textContent = qty; updateModalPrice();
});

addBtn.addEventListener('click', () => {
  if (!activeProduct) return;
  addToCart(activeProduct, [...removedIngs], qty);
  closeModal();
  openCart();
});

checkoutBtn.addEventListener('click', () => {
  if (!cart.length) return;
  window.open(`https://wa.me/5511963254455?text=${buildMessage()}`, '_blank');
});

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.classList.toggle('active', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !header.contains(e.target)) {
    nav.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 78, behavior: 'smooth' });
    nav.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---- REVIEWS — pausa o carrossel ao toque ----
(function () {
  const wrap  = document.querySelector('.reviews__track-wrap');
  const track = document.querySelector('.reviews__track');
  if (!wrap || !track) return;
  const pause = () => { track.style.animationPlayState = 'paused'; };
  const play  = () => { track.style.animationPlayState = 'running'; };
  wrap.addEventListener('touchstart',  pause, { passive: true });
  wrap.addEventListener('touchend',    play,  { passive: true });
  wrap.addEventListener('touchcancel', play,  { passive: true });
}());

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeCart(); }
});

// Observe static sections
document.querySelectorAll('.feature-card, .step, .contact-card, .contact__map, .stat-item, .review-card').forEach(el => {
  observer.observe(el);
});

// ---- INIT ----
function init() {
  renderMenu('all');
  updateCartBadge();
  updateStatus();
  setInterval(updateStatus, 60000);
}

init();
