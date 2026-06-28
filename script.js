/* =============================================
   LUXE — script.js  (ES5, cross-browser safe)
============================================= */

/* ---- Safe localStorage ---- */
var storage = (function () {
  try {
    localStorage.setItem('__t__', '1');
    localStorage.removeItem('__t__');
    return localStorage;
  } catch (e) {
    return {
      _d: {},
      getItem:    function (k) { return Object.prototype.hasOwnProperty.call(this._d,k) ? this._d[k] : null; },
      setItem:    function (k,v){ this._d[k] = String(v); },
      removeItem: function (k) { delete this._d[k]; }
    };
  }
}());

/* ---- State ---- */
var allProducts    = [];
var cart           = [];
var favorites      = [];
var activeCategory = 'all';
var searchQuery    = '';
var sortOption     = 'default';
var toastTimer     = null;
var isTouchDevice  = false;

try {
  var stored = storage.getItem('favorites');
  favorites = stored ? JSON.parse(stored) : [];
} catch (e) { favorites = []; }

/* ---- DOM ---- */
var productGrid  = document.getElementById('productGrid');
var searchInput  = document.getElementById('searchInput');
var categoryBtns = document.getElementById('categoryBtns');
var sortSelect   = document.getElementById('sortSelect');
var cartBtn      = document.getElementById('cartBtn');
var cartCount    = document.getElementById('cartCount');
var cartSidebar  = document.getElementById('cartSidebar');
var cartOverlay  = document.getElementById('cartOverlay');
var closeCartBtn = document.getElementById('closeCart');
var cartItemsEl  = document.getElementById('cartItems');
var cartTotalEl  = document.getElementById('cartTotal');
var noResults    = document.getElementById('noResults');
var toastEl      = document.getElementById('toast');

/* ---- Detect touch device ---- */
window.addEventListener('touchstart', function () { isTouchDevice = true; }, { passive: true, once: true });

/* ---- Fetch products ---- */
function fetchProducts() {
  showSkeletons(12);
  fetch('https://fakestoreapi.com/products')
    .then(function (res) {
      if (!res.ok) throw new Error('Network error');
      return res.json();
    })
    .then(function (data) {
      allProducts = data;
      buildCategoryButtons(data);
      renderProducts(data);
    })
    .catch(function () {
      productGrid.innerHTML =
        '<p style="color:#F43F5E;grid-column:1/-1;text-align:center;padding:4rem 2rem;font-size:1rem">' +
        'Failed to load products &mdash; please check your connection and refresh.</p>';
    });
}

/* ---- Skeletons ---- */
function showSkeletons(n) {
  var html = '';
  for (var i = 0; i < n; i++) {
    html += '<div class="skeleton" role="presentation" aria-hidden="true">' +
              '<div class="skel-img"></div>' +
              '<div class="skel-line short"></div>' +
              '<div class="skel-line long"></div>' +
              '<div class="skel-line full"></div>' +
            '</div>';
  }
  productGrid.innerHTML = html;
}

/* ---- Category buttons ---- */
function buildCategoryButtons(products) {
  var seen = {}, cats = ['all'];
  for (var i = 0; i < products.length; i++) {
    var c = products[i].category;
    if (!seen[c]) { seen[c] = true; cats.push(c); }
  }
  categoryBtns.innerHTML = '';
  for (var j = 0; j < cats.length; j++) {
    (function (cat) {
      var btn = document.createElement('button');
      btn.className   = 'cat-btn' + (cat === activeCategory ? ' active' : '');
      btn.textContent = cat === 'all' ? 'All' : cat;
      btn.setAttribute('data-cat', cat);
      btn.addEventListener('click', function () {
        activeCategory = cat;
        var all = document.querySelectorAll('.cat-btn');
        for (var k = 0; k < all.length; k++) all[k].classList.remove('active');
        btn.classList.add('active');
        applyFilters();
      });
      categoryBtns.appendChild(btn);
    })(cats[j]);
  }
}

/* ---- Filter + Sort ---- */
function applyFilters() {
  var filtered = allProducts.slice();
  if (activeCategory !== 'all')
    filtered = filtered.filter(function (p) { return p.category === activeCategory; });
  if (searchQuery.trim()) {
    var q = searchQuery.toLowerCase();
    filtered = filtered.filter(function (p) { return p.title.toLowerCase().indexOf(q) !== -1; });
  }
  if (sortOption === 'price-asc')  filtered.sort(function (a,b){ return a.price - b.price; });
  if (sortOption === 'price-desc') filtered.sort(function (a,b){ return b.price - a.price; });
  if (sortOption === 'name-asc')   filtered.sort(function (a,b){ return a.title.localeCompare(b.title); });
  renderProducts(filtered);
}

