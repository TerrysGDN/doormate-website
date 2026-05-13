document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  initMobileMenu();
  highlightActiveNav();
});

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden', open);
    btn.querySelector('.material-symbols-outlined').textContent = open ? 'menu' : 'close';
  });
}

function highlightActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a[data-page]').forEach(a => {
    if (a.dataset.page === page) {
      a.classList.add('text-primary', 'border-b-2', 'border-brand-gold');
      a.classList.remove('text-on-surface-variant');
    }
  });
}

function renderProductCard(product, compact = false) {
  const priceStr = formatPrice(product);
  const buyAction = product.buyLink
    ? `onclick="window.location.href='${product.buyLink}'"`
    : `onclick="addToCart(${product.id});event.preventDefault()"`;
  return `
    <div class="group bg-white border border-outline-variant flex flex-col hover:border-primary transition-all duration-300 hover:shadow-lg">
      <a href="product.html?id=${product.id}" class="relative ${compact ? 'aspect-square' : 'aspect-[4/5]'} overflow-hidden bg-surface-container block">
        <img src="${product.img}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy"/>
        ${product.badge ? `<span class="absolute top-3 left-3 bg-brand-navy text-white text-[10px] font-bold px-2 py-1 tracking-widest">${product.badge}</span>` : ''}
      </a>
      <div class="p-5 flex flex-col flex-grow">
        <p class="text-on-surface-variant text-xs font-label-caps tracking-widest mb-1">${categoryLabel(product.category)}</p>
        <h3 class="font-bold text-base text-primary mb-1 leading-tight">${product.name}</h3>
        <p class="text-on-surface-variant text-sm mb-3 flex-grow leading-relaxed">${product.shortDesc}</p>
        <p class="text-brand-gold font-bold mb-4 text-xl">${priceStr}</p>
        <div class="flex gap-2">
          <button ${buyAction} class="flex-1 py-3 bg-brand-navy text-white font-label-caps text-xs tracking-widest hover:bg-brand-gold hover:text-brand-navy transition-all active:scale-95 font-bold">BUY NOW</button>
          <a href="product.html?id=${product.id}" class="px-3 py-3 border border-outline hover:border-primary transition-colors flex items-center justify-center">
            <span class="material-symbols-outlined text-primary text-sm">arrow_forward</span>
          </a>
        </div>
      </div>
    </div>`;
}

function categoryLabel(cat) {
  const labels = {
    'barn-door-hardware': 'Barn Door Hardware',
    'handmade-doors': 'Handmade Doors',
    'pocket-door-kits': 'Pocket Door Kits',
    'external-sliding-kits': 'External Sliding Kits',
    'internal-sliding-kits': 'Internal Sliding Kits'
  };
  return labels[cat] || cat;
}
