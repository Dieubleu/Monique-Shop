const PRODUCTS = [
  {
    id: '1',
    name: 'Mahogany Teakwood Intense',
    brand: 'Bath & Body Works',
    description: 'Rich mahogany, black teakwood, dark oak and frosted lavender',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3500,
    gradient: 'linear-gradient(135deg, #2c2825, #4a4440)',
    badge: 'Best Seller',
    badgeColor: 'gold'
  },
  {
    id: '2',
    name: 'Strawberry Pound Cake',
    brand: 'Bath & Body Works',
    description: 'Fresh strawberries, golden shortcake and whipped cream',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3500,
    gradient: 'linear-gradient(135deg, #f5c8d0, #e89098)',
    badge: 'Limited',
    badgeColor: 'primary'
  },
  {
    id: '3',
    name: 'Champagne Toast',
    brand: 'Bath & Body Works',
    description: 'Bubbly champagne, sparkling berries and juicy tangerine',
    type: 'Fine Fragrance Mist',
    category: 'mist',
    price: 2500,
    gradient: 'linear-gradient(135deg, #fce4ec, #f06292)'
  },
  {
    id: '4',
    name: 'Eucalyptus Mint',
    brand: 'Bath & Body Works',
    description: 'Fresh eucalyptus, sweet spear mint and lemon zest',
    type: 'Gentle Foaming Soap',
    category: 'soap',
    price: 1200,
    gradient: 'linear-gradient(135deg, #e8f5e9, #81c784)'
  },
  {
    id: '5',
    name: 'Japanese Cherry Blossom',
    brand: 'Bath & Body Works',
    description: 'Japanese cherry blossom, Asian pear, fresh mimosa petals',
    type: 'Body Lotion',
    category: 'body',
    price: 2200,
    gradient: 'linear-gradient(135deg, #fff1f2, #fecaca)'
  },
  {
    id: '6',
    name: 'Ocean',
    brand: 'Bath & Body Works',
    description: 'Blue cypress, vetiver and coastal air',
    type: 'Men\'s Collection Mist',
    category: 'mist',
    price: 2500,
    gradient: 'linear-gradient(135deg, #e0f2f1, #4db6ac)'
  },
  {
    id: '7',
    name: 'Warm Vanilla Sugar',
    brand: 'Bath & Body Works',
    description: 'Intoxicating vanilla, white orchid, sparkling sugar',
    type: 'Hand Sanitizer',
    category: 'handsanitizer',
    price: 450,
    gradient: 'linear-gradient(135deg, #fffbeb, #fef3c7)'
  },
  {
    id: '8',
    name: 'Midnight Blue Citrus',
    brand: 'Bath & Body Works',
    description: 'Juicy citrus, fresh spring water and sweet mango',
    type: 'Car Fragrance Refill',
    category: 'car',
    price: 850,
    gradient: 'linear-gradient(135deg, #eff6ff, #bfdbfe)'
  },
  {
    id: '9',
    name: 'Gingham',
    brand: 'Bath & Body Works',
    description: 'Blue freesia, white peach, fresh clementine',
    type: 'Mini Perfume Spray',
    category: 'mist',
    price: 1500,
    gradient: 'linear-gradient(135deg, #f0f9ff, #bae6fd)'
  },
  {
    id: '10',
    name: 'Marshmallow Pumpkin Latte',
    brand: 'Bath & Body Works',
    description: 'Pumpkin latte, toasted marshmallows, creamy sandalwood',
    type: 'Shower Gel',
    category: 'body',
    price: 2000,
    gradient: 'linear-gradient(135deg, #fff7ed, #ffedd5)'
  },
  {
    id: '11',
    name: 'Kitchen Lemon',
    brand: 'Bath & Body Works',
    description: 'Zesty lemon, sparkling citrus and Italian bergamot',
    type: 'Gentle Foaming Soap',
    category: 'soap',
    price: 1200,
    gradient: 'linear-gradient(135deg, #fefce8, #fef08a)'
  },
  {
    id: '12',
    name: 'Strawberry Sorbet',
    brand: 'EOS',
    description: 'Smooth and hydrating lip balm with strawberry flavor',
    type: 'Lip Balm',
    category: 'lip',
    price: 1300,
    gradient: 'linear-gradient(135deg, #fff1f2, #fda4af)'
  },
  {
    id: '13',
    name: 'Purely Silk',
    brand: 'Dove',
    description: 'Silk-enriched body wash for luminous skin',
    type: 'Body Wash',
    category: 'body',
    price: 3000,
    gradient: 'linear-gradient(135deg, #fdf4ff, #fae8ff)'
  },
  {
    id: '14',
    name: 'Cocoa Butter',
    brand: 'Vaseline',
    description: 'Deep moisture jelly with pure cocoa butter',
    type: 'Body Care',
    category: 'body',
    price: 1500,
    gradient: 'linear-gradient(135deg, #fffbeb, #fde68a)'
  },
  {
    id: '15',
    name: 'Aloe Soothe',
    brand: 'Vaseline',
    description: 'Refreshing body lotion with 100% pure aloe vera extract',
    type: 'Body Lotion',
    category: 'body',
    price: 2200,
    gradient: 'linear-gradient(135deg, #f0fdf4, #dcfce7)'
  },
  {
    id: '16',
    name: 'Black Cherry Merlot',
    brand: 'Bath & Body Works',
    description: 'Dark cherry, black raspberry and sumptuous merlot',
    type: 'Single Wick Candle',
    category: 'candle',
    price: 2200,
    gradient: 'linear-gradient(135deg, #4c0519, #881337)'
  },
  {
    id: '17',
    name: 'Cactus Blossom',
    brand: 'Bath & Body Works',
    description: 'Cactus flower petal, sun-kissed coconut and vanilla',
    type: 'Hand Sanitizer',
    category: 'handsanitizer',
    price: 450,
    gradient: 'linear-gradient(135deg, #fdf2f8, #fbcfe8)'
  },
  {
    id: '18',
    name: 'Stress Relief',
    brand: 'Bath & Body Works',
    description: 'Eucalyptus and Spearmint essential oils',
    type: 'Pillow Mist',
    category: 'mist',
    price: 2800,
    gradient: 'linear-gradient(135deg, #ecfdf5, #d1fae5)'
  },
  {
    id: '19',
    name: 'Vanilla Bean Noel',
    brand: 'Bath & Body Works',
    description: 'Fresh vanilla bean, warm caramel and sugar cookies',
    type: 'PocketBac',
    category: 'handsanitizer',
    price: 450,
    gradient: 'linear-gradient(135deg, #f0fdf4, #bbf7d0)'
  },
  {
    id: '20',
    name: 'Rose Water & Ivy',
    brand: 'Bath & Body Works',
    description: 'Soft rose petals, rain-kissed ivy and spring musk',
    type: 'Car Fragrance',
    category: 'car',
    price: 850,
    gradient: 'linear-gradient(135deg, #fff1f2, #ffe4e6)'
  },
  {
    id: '21',
    name: 'Fluffy White Clouds',
    brand: 'Dove',
    description: 'Gentle and light body lotion for daily use',
    type: 'Body Lotion',
    category: 'body',
    price: 1200,
    gradient: 'linear-gradient(135deg, #f8fafc, #f1f5f9)'
  },
  {
    id: '22',
    name: 'Daily Moisture',
    brand: 'Dove',
    description: 'Intense hydration for dry skin',
    type: 'Shampoo',
    category: 'body',
    price: 2500,
    gradient: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)'
  },
  {
    id: '23',
    name: 'Shea Butter',
    brand: 'Palmer\'s',
    description: 'Raw natural shea butter for smooth, soft skin',
    type: 'Body Lotion',
    category: 'body',
    price: 1800,
    gradient: 'linear-gradient(135deg, #fef3c7, #fde68a)'
  }
];