/* ---- XSS helpers ---- */
function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ---- Render cards ---- */
function renderProducts(products) {
  productGrid.innerHTML = '';
  if (products.length === 0) { noResults.classList.remove('hidden'); return; }
  noResults.classList.add('hidden');

  for (var i = 0; i < products.length; i++) {
    (function (p) {
      var isFav  = favorites.indexOf(p.id) !== -1;
      var rate   = Math.round(p.rating.rate);
      var stars  = '';
      for (var s = 0; s < 5; s++) stars += s < rate ? '\u2605' : '\u2606';

      /* scene wrapper for 3D flip */
      var scene = document.createElement('div');
      scene.className = 'card-scene';

      /* card */
      var card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('role', 'listitem');

      card.innerHTML =
        /* FRONT */
        '<div class="card-front">' +
          '<div class="card-img-wrap">' +
            (p.rating.count > 200 ? '<span class="card-badge">Popular</span>' : '') +
            '<button class="fav-btn' + (isFav ? ' active' : '') + '" aria-label="' + (isFav ? 'Remove from favourites' : 'Add to favourites') + '" aria-pressed="' + isFav + '">' +
              (isFav ? '\u2764\uFE0F' : '\uD83E\uDD0D') +
            '</button>' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" />' +
          '</div>' +
          '<div class="card-body">' +
            '<span class="card-category">' + esc(p.category) + '</span>' +
            '<p class="card-name">' + esc(p.title) + '</p>' +
            '<div class="card-rating"><span class="stars" aria-hidden="true">' + stars + '</span> ' + p.rating.rate + ' &middot; ' + p.rating.count + ' reviews</div>' +
          '</div>' +
          '<div class="card-price-row">' +
            '<span class="card-price">$' + p.price.toFixed(2) + '</span>' +
            '<button class="quick-add" aria-label="Quick add ' + esc(p.title) + ' to cart" title="Add to cart">+</button>' +
          '</div>' +
        '</div>' +
        /* BACK */
        '<div class="card-back">' +
          '<div class="back-price">$' + p.price.toFixed(2) + '<div class="back-label">price</div></div>' +
          '<p class="back-name">' + esc(p.title) + '</p>' +
          '<div class="back-rating"><span class="stars" aria-hidden="true">' + stars + '</span> ' + p.rating.rate + '</div>' +
          '<button class="add-to-cart" aria-label="Add ' + esc(p.title) + ' to cart">Add to Cart</button>' +
        '</div>';

      /* Touch: tap card to flip, tap again to unflip */
      if (isTouchDevice) {
        card.addEventListener('click', function (e) {
          /* If clicking add-to-cart or fav, don't toggle flip */
          var tgt = e.target;
          if (tgt.classList.contains('add-to-cart') || tgt.classList.contains('fav-btn') || tgt.classList.contains('quick-add')) return;
          var flipped = card.style.webkitTransform === 'rotateY(180deg)' || card.style.transform === 'rotateY(180deg)';
          card.style.webkitTransform = flipped ? '' : 'rotateY(180deg)';
          card.style.transform       = flipped ? '' : 'rotateY(180deg)';
        });
      }

      /* Fav button */
      card.querySelector('.fav-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        toggleFav(p.id, card);
      });

      /* Quick add (front) */
      card.querySelector('.quick-add').addEventListener('click', function (e) {
        e.stopPropagation();
        addToCart(p);
        showToast('\u2713 ' + p.title.substring(0,28) + '&hellip; added');
      });

      /* Add to cart (back) */
      card.querySelector('.add-to-cart').addEventListener('click', function (e) {
        e.stopPropagation();
        var btn = this;
        addToCart(p);
        btn.textContent = '\u2713 Added!';
        btn.classList.add('added');
        showToast('\u2713 ' + p.title.substring(0,28) + '&hellip; added');
        setTimeout(function () {
          btn.textContent = 'Add to Cart';
          btn.classList.remove('added');
        }, 1400);
      });

      scene.appendChild(card);
      productGrid.appendChild(scene);
    })(products[i]);
  }
}

/* ---- Favourites ---- */
function toggleFav(id, card) {
  var btn = card.querySelector('.fav-btn');
  var idx = favorites.indexOf(id);
  if (idx !== -1) {
    favorites.splice(idx, 1);
    btn.innerHTML = '\uD83E\uDD0D';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', 'Add to favourites');
    btn.classList.remove('active');
  } else {
    favorites.push(id);
    btn.innerHTML = '\u2764\uFE0F';
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'Remove from favourites');
    btn.classList.add('active');
  }
  try { storage.setItem('favorites', JSON.stringify(favorites)); } catch(e) {}
}

