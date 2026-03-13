/* ============================================================
   NAVIEARTH — Main Application JavaScript
   ============================================================ */

// ── Product Data ──
const products = [
  {
    id: 1,
    name: 'Vitamin C Face Serum with Niacinamide',
    brand: 'Naviearth',
    category: 'skincare',
    type: 'serum',
    price: 549,
    originalPrice: 699,
    discount: 21,
    rating: 4.8,
    reviews: 12400,
    image: 'images/skincare.svg',
    badge: 'bestseller',
    tags: ['vitamin c', 'brightening', 'serum'],
    description: 'A powerhouse serum with 15% Vitamin C and Niacinamide that brightens, evens skin tone, and fights dark spots.',
    sizes: ['10ml', '30ml', '50ml'],
    ingredients: ['Vitamin C', 'Niacinamide', 'Hyaluronic Acid', 'Aloe Vera'],
    inStock: true
  },
  {
    id: 2,
    name: 'Neem Face Wash for Acne Control',
    brand: 'Naviearth',
    category: 'skincare',
    type: 'face-wash',
    price: 249,
    originalPrice: 299,
    discount: 17,
    rating: 4.7,
    reviews: 8900,
    image: 'images/skincare.svg',
    badge: 'bestseller',
    tags: ['neem', 'acne', 'face wash'],
    description: 'Gentle yet effective face wash with neem and tea tree extracts to combat acne, excess oil, and blemishes.',
    sizes: ['100ml', '200ml'],
    ingredients: ['Neem', 'Tea Tree', 'Aloe Vera', 'Salicylic Acid'],
    inStock: true
  },
  {
    id: 3,
    name: 'Onion Hair Oil for Hair Fall Control',
    brand: 'Naviearth',
    category: 'haircare',
    type: 'hair-oil',
    price: 349,
    originalPrice: 449,
    discount: 22,
    rating: 4.6,
    reviews: 15600,
    image: 'images/haircare.svg',
    badge: 'bestseller',
    tags: ['onion', 'hair fall', 'hair oil'],
    description: 'Powerful onion-infused hair oil with black seed oil that reduces hair fall and promotes hair regrowth.',
    sizes: ['150ml', '250ml'],
    ingredients: ['Onion Oil', 'Black Seed Oil', 'Coconut', 'Castor Oil'],
    inStock: true
  },
  {
    id: 4,
    name: 'Ubtan Body Lotion with Turmeric',
    brand: 'Naviearth',
    category: 'bodycare',
    type: 'lotion',
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.5,
    reviews: 6700,
    image: 'images/bodycare.svg',
    badge: 'new',
    tags: ['ubtan', 'turmeric', 'body lotion'],
    description: 'Traditional ubtan-inspired body lotion with turmeric and saffron for radiant, smooth skin.',
    sizes: ['200ml', '400ml'],
    ingredients: ['Turmeric', 'Saffron', 'Almond Oil', 'Shea Butter'],
    inStock: true
  },
  {
    id: 5,
    name: 'Hyaluronic Acid Moisturizer',
    brand: 'Naviearth',
    category: 'skincare',
    type: 'moisturizer',
    price: 449,
    originalPrice: 599,
    discount: 25,
    rating: 4.9,
    reviews: 9800,
    image: 'images/skincare.svg',
    badge: 'new',
    tags: ['hyaluronic acid', 'moisturizer', 'hydration'],
    description: 'Intensely hydrating moisturizer with 2% Hyaluronic Acid and Ceramides for 72-hour moisture lock.',
    sizes: ['50ml', '100ml'],
    ingredients: ['Hyaluronic Acid', 'Ceramides', 'Aloe Vera', 'Vitamin E'],
    inStock: true
  },
  {
    id: 6,
    name: 'Argan Oil Shampoo for Frizz Control',
    brand: 'Naviearth',
    category: 'haircare',
    type: 'shampoo',
    price: 329,
    originalPrice: 429,
    discount: 23,
    rating: 4.4,
    reviews: 7300,
    image: 'images/haircare.svg',
    badge: null,
    tags: ['argan oil', 'shampoo', 'frizz control'],
    description: 'Sulfate-free shampoo with Moroccan Argan Oil that tames frizz, adds shine, and nourishes hair.',
    sizes: ['200ml', '400ml'],
    ingredients: ['Argan Oil', 'Keratin', 'Aloe Vera', 'Biotin'],
    inStock: true
  },
  {
    id: 7,
    name: 'Rose Water Toner with Witch Hazel',
    brand: 'Naviearth',
    category: 'skincare',
    type: 'toner',
    price: 199,
    originalPrice: 249,
    discount: 20,
    rating: 4.6,
    reviews: 11200,
    image: 'images/skincare.svg',
    badge: 'bestseller',
    tags: ['rose water', 'toner', 'pore minimizer'],
    description: 'Alcohol-free toner with pure rose water and witch hazel to minimize pores and balance skin pH.',
    sizes: ['100ml', '200ml'],
    ingredients: ['Rose Water', 'Witch Hazel', 'Glycerin', 'Niacinamide'],
    inStock: true
  },
  {
    id: 8,
    name: 'Coconut & Argan Smoothing Conditioner',
    brand: 'Naviearth',
    category: 'haircare',
    type: 'conditioner',
    price: 299,
    originalPrice: 379,
    discount: 21,
    rating: 4.5,
    reviews: 5400,
    image: 'images/haircare.svg',
    badge: null,
    tags: ['coconut', 'argan', 'conditioner'],
    description: 'Deep-conditioning treatment with coconut milk and argan oil for silky, smooth, frizz-free hair.',
    sizes: ['200ml', '400ml'],
    ingredients: ['Coconut Milk', 'Argan Oil', 'Silk Proteins', 'Honey'],
    inStock: true
  },
  {
    id: 9,
    name: 'SPF 50 Sunscreen with Vitamin C',
    brand: 'Naviearth',
    category: 'skincare',
    type: 'sunscreen',
    price: 399,
    originalPrice: 499,
    discount: 20,
    rating: 4.7,
    reviews: 13500,
    image: 'images/skincare.svg',
    badge: 'bestseller',
    tags: ['sunscreen', 'spf 50', 'vitamin c'],
    description: 'Lightweight, non-greasy mineral sunscreen with SPF 50 PA+++ and Vitamin C for UV protection + brightening.',
    sizes: ['50g'],
    ingredients: ['Zinc Oxide', 'Vitamin C', 'Aloe Vera', 'Green Tea'],
    inStock: true
  },
  {
    id: 10,
    name: 'Coffee Body Scrub with Coconut',
    brand: 'Naviearth',
    category: 'bodycare',
    type: 'scrub',
    price: 349,
    originalPrice: 449,
    discount: 22,
    rating: 4.8,
    reviews: 8100,
    image: 'images/bodycare.svg',
    badge: 'new',
    tags: ['coffee', 'scrub', 'exfoliant'],
    description: 'Energizing coffee body scrub with coconut oil and sea salt for silky smooth, radiant skin.',
    sizes: ['100g', '200g'],
    ingredients: ['Coffee Grounds', 'Coconut Oil', 'Sea Salt', 'Vitamin E'],
    inStock: true
  },
  {
    id: 11,
    name: 'Bhringraj Hair Mask for Growth',
    brand: 'Naviearth',
    category: 'haircare',
    type: 'hair-mask',
    price: 279,
    originalPrice: 349,
    discount: 20,
    rating: 4.3,
    reviews: 4200,
    image: 'images/haircare.svg',
    badge: null,
    tags: ['bhringraj', 'hair mask', 'hair growth'],
    description: 'Ayurvedic hair mask with Bhringraj, Brahmi, and Amla to rejuvenate scalp and stimulate hair growth.',
    sizes: ['150g', '250g'],
    ingredients: ['Bhringraj', 'Brahmi', 'Amla', 'Neem'],
    inStock: true
  },
  {
    id: 12,
    name: 'Retinol Night Cream with Peptides',
    brand: 'Naviearth',
    category: 'skincare',
    type: 'moisturizer',
    price: 699,
    originalPrice: 899,
    discount: 22,
    rating: 4.9,
    reviews: 3600,
    image: 'images/skincare.svg',
    badge: 'new',
    tags: ['retinol', 'night cream', 'anti-aging'],
    description: 'Powerful night cream with Retinol, Peptides, and Bakuchiol for visible reduction in fine lines and wrinkles.',
    sizes: ['30ml', '50ml'],
    ingredients: ['Retinol', 'Peptides', 'Bakuchiol', 'Hyaluronic Acid'],
    inStock: true
  }
];

