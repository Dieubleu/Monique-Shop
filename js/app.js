const PRODUCTS = [
  {
    id: '1',
    name: 'Mahogany Teakwood Intense',
    brand: 'White Barn · Bath & Body Works',
    description: 'Intense Rich Mahogany · Dark Oak · Frosted Lavender',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    badge: 'Popular',
    badgeColor: 'gold',
    gradient: 'linear-gradient(135deg,#1a1a1a,#2d2d2d)'
  },
  {
    id: '2',
    name: 'Strawberry Pound Cake',
    brand: 'White Barn · Bath & Body Works',
    description: 'Fresh Strawberries · Golden Shortcake · Whipped Cream',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    gradient: 'linear-gradient(135deg,#e8b4c0,#f5d0d8)'
  },
  {
    id: '3',
    name: 'Rose',
    brand: 'Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    gradient: 'linear-gradient(135deg,#f0c8c8,#e89898)'
  },
  {
    id: '4',
    name: 'A Thousand Wishes',
    brand: 'Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: 'Single-Wick Candle',
    category: 'candle',
    price: 2000,
    gradient: 'linear-gradient(135deg,#d8c0e8,#c0a0d8)'
  },
  {
    id: '5',
    name: 'Strawberry Peach Sunset',
    brand: 'Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    gradient: 'linear-gradient(135deg,#f5e0d0,#e8c8b0)'
  },
  {
    id: '6',
    name: 'Inspire Love',
    brand: 'Aromatherapy · Bath & Body Works',
    description: 'Rose + Vanilla · Exclusively fragranced soy wax blend',
    type: 'Single-Wick Candle',
    category: 'candle',
    price: 2000,
    gradient: 'linear-gradient(135deg,#e0c8e0,#d0b0d0)'
  },
  {
    id: '7',
    name: 'Platinum Candle',
    brand: 'Platinum · Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    badge: 'Platinum',
    badgeColor: 'platinum',
    gradient: 'linear-gradient(135deg,#c8d8c8,#a8c0a8)'
  },
  {
    id: '8',
    name: 'Platinum Fine Fragrance Mist',
    brand: 'Platinum · Bath & Body Works',
    description: '8 fl oz · Fine fragrance mist',
    type: 'Body Mist',
    category: 'mist',
    price: 1800,
    badge: 'New',
    badgeColor: 'platinum',
    gradient: 'linear-gradient(135deg,#c8c8e0,#a8a8d8)'
  },
  {
    id: '9',
    name: 'Gingham Fresh Mist',
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Fine fragrance mist',
    type: 'Body Mist',
    category: 'mist',
    price: 1800,
    gradient: 'linear-gradient(135deg,#c8e8c0,#a0d098)'
  },
  {
    id: '10',
    name: 'Champagne Toast Mist',
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Fine fragrance mist for body & hair',
    type: 'Body & Hair Mist',
    category: 'mist',
    price: 1800,
    gradient: 'linear-gradient(135deg,#f5e8c0,#e0c888)'
  },
  {
    id: '11',
    name: 'Touch of Gold Mist',
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Fine fragrance mist',
    type: 'Body Mist',
    category: 'mist',
    price: 1800,
    gradient: 'linear-gradient(135deg,#e8e0c8,#d8c8a0)'
  },
  {
    id: '12',
    name: "'Tis the Season Soap",
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Made without sulfates, parabens & dyes',
    type: 'Hand Soap',
    category: 'soap',
    price: 1200,
    gradient: 'linear-gradient(135deg,#f5c8c8,#e89898)'
  },
  {
    id: '13',
    name: "Mrs. Claus' Cocktail Soap",
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Made without sulfates, parabens & dyes',
    type: 'Hand Soap',
    category: 'soap',
    price: 1200,
    gradient: 'linear-gradient(135deg,#f5d0d8,#e8b0c0)'
  },
  {
    id: '14',
    name: 'Strawberry Pound Cake PocketBac',
    brand: 'White Barn · Bath & Body Works',
    description: '1 fl oz / 29 mL · Anti-bacterial hand gel',
    type: 'PocketBac',
    category: 'handsanitizer',
    price: 500,
    gradient: 'linear-gradient(135deg,#f5c0c8,#e89098)'
  },
  {
    id: '15',
    name: 'Fresh Rainfall PocketBac',
    brand: 'Bath & Body Works',
    description: '1 fl oz / 29 mL · Anti-bacterial hand gel',
    type: 'PocketBac',
    category: 'handsanitizer',
    price: 500,
    gradient: 'linear-gradient(135deg,#c0d8f0,#90b8e8)'
  },
  {
    id: '16',
    name: 'Pineapple Mango PocketBac',
    brand: 'Bath & Body Works',
    description: '1 fl oz / 29 mL · Anti-bacterial hand gel',
    type: 'PocketBac',
    category: 'handsanitizer',
    price: 500,
    gradient: 'linear-gradient(135deg,#f5e0c0,#e8c090)'
  },
  {
    id: '19',
    name: 'Tiki Beach Car Refill',
    brand: 'White Barn · Bath & Body Works',
    description: '0.2 fl oz / 6 mL · Fruity + Bright',
    type: 'Car Fragrance',
    category: 'car',
    price: 1000,
    gradient: 'linear-gradient(135deg,#c8e8e0,#98d0c8)'
  },
  {
    id: '20',
    name: 'Noir Car Refill',
    brand: 'White Barn · Bath & Body Works',
    description: '0.2 fl oz / 6 mL · Warm + Woody',
    type: 'Car Fragrance',
    category: 'car',
    price: 1000,
    gradient: 'linear-gradient(135deg,#1a1a2a,#2a2a3a)'
  },
  {
    id: '22',
    name: 'EOS Body Wash',
    brand: 'EOS',
    description: 'Luxurious lather and long-lasting fragrance',
    type: 'Body Wash',
    category: 'body',
    price: 2200,
    gradient: 'linear-gradient(135deg,#f9d7e7,#f5c2d7)'
  },
  {
    id: '23',
    name: 'Cocoa Butter Body Lotion',
    brand: 'Palmer\'s',
    description: 'Deeply moisturizing for smooth, soft skin',
    type: 'Body Lotion',
    category: 'body',
    price: 1800,
    gradient: 'linear-gradient(135deg,#e6ccb2,#ddb892)'
  },
  {
    id: '24',
    name: 'Cocoa Butter Fade Cream',
    brand: 'Palmer\'s',
    description: 'Visibly reduces skin discoloration and marks',
    type: 'Fade Cream',
    category: 'body',
    price: 1800,
    gradient: 'linear-gradient(135deg,#f5ebe0,#d5bdaf)'
  },
  {
    id: '25',
    name: 'Cocoa Butter Moisturizer',
    brand: 'Palmer\'s',
    description: 'Rich moisturizing cream for daily hydration',
    type: 'Moisturizer',
    category: 'body',
    price: 1800,
    gradient: 'linear-gradient(135deg,#ede0d4,#e6ccb2)'
  },
  {
    id: '26',
    name: 'Dove Lotion',
    brand: 'Dove',
    description: 'Deeply nourishing for 24-hour softness',
    type: 'Lotion',
    category: 'body',
    price: 1000,
    gradient: 'linear-gradient(135deg,#ffffff,#f2f2f2)'
  },
  {
    id: '27',
    name: 'Dove Body Scrub',
    brand: 'Dove',
    description: 'Exfoliate and restore skin with crushed macadamia',
    type: 'Body Scrub',
    category: 'body',
    price: 2000,
    gradient: 'linear-gradient(135deg,#e3f2fd,#bbdefb)'
  },
  {
    id: '28',
    name: 'EOS Body Lotion',
    brand: 'EOS',
    description: 'Shea Better 24H moisture body lotion',
    type: 'Body Lotion',
    category: 'body',
    price: 2200,
    gradient: 'linear-gradient(135deg,#fce4ec,#f8bbd0)'
  },
  {
    id: '29',
    name: 'EOS Body Mist',
    brand: 'EOS',
    description: 'Refreshing and long-lasting scent',
    type: 'Body Mist',
    category: 'mist',
    price: 3000,
    gradient: 'linear-gradient(135deg,#f3e5f5,#e1bee7)'
  },
  {
    id: '30',
    name: 'EOS Super Balm',
    brand: 'EOS',
    description: 'Deep treatment for dry skin areas',
    type: 'Super Balm',
    category: 'body',
    price: 1500,
    gradient: 'linear-gradient(135deg,#fff3e0,#ffe0b2)'
  },
  {
    id: '31',
    name: 'Dove Body Wash',
    brand: 'Dove',
    description: 'Instant softness and lasting care',
    type: 'Body Wash',
    category: 'body',
    price: 3000,
    gradient: 'linear-gradient(135deg,#e8f5e9,#c8e6c9)'
  },
  {
    id: '32',
    name: 'EOS Lip Balm',
    brand: 'EOS',
    description: 'Organic and smooth lip hydration',
    type: 'Lip Balm',
    category: 'lip',
    price: 1300,
    gradient: 'linear-gradient(135deg,#fff8e1,#ffecb3)'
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
  'Linstead'
];

document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let activeCategory = 'all';
    let lastFilterTime = 0;
    const DEBOUNCE_MS = 300;

    // --- Elements ---
    const productGrid = document.getElementById('product-grid');
    const giftGrid = document.getElementById('gift-grid');
    const deliveryAreasContainer = document.getElementById('delivery-areas');
    const categoryFilters = document.getElementById('category-filters');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const searchInput = document.getElementById('product-search');
    const searchClear = document.getElementById('search-clear');
    const emptyState = document.getElementById('empty-state');
    const productCount = document.getElementById('product-count');
    const resetFiltersBtn = document.getElementById('reset-filters-btn');
    const backToTop = document.getElementById('back-to-top');

    // --- Skeleton Loading ---
    function showSkeletons(count = 6) {
        productGrid.textContent = '';
        for (let i = 0; i < count; i++) {
            const card = document.createElement('div');
            card.className = 'skeleton-card';
            card.innerHTML = '<div class="skeleton-image"></div><div class="skeleton-body"><div class="skeleton-line w-60"></div><div class="skeleton-line h-lg w-80"></div><div class="skeleton-line w-full h-sm"></div><div class="skeleton-line w-40 h-sm"></div></div>';
            productGrid.appendChild(card);
        }
    }

    // --- Rendering Functions ---
    function renderProducts(category = 'all', query = '') {
        let filtered = category === 'all'
            ? PRODUCTS
            : PRODUCTS.filter(p => p.category === category);

        if (query) {
            const q = query.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.brand.toLowerCase().includes(q) ||
                p.type.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q)
            );
        }

        productGrid.textContent = '';

        if (filtered.length === 0) {
            productCount.textContent = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        productCount.textContent = 'Showing ' + filtered.length + ' product' + (filtered.length !== 1 ? 's' : '');

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card reveal';

            const imgDiv = document.createElement('div');
            imgDiv.className = 'product-image';
            imgDiv.style.background = p.gradient;

            if (p.badge) {
                const badge = document.createElement('span');
                const badgeClass = p.badgeColor === 'gold' ? 'badge-gold' : 'badge-primary';
                badge.className = 'badge ' + badgeClass;
                badge.textContent = p.badge;
                imgDiv.appendChild(badge);
            }

            const nameBg = document.createElement('span');
            nameBg.className = 'product-name-bg';
            nameBg.textContent = p.name;
            imgDiv.appendChild(nameBg);

            const price = document.createElement('div');
            price.className = 'price-tag';
            price.textContent = '$' + p.price.toLocaleString();
            imgDiv.appendChild(price);

            const info = document.createElement('div');
            info.className = 'product-info';

            const brand = document.createElement('div');
            brand.className = 'brand';
            brand.textContent = p.brand;
            info.appendChild(brand);

            const h3 = document.createElement('h3');
            h3.textContent = p.name;
            info.appendChild(h3);

            const desc = document.createElement('p');
            desc.textContent = p.description;
            info.appendChild(desc);

            const footer = document.createElement('div');
            footer.className = 'product-footer';

            const type = document.createElement('span');
            type.className = 'type-tag';
            type.textContent = p.type;
            footer.appendChild(type);

            const link = document.createElement('a');
            link.href = '#contact';
            link.className = 'enquire-link';
            link.textContent = 'Enquire ';
            const arrow = document.createElement('span');
            arrow.textContent = '→';
            link.appendChild(arrow);
            footer.appendChild(link);

            info.appendChild(footer);
            card.appendChild(imgDiv);
            card.appendChild(info);
            productGrid.appendChild(card);
        });

        observeElements();
    }

    function renderGiftSets() {
        giftGrid.textContent = '';
        GIFT_SETS.forEach(set => {
            const card = document.createElement('div');
            card.className = 'gift-card reveal';

            const imgDiv = document.createElement('div');
            imgDiv.className = 'gift-image';
            imgDiv.style.background = set.gradient;

            const info = document.createElement('div');
            info.className = 'gift-info';

            const tag = document.createElement('span');
            tag.className = 'gift-tag';
            tag.textContent = set.tag;
            info.appendChild(tag);

            const h3 = document.createElement('h3');
            h3.textContent = set.name;
            info.appendChild(h3);

            const p = document.createElement('p');
            p.textContent = set.items;
            info.appendChild(p);

            const link = document.createElement('a');
            link.href = '#contact';
            link.className = 'gift-link';
            link.textContent = 'Enquire about this set ';
            const arrow = document.createElement('span');
            arrow.textContent = '→';
            link.appendChild(arrow);
            info.appendChild(link);

            card.appendChild(imgDiv);
            card.appendChild(info);
            giftGrid.appendChild(card);
        });
    }

    function renderDeliveryAreas() {
        deliveryAreasContainer.textContent = '';
        DELIVERY_AREAS.forEach(area => {
            const item = document.createElement('div');
            item.className = 'area-item';

            const dot = document.createElement('div');
            dot.className = 'dot';
            item.appendChild(dot);

            const span = document.createElement('span');
            span.textContent = area;
            item.appendChild(span);

            deliveryAreasContainer.appendChild(item);
        });
    }

    // --- Interactions ---

    // Category Filtering with Debounce
    categoryFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        const now = Date.now();
        if (now - lastFilterTime < DEBOUNCE_MS) return;
        lastFilterTime = now;

        const category = btn.dataset.category;
        if (category === activeCategory) return;

        activeCategory = category;

        // Update UI
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        showSkeletons();
        setTimeout(() => renderProducts(category, searchInput.value.trim()), 200);
    });

    // Search with Debounce
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim();
        searchClear.style.display = query ? 'flex' : 'none';

        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            showSkeletons();
            setTimeout(() => renderProducts(activeCategory, query), 200);
        }, DEBOUNCE_MS);
    });

    // Clear Search
    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        searchInput.focus();
        showSkeletons();
        setTimeout(() => renderProducts(activeCategory, ''), 200);
    });

    // Reset Filters from Empty State
    resetFiltersBtn.addEventListener('click', () => {
        activeCategory = 'all';
        searchInput.value = '';
        searchClear.style.display = 'none';
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        const allBtn = document.querySelector('.filter-btn[data-category="all"]');
        if (allBtn) allBtn.classList.add('active');
        showSkeletons();
        setTimeout(() => renderProducts('all', ''), 200);
    });

    // Back to Top
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile Menu Toggle
    mobileMenuToggle.addEventListener('click', () => {
        const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        mobileMenuToggle.setAttribute('aria-expanded', !expanded);
        navLinks.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('active');
        }
    });

    // Intersection Observer for Scroll Reveal
    function observeElements() {
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });
    }

    // --- Initial Render ---
    showSkeletons();
    setTimeout(() => {
        renderProducts();
        renderGiftSets();
        renderDeliveryAreas();
    }, 300);
});
