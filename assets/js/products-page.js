/**
 * Products Page JavaScript
 * Premium products display with filtering and modal
 */

// ==================== PRODUCTS DATA ====================
const productsData = [
    {
        id: 1,
        name: "Classic Cappuccino",
        category: "Hot Coffee",
        description: "Rich espresso topped with velvety steamed milk and a light foam crown. A timeless Italian classic.",
        price: 5.45,
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
        badge: "hot",
        type: "Hot Beverage",
        origin: "Italian Blend",
        roast: "Medium Roast",
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        name: "Vanilla Chai Latte",
        category: "Specialty",
        description: "Aromatic chai spices blended with vanilla and creamy steamed milk. Perfect harmony of sweet and spicy.",
        price: 5.89,
        image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400",
        badge: "special",
        type: "Hot Beverage",
        origin: "Indian Spice Blend",
        roast: "N/A",
        rating: 4.7,
        reviews: 95
    },
    {
        id: 3,
        name: "Caramel Macchiato",
        category: "Hot Coffee",
        description: "Espresso marked with vanilla syrup and caramel drizzle, finished with steamed milk foam.",
        price: 5.65,
        image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
        badge: "hot",
        type: "Hot Beverage",
        origin: "House Blend",
        roast: "Dark Roast",
        rating: 4.6,
        reviews: 142
    },
    {
        id: 4,
        name: "Iced Americano",
        category: "Cold Coffee",
        description: "Refreshing espresso shots over ice with cold water. Bold, smooth, and perfect for warm days.",
        price: 5.55,
        image: "https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=400",
        badge: "cold",
        type: "Cold Beverage",
        origin: "Colombian Beans",
        roast: "Medium Roast",
        rating: 4.4,
        reviews: 87
    },
    {
        id: 5,
        name: "Double Espresso",
        category: "Hot Coffee",
        description: "Two shots of pure, concentrated coffee. Bold flavor with a golden crema. For true coffee enthusiasts.",
        price: 5.45,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400",
        badge: "hot",
        type: "Hot Beverage",
        origin: "Ethiopian Beans",
        roast: "Dark Roast",
        rating: 4.8,
        reviews: 203
    },
    {
        id: 6,
        name: "Mocha Frappuccino",
        category: "Cold Coffee",
        description: "Blended coffee with chocolate, milk, and ice. Topped with whipped cream and chocolate drizzle.",
        price: 6.25,
        image: "https://img.freepik.com/free-photo/glass-foamy-cold-coffee-with-whipped-cream-chocolate-wooden-plate_114579-90914.jpg?semt=ais_hybrid&w=740&q=80",
        badge: "cold",
        type: "Cold Beverage",
        origin: "House Blend",
        roast: "Medium Roast",
        rating: 4.9,
        reviews: 176
    },
    {
        id: 7,
        name: "Flat White",
        category: "Hot Coffee",
        description: "Silky microfoam poured over a double ristretto. Australian café favorite with a smooth finish.",
        price: 5.75,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
        badge: "special",
        type: "Hot Beverage",
        origin: "Australian Style",
        roast: "Medium Roast",
        rating: 4.5,
        reviews: 89
    },
    {
        id: 8,
        name: "Cold Brew Coffee",
        category: "Cold Coffee",
        description: "Slowly steeped for 20 hours. Smooth, naturally sweet with low acidity. Served over ice.",
        price: 5.95,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
        badge: "cold",
        type: "Cold Beverage",
        origin: "Single Origin",
        roast: "Light Roast",
        rating: 4.7,
        reviews: 134
    },
    {
        id: 9,
        name: "Pumpkin Spice Latte",
        category: "Specialty",
        description: "Seasonal favorite with espresso, steamed milk, pumpkin spice blend, and whipped cream.",
        price: 6.45,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
        badge: "special",
        type: "Hot Beverage",
        origin: "Seasonal Blend",
        roast: "Medium Roast",
        rating: 4.8,
        reviews: 267
    },
    {
        id: 10,
        name: "Affogato",
        category: "Specialty",
        description: "Vanilla gelato drowned in hot espresso. Italian dessert-coffee perfection.",
        price: 6.95,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400",
        badge: "special",
        type: "Dessert Coffee",
        origin: "Italian Tradition",
        roast: "Dark Roast",
        rating: 4.9,
        reviews: 156
    },
    {
        id: 11,
        name: "Nitro Cold Brew",
        category: "Cold Coffee",
        description: "Cold brew infused with nitrogen for a creamy texture and cascading effect. No dairy needed.",
        price: 6.75,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
        badge: "special",
        type: "Cold Beverage",
        origin: "Premium Blend",
        roast: "Dark Roast",
        rating: 4.8,
        reviews: 198
    },
    {
        id: 12,
        name: "Matcha Latte",
        category: "Specialty",
        description: "Premium ceremonial grade matcha whisked with steamed milk. Antioxidant-rich and energizing.",
        price: 6.25,
        image: "https://img.freepik.com/free-photo/refreshing-matcha-latte-with-ice-cubes_23-2152017352.jpg?semt=ais_hybrid&w=740&q=80",
        badge: "special",
        type: "Hot Beverage",
        origin: "Japanese Matcha",
        roast: "N/A",
        rating: 4.6,
        reviews: 112
    }
];

