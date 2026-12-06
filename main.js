/* ========== URBAN WEAR — main.js ========== */

// ---------- 1) Product data (edit names / prices / images here) ----------
const PRODUCTS = [
  { id: 1, name: 'Classic Hoodie',  price: 750, img: 'images/hoodie.jpg',   alt: 'Burgundy classic hoodie',     featured: true  },
  { id: 2, name: 'Soft Sweater',    price: 700, img: 'images/sweater.jpg',  alt: 'Cream knit sweater',          featured: false },
  { id: 3, name: 'Women Knit Top',  price: 680, img: 'images/knit-top.jpg', alt: 'Burgundy knit top with puff sleeves', featured: true },
  { id: 4, name: 'Men Jacket',      price: 850, img: 'images/jacket.jpg',   alt: 'Beige men zip jacket',        featured: true  },
  { id: 5, name: 'Wide Leg Pants',  price: 650, img: 'images/pants.jpg',    alt: 'Black wide leg pants',        featured: false },
  { id: 6, name: 'Cardigan',        price: 720, img: 'images/cardigan.jpg', alt: 'Cream cardigan with black trim', featured: false }
];

// ---------- 2) Cart (kept in localStorage, no backend) ----------
const CART_KEY = 'urbanwear-cart';
const loadCart = () => {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
};
const saveCart = (cart) => {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
};
let cart = loadCart();

function updateCartCount() {
  const badge = document.getElementById('cart-count');
  if (badge) badge.textContent = cart.length;
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  cart.push(id);
  saveCart(cart);
  updateCartCount();
  showToast(`${product.name} added to cart`);
}

// ---------- 3) Toast ----------
let toastTimer;
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ---------- 4) Render product cards ----------
function cardHTML(p) {
  return `
    <article class="card">
      <div class="card-img"><img src="${p.img}" alt="${p.alt}" loading="lazy"></div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="price">EGP ${p.price}</p>
        <button class="btn btn-dark add-to-cart" data-id="${p.id}">
          <i class="fa-solid fa-cart-shopping"></i> Add to Cart <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </article>`;
}

function renderGrid(containerId, list) {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = list.map(cardHTML).join('');
}

renderGrid('featured-grid', PRODUCTS.filter(p => p.featured));  // Home page: 3 products
renderGrid('products-grid', PRODUCTS);                          // Products page: 6 products

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-to-cart');
  if (btn) addToCart(Number(btn.dataset.id));
});

// ---------- 5) Mobile menu ----------
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  });
}

// ---------- 6) Newsletter (front-end only) ----------
const form = document.getElementById('newsletter-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('form-msg');
    msg.textContent = 'Thanks for subscribing!';
    form.reset();
  });
}

// ---------- 7) Footer year + initial cart badge ----------
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
updateCartCount();