// ── Cart State ──
let cart = JSON.parse(localStorage.getItem('naviearth_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('naviearth_wishlist') || '[]');

// ── Cart Functions ──
function saveCart() {
  localStorage.setItem('naviearth_cart', JSON.stringify(cart));
  updateCartCount();
  renderCartSidebar();
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }
  saveCart();
  showToast(`🛍️ ${product.name.slice(0, 30)}... added to cart`);
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
}

function openCart() {
  document.getElementById('cartOverlay')?.classList.add('open');
  document.getElementById('cartSidebar')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.body.style.overflow = '';
}

function checkout() {
  if (cart.length === 0) return;
  showToast('🎉 Order placed successfully! Thank you!');
  cart = [];
  saveCart();
  closeCart();
}

function renderCartSidebar() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartFooterEl = document.getElementById('cartFooter');
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛍️</div>
        <h4>Your cart is empty</h4>
        <p>Add some natural goodness to your cart!</p>
        <a href="shop.html" class="btn btn-primary btn-sm" onclick="closeCart()">Shop Now</a>
      </div>
    `;
    if (cartFooterEl) cartFooterEl.style.display = 'none';
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal >= 499 ? 0 : 49;
  const total = subtotal + delivery;
  const freeShipLeft = Math.max(0, 499 - subtotal);

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <h4>${item.name.slice(0, 40)}...</h4>
        <p>₹${item.price} each</p>
        <div class="qty-control">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          <span class="cart-remove" onclick="removeFromCart(${item.id})">✕ Remove</span>
        </div>
      </div>
      <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
    </div>
  `).join('');

  if (cartFooterEl) {
    cartFooterEl.style.display = 'block';
    document.getElementById('cartSubtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('deliveryFee').textContent = delivery === 0 ? 'FREE' : `₹${delivery}`;
    document.getElementById('cartTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
    const fsl = document.getElementById('freeShipLeft');
    if (fsl) {
      fsl.closest('.free-ship-notice').style.display = freeShipLeft > 0 ? 'block' : 'none';
      fsl.textContent = freeShipLeft;
    }
  }
}

// ── Wishlist ──
function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('💔 Removed from wishlist');
  } else {
    wishlist.push(productId);
    showToast('❤️ Added to wishlist');
  }
  localStorage.setItem('naviearth_wishlist', JSON.stringify(wishlist));
  document.querySelectorAll(`[data-wishlist="${productId}"]`).forEach(el => {
    el.classList.toggle('active', wishlist.includes(productId));
  });
}