const GIFT_SETS = [
  {
    name: 'Mahogany Duo',
    tag: 'For Him / Unisex',
    items: 'Mahogany Teakwood Intense Candle + Platinum Fine Fragrance Mist',
    gradient: 'linear-gradient(135deg,#1a1a1a,#2d2d2d)'
  },
  {
    name: 'Strawberry Dream',
    tag: 'Sweet Treat',
    items: 'Strawberry Pound Cake Candle + PocketBac + Hand Soap',
    gradient: 'linear-gradient(135deg,#f5c8d0,#e89098)'
  }
];

const DELIVERY_AREAS = [
  'Portmore',
  'Spanish Town',
  'Bog Walk',
  'Linstead',
  'Kingston',
  'St. Andrew'
];

document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let activeCategory = 'all';

    // --- Elements ---
    const productGrid = document.getElementById('product-grid');
    const giftGrid = document.getElementById('gift-grid');
    const deliveryAreasContainer = document.getElementById('delivery-areas');
    const categoryFilters = document.getElementById('category-filters');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navbar = document.getElementById('navbar');

    // --- Rendering Functions ---
    function renderProducts(category = 'all') {
        const filtered = category === 'all'
            ? PRODUCTS
            : PRODUCTS.filter(p => p.category === category);

        productGrid.innerHTML = '';

        filtered.forEach((p, index) => {
            const card = document.createElement('div');
            card.className = 'product-card reveal';
            card.style.transitionDelay = `${index * 80}ms`;

            card.innerHTML = `
                <div class="swatch-area" style="background: ${p.gradient}">
                    <div class="card-badges">
                        ${p.badge ? `<span class="badge-pill ${p.badgeColor === 'gold' ? 'badge-gold' : 'badge-rose'}">${p.badge}</span>` : ''}
                        <span class="badge-pill badge-rose">${p.type}</span>
                    </div>
                    <div class="price-pill">$${p.price.toLocaleString()}</div>
                </div>
                <div class="product-details">
                    <div class="brand-name">${p.brand}</div>
                    <h3 class="product-title">${p.name}</h3>
                    <p class="product-desc">${p.description}</p>
                    <a href="#contact" class="enquire-btn">Enquire Now</a>
                </div>
            `;
            productGrid.appendChild(card);
        });

        observeElements();
    }

    function renderGiftSets() {
        giftGrid.innerHTML = '';
        GIFT_SETS.forEach(set => {
            const card = document.createElement('div');
            card.className = 'gift-card reveal';
            card.innerHTML = `
                <div class="gift-swatch" style="background: ${set.gradient}"></div>
                <div class="gift-content">
                    <span class="gift-tag">${set.tag}</span>
                    <h3 class="gift-title">${set.name}</h3>
                    <p class="gift-items">${set.items}</p>
                    <a href="#contact" class="shop-now">Shop Now</a>
                </div>
            `;
            giftGrid.appendChild(card);
        });
    }

    function renderDeliveryAreas() {
        deliveryAreasContainer.innerHTML = '';
        DELIVERY_AREAS.forEach(area => {
            const pill = document.createElement('div');
            pill.className = 'area-pill';
            pill.textContent = area;
            deliveryAreasContainer.appendChild(pill);
        });
    }

    // --- Interactions ---

    // Nav Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Category Filtering
    categoryFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        const category = btn.dataset.category;
        if (category === activeCategory) return;

        activeCategory = category;

        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        renderProducts(category);
    });

    // Mobile Menu Toggle
    mobileMenuToggle.addEventListener('click', () => {
        const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        mobileMenuToggle.setAttribute('aria-expanded', !expanded);
        navLinks.classList.toggle('active');
    });

    // Intersection Observer for Scroll Reveal & Stats
    function observeElements() {
        const observerOptions = {
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');

                    // If it's the stats container, trigger bar animations
                    if (entry.target.classList.contains('why-stats')) {
                        animateStats(entry.target);
                    }

                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });

        const whyStats = document.querySelector('.why-stats');
        if (whyStats) observer.observe(whyStats);
    }

    function animateStats(container) {
        const items = container.querySelectorAll('.stat-item');
        items.forEach(item => {
            const target = parseInt(item.dataset.target);
            const fill = item.querySelector('.bar-fill');
            const valueSpan = item.querySelector('.stat-value');

            // Fill bar
            fill.style.width = `${target}%`;

            // Count up number
            let current = 0;
            const duration = 1500;
            const step = target / (duration / 16);

            const counter = setInterval(() => {
                current += step;
                if (current >= target) {
                    valueSpan.textContent = `${target}%`;
                    clearInterval(counter);
                } else {
                    valueSpan.textContent = `${Math.floor(current)}%`;
                }
            }, 16);
        });
    }

    // --- Initial Render ---
    renderProducts();
    renderGiftSets();
    renderDeliveryAreas();
});