// ==================== STATE MANAGEMENT ====================
let currentFilter = 'all';
let favoriteProducts = JSON.parse(localStorage.getItem('favoriteProducts')) || [];

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(productsData);
    initializeFilters();
    initializeSearch();
    initializeModal();
});

// ==================== RENDER PRODUCTS ====================
function renderProducts(products) {
    const container = document.getElementById('productsContainer');
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="fas fa-coffee"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or search terms</p>
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="col-lg-4 col-md-6 product-item" data-category="${product.badge}">
            <div class="product-card-premium" onclick="openProductModal(${product.id})">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-image-premium">
                    <span class="product-badge ${product.badge}">${product.badge}</span>
                    <div class="product-favorite ${isFavorite(product.id) ? 'active' : ''}" 
                         onclick="event.stopPropagation(); toggleFavorite(${product.id})">
                        <i class="${isFavorite(product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </div>
                </div>
                <div class="product-info-premium">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name-premium">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-rating">
                        ${generateStars(product.rating)}
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-price-premium">$${product.price.toFixed(2)}</div>
                        <button class="btn-quick-view" onclick="event.stopPropagation(); openProductModal(${product.id})">
                            View Details <i class="fas fa-arrow-right ms-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ==================== FILTER FUNCTIONALITY ====================
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            currentFilter = this.getAttribute('data-filter');
            filterProducts();
        });
    });
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    let filtered = productsData;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(product => product.badge === currentFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    renderProducts(filtered);
}

// ==================== SEARCH FUNCTIONALITY ====================
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function() {
        filterProducts();
    });
}

// ==================== MODAL FUNCTIONALITY ====================
function initializeModal() {
    const modal = document.getElementById('productModal');
    
    // Size selector
    const sizeButtons = document.querySelectorAll('.size-btn');
    sizeButtons.forEach(button => {
        button.addEventListener('click', function() {
            sizeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            updateModalPrice();
        });
    });
    
    // Add to cart button
    const addToCartBtn = document.querySelector('.btn-add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const productName = document.getElementById('modalProductName').textContent;
            const quantity = document.getElementById('quantity').value;
            showNotification(`${quantity}x ${productName} added to cart!`, 'success');
        });
    }
}

function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    // Update modal content
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductImage').alt = product.name;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalType').textContent = product.type;
    document.getElementById('modalOrigin').textContent = product.origin;
    document.getElementById('modalRoast').textContent = product.roast;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalBadge').textContent = product.badge;
    document.getElementById('modalBadge').className = `modal-badge ${product.badge}`;
    
    // Reset quantity and size
    document.getElementById('quantity').value = 1;
    document.querySelectorAll('.size-btn').forEach((btn, index) => {
        btn.classList.toggle('active', index === 0);
    });
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

function updateModalPrice() {
    const basePrice = parseFloat(document.getElementById('modalPrice').textContent.replace('$', ''));
    const activeSize = document.querySelector('.size-btn.active').getAttribute('data-size');
    
    let multiplier = 1;
    if (activeSize === 'medium') multiplier = 1.2;
    if (activeSize === 'large') multiplier = 1.5;
    
    const newPrice = basePrice * multiplier;
    document.getElementById('modalPrice').textContent = `$${newPrice.toFixed(2)}`;
}

// ==================== QUANTITY FUNCTIONS ====================
function increaseQty() {
    const qtyInput = document.getElementById('quantity');
    qtyInput.value = parseInt(qtyInput.value) + 1;
}

function decreaseQty() {
    const qtyInput = document.getElementById('quantity');
    if (parseInt(qtyInput.value) > 1) {
        qtyInput.value = parseInt(qtyInput.value) - 1;
    }
}

// ==================== FAVORITE FUNCTIONALITY ====================
function isFavorite(productId) {
    return favoriteProducts.includes(productId);
}

function toggleFavorite(productId) {
    const index = favoriteProducts.indexOf(productId);
    
    if (index > -1) {
        favoriteProducts.splice(index, 1);
        showNotification('Removed from favorites', 'info');
    } else {
        favoriteProducts.push(productId);
        showNotification('Added to favorites', 'success');
    }
    
    localStorage.setItem('favoriteProducts', JSON.stringify(favoriteProducts));
    
    // Update UI
    const favoriteBtn = document.querySelector(`[onclick="event.stopPropagation(); toggleFavorite(${productId})"]`);
    if (favoriteBtn) {
        const icon = favoriteBtn.querySelector('i');
        if (isFavorite(productId)) {
            favoriteBtn.classList.add('active');
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            favoriteBtn.classList.remove('active');
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    }
}

// ==================== UTILITY FUNCTIONS ====================
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
        ${message}
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 30px;
            padding: 1rem 2rem;
            background: white;
            border-radius: 50px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease;
            display: flex;
            align-items: center;
            font-weight: 500;
        }
        .notification-success {
            border-left: 4px solid #28a745;
            color: #28a745;
        }
        .notification-info {
            border-left: 4px solid #17a2b8;
            color: #17a2b8;
        }
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== NEWSLETTER FORM ====================
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            showNotification(`Thanks for subscribing with ${email}!`, 'success');
            this.reset();
        });
    }
});

// ==================== SMOOTH SCROLL ====================
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
            window.scrollTo({
                top: target.offsetTop - navbarHeight,
                behavior: 'smooth'
            });
        }
    }
});

console.log('%c☕ Products Page Loaded Successfully!', 'color: #6F4E37; font-size: 16px; font-weight: bold;');