// ── Toast ──
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── Product Card HTML ──
function createProductCard(product) {
  const isWishlisted = wishlist.includes(product.id);
  const badgeHtml = product.badge ? 
    `<span class="badge badge-${product.badge}">${product.badge}</span>` : '';

  return `
    <div class="product-card" data-animate>
      <div class="product-img-wrap">
        <div class="product-badges">${badgeHtml}</div>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="product-wishlist ${isWishlisted ? 'active' : ''}" 
          data-wishlist="${product.id}"
          onclick="toggleWishlist(${product.id})">
          ${isWishlisted ? '❤️' : '🤍'}
        </button>
        <div class="product-quick-add" onclick="addToCart(${product.id})">
          + Add to Cart
        </div>
      </div>
      <div class="product-info">
        <div class="brand">${product.brand}</div>
        <h3 onclick="window.location='product.html?id=${product.id}'" style="cursor:pointer">${product.name}</h3>
        <div class="product-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="rating-count">(${product.reviews.toLocaleString('en-IN')})</span>
        </div>
        <div class="product-price">
          <span class="price-current">₹${product.price}</span>
          <span class="price-original">₹${product.originalPrice}</span>
          <span class="price-discount">${product.discount}% OFF</span>
        </div>
        <button class="product-add-btn" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ── Render Bestsellers on Homepage ──
function renderBestsellers() {
  const slider = document.getElementById('productSlider');
  if (!slider) return;
  
  const bestsellers = products.filter(p => p.badge === 'bestseller');
  slider.innerHTML = bestsellers.map(createProductCard).join('');
  observeAnimations();

  // Slider navigation
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (prevBtn && nextBtn) {
    const cardWidth = 288; // approx product card width
    nextBtn.addEventListener('click', () => {
      slider.scrollBy({ left: cardWidth * 2, behavior: 'smooth' });
    });
    prevBtn.addEventListener('click', () => {
      slider.scrollBy({ left: -cardWidth * 2, behavior: 'smooth' });
    });
  }
}

// ── Render All Products on Shop Page ──
function renderShopProducts(filteredProducts) {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;
  
  if (filteredProducts.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--mid);">
        <div style="font-size: 3.5rem; margin-bottom: 16px;">🔍</div>
        <h3 style="font-family: var(--font-serif);">No products found</h3>
        <p>Try adjusting your filters</p>
      </div>`;
    return;
  }
  
  grid.innerHTML = filteredProducts.map(createProductCard).join('');
  const countEl = document.getElementById('productCount');
  if (countEl) countEl.textContent = `${filteredProducts.length} Products`;
  observeAnimations();
}