/* ---- Cart ---- */
function findItem(id) {
  for (var i = 0; i < cart.length; i++) { if (cart[i].id === id) return cart[i]; }
  return null;
}

function addToCart(p) {
  var item = findItem(p.id);
  if (item) { item.quantity += 1; }
  else {
    cart.push({ id: p.id, title: p.title, price: p.price, image: p.image, quantity: 1 });
  }
  updateCartCount();
}

function removeFromCart(id) {
  var next = [];
  for (var i = 0; i < cart.length; i++) { if (cart[i].id !== id) next.push(cart[i]); }
  cart = next;
  updateCartCount();
  renderCartItems();
}

function changeQty(id, delta) {
  var item = findItem(id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) removeFromCart(id);
  else { updateCartCount(); renderCartItems(); }
}

function updateCartCount() {
  var total = 0;
  for (var i = 0; i < cart.length; i++) total += cart[i].quantity;
  cartCount.textContent = total;
  cartBtn.setAttribute('aria-label', 'Open cart, ' + total + ' item' + (total !== 1 ? 's' : ''));
}

function renderCartItems() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML =
      '<div class="cart-empty">' +
        '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>' +
        '<p>Your cart is empty</p><span>Add something you love</span>' +
      '</div>';
    cartTotalEl.textContent = '$0.00';
    return;
  }
  cartItemsEl.innerHTML = '';
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    (function (item) {
      total += item.price * item.quantity;
      var div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML =
        '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" />' +
        '<div class="cart-item-info">' +
          '<p class="cart-item-name">' + esc(item.title) + '</p>' +
          '<p class="cart-item-price">$' + item.price.toFixed(2) + ' each</p>' +
        '</div>' +
        '<div class="cart-item-controls">' +
          '<button class="qty-btn" aria-label="Decrease quantity" data-delta="-1">\u2212</button>' +
          '<span class="qty-val" aria-live="polite">' + item.quantity + '</span>' +
          '<button class="qty-btn" aria-label="Increase quantity" data-delta="1">+</button>' +
          '<button class="remove-item" aria-label="Remove item">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>' +
          '</button>' +
        '</div>';
      var qbtns = div.querySelectorAll('.qty-btn');
      for (var k = 0; k < qbtns.length; k++) {
        (function (b) {
          b.addEventListener('click', function () { changeQty(item.id, parseInt(b.getAttribute('data-delta'), 10)); });
        })(qbtns[k]);
      }
      div.querySelector('.remove-item').addEventListener('click', function () { removeFromCart(item.id); });
      cartItemsEl.appendChild(div);
    })(cart[i]);
  }
  cartTotalEl.textContent = '$' + total.toFixed(2);
}

/* ---- Toast ---- */
function showToast(msg) {
  toastEl.innerHTML = msg;
  toastEl.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.add('hidden'); }, 2500);
}

/* ---- Open / Close cart ---- */
function openCart() {
  renderCartItems();
  cartSidebar.classList.remove('hidden');
  cartOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  closeCartBtn.focus();
}
function closeCart() {
  cartSidebar.classList.add('hidden');
  cartOverlay.classList.add('hidden');
  document.body.style.overflow = '';
  cartBtn.focus();
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.addEventListener('keydown', function (e) {
  var key = e.key || e.keyCode;
  if ((key === 'Escape' || key === 'Esc' || key === 27) && !cartSidebar.classList.contains('hidden')) {
    closeCart();
  }
});

/* ---- Search & Sort ---- */
searchInput.addEventListener('input', function () {
  searchQuery = searchInput.value;
  applyFilters();
});
searchInput.addEventListener('keyup', function () {
  if (searchInput.value !== searchQuery) { searchQuery = searchInput.value; applyFilters(); }
});
sortSelect.addEventListener('change', function () {
  sortOption = sortSelect.value;
  applyFilters();
});

/* ---- Navbar scroll effect ---- */
window.addEventListener('scroll', function () {
  var nav = document.getElementById('navbar');
  if (window.pageYOffset > 20) {
    nav.style.background = 'rgba(10,10,15,0.95)';
  } else {
    nav.style.background = 'rgba(10,10,15,0.75)';
  }
}, { passive: true });

/* ---- Init ---- */
fetchProducts();