// ── Shop Page Filters ──
let activeFilters = { categories: [], types: [], priceRange: null, sort: 'popular' };

function initShopFilters() {
  if (!document.getElementById('shopGrid')) return;
  
  // Parse URL params
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat) {
    activeFilters.categories = [cat];
    document.querySelectorAll(`[data-filter-cat="${cat}"]`).forEach(el => {
      el.classList.add('active');
      el.querySelector('.filter-checkbox').innerHTML = '✓';
    });
  }
  
  // Filter click handlers
  document.querySelectorAll('.filter-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const filterType = opt.dataset.filterType;
      const filterValue = opt.dataset.filterValue;
      
      if (!filterType) return;
      
      opt.classList.toggle('active');
      const checkbox = opt.querySelector('.filter-checkbox');
      
      if (filterType === 'cat') {
        if (opt.classList.contains('active')) {
          activeFilters.categories.push(filterValue);
          checkbox.innerHTML = '✓';
        } else {
          activeFilters.categories = activeFilters.categories.filter(f => f !== filterValue);
          checkbox.innerHTML = '';
        }
      }
      applyFilters();
    });
  });
  
  // Sort handler
  const sortEl = document.getElementById('sortSelect');
  if (sortEl) {
    sortEl.addEventListener('change', () => {
      activeFilters.sort = sortEl.value;
      applyFilters();
    });
  }
  
  applyFilters();
}

function applyFilters() {
  let filtered = [...products];
  
  if (activeFilters.categories.length > 0) {
    filtered = filtered.filter(p => 
      activeFilters.categories.includes(p.category) || 
      activeFilters.categories.includes(p.type)
    );
  }
  
  switch (activeFilters.sort) {
    case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
    case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
    case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
    case 'newest': filtered.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0)); break;
    default: filtered.sort((a, b) => b.reviews - a.reviews);
  }
  
  renderShopProducts(filtered);
}

// ── Product Detail Page ──
function renderProductDetail() {
  const detailWrap = document.getElementById('productDetail');
  if (!detailWrap) return;
  
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id') || '1');
  const product = products.find(p => p.id === id) || products[0];
  
  let qty = 1;
  let selectedSize = product.sizes[0];

  // Breadcrumb
  const bc = document.getElementById('detailBreadcrumb');
  if (bc) bc.innerHTML = `<a href="index.html">Home</a> <span>/</span> <a href="shop.html">Shop</a> <span>/</span> <span>${product.category}</span> <span>/</span> <span>${product.name.split(' ').slice(0,3).join(' ')}...</span>`;

  detailWrap.innerHTML = `
    <div class="product-detail">
      <div class="product-gallery">
        <div class="main-product-img">
          <img src="${product.image}" alt="${product.name}" id="mainProductImg">
        </div>
        <div class="thumb-row">
          ${[product.image, product.image, product.image, product.image].map((img, i) => `
            <div class="thumb ${i === 0 ? 'active' : ''}" onclick="changeMainImg('${img}', this)">
              <img src="${img}" alt="View ${i+1}">
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="product-detail-info">
        <span class="label-tag">${product.brand}</span>
        <h1>${product.name}</h1>
        <div class="detail-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <strong>${product.rating}</strong>
          <span style="color:var(--mid); font-size:0.88rem">(${product.reviews.toLocaleString('en-IN')} reviews)</span>
          <span style="background:var(--green-bg); color:var(--sage-dark); border-radius:4px; padding:3px 8px; font-size:0.75rem; font-weight:600; margin-left:4px;">✓ Verified</span>
        </div>
        
        <div class="detail-price">
          <span class="current">₹${product.price}</span>
          <span class="original">₹${product.originalPrice}</span>
          <span class="discount">${product.discount}% OFF</span>
        </div>
        <p style="font-size: 0.9rem; color: var(--sage); font-weight: 500;">
          <i class="fa fa-tag"></i> You save ₹${product.originalPrice - product.price}
        </p>
        
        <p style="color: var(--mid); font-size: 0.95rem; line-height: 1.7; margin: 20px 0; padding: 20px; background: var(--cream); border-radius: var(--radius-md);">
          ${product.description}
        </p>
        
        <div class="size-options">
          <h4>Size: <strong style="color: var(--dark)">${selectedSize}</strong></h4>
          <div class="size-btns" id="sizeBtns">
            ${product.sizes.map(size => `
              <button class="size-btn ${size === selectedSize ? 'active' : ''}" 
                onclick="selectSize('${size}', this)">${size}</button>
            `).join('')}
          </div>
        </div>
        
        <div class="add-to-cart-section">
          <div class="qty-selector">
            <button onclick="changeDetailQty(-1)">−</button>
            <span id="detailQty">1</span>
            <button onclick="changeDetailQty(1)">+</button>
          </div>
          <button class="btn btn-primary" style="flex:1" onclick="addToCart(${product.id}, document.getElementById('detailQty') ? parseInt(document.getElementById('detailQty').textContent) : 1)">
            <i class="fa fa-shopping-bag"></i> Add to Cart
          </button>
          <button class="icon-btn" style="border: 2px solid var(--light-gray); border-radius: var(--radius-full); width:52px; height:52px;"
            data-wishlist="${product.id}"
            onclick="toggleWishlist(${product.id})">
            ${wishlist.includes(product.id) ? '❤️' : '🤍'}
          </button>
        </div>
        
        <div class="product-features">
          <div class="feature-tag"><span>🌿</span> 100% Natural</div>
          <div class="feature-tag"><span>🐰</span> Cruelty Free</div>
          <div class="feature-tag"><span>🧪</span> Dermatologist Tested</div>
          <div class="feature-tag"><span>♻️</span> Eco Packaging</div>
          <div class="feature-tag"><span>🚚</span> Free Delivery ₹499+</div>
          <div class="feature-tag"><span>↩️</span> 30-Day Returns</div>
        </div>
        
        <div style="margin-top: 28px; padding: 20px; border: 1px solid var(--light-gray); border-radius: var(--radius-md);">
          <h4 style="font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; margin-bottom: 12px; color: var(--mid);">KEY INGREDIENTS</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            ${product.ingredients.map(ing => `
              <span style="background: var(--cream); border: 1px solid var(--light-gray); border-radius: var(--radius-full); padding: 6px 14px; font-size: 0.8rem; color: var(--sage-dark); font-weight: 500;">
                🌿 ${ing}
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
    
    <!-- Related Products -->
    <div style="padding: 64px 0 32px;">
      <div class="section-header">
        <span class="label-tag">You Might Also Like</span>
        <h2>Related Products</h2>
      </div>
      <div class="products-grid" id="relatedGrid"></div>
    </div>
  `;

  // Render related products
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  const relGrid = document.getElementById('relatedGrid');
  if (relGrid) relGrid.innerHTML = related.map(createProductCard).join('');

  observeAnimations();
}

window.changeMainImg = function(src, el) {
  document.getElementById('mainProductImg').src = src;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
};

window.selectSize = function(size, el) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
};

let detailQty = 1;
window.changeDetailQty = function(delta) {
  detailQty = Math.max(1, detailQty + delta);
  const el = document.getElementById('detailQty');
  if (el) el.textContent = detailQty;
};

// ── Navbar ──
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
  
  document.getElementById('cartBtn')?.addEventListener('click', openCart);
}

// ── Search ──
function initSearch() {
  const searchBtn = document.getElementById('searchBtn');
  if (!searchBtn) return;
  
  searchBtn.addEventListener('click', () => {
    const query = prompt('🔍 Search for products...');
    if (query && query.trim()) {
      window.location.href = `shop.html?search=${encodeURIComponent(query.trim())}`;
    }
  });
}

// ── Newsletter ──
window.handleNewsletterSubmit = function(e) {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail')?.value;
  if (email) {
    showToast(`🎉 Welcome to the Navi Family, ${email}!`);
    document.getElementById('newsletterEmail').value = '';
  }
};

// ── Intersection Observer for Animations ──
function observeAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

// ── Search on Shop Page ──
function handleShopSearch() {
  const params = new URLSearchParams(window.location.search);
  const searchQuery = params.get('search');
  if (searchQuery && document.getElementById('shopGrid')) {
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(t => t.includes(searchQuery.toLowerCase()))
    );
    renderShopProducts(filtered);
    const shopTitle = document.getElementById('shopTitle');
    if (shopTitle) shopTitle.textContent = `Results for "${searchQuery}"`;
  }
}

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSearch();
  updateCartCount();
  renderCartSidebar();
  renderBestsellers();
  initShopFilters();
  handleShopSearch();
  renderProductDetail();
  observeAnimations();
});
