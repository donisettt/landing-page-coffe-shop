/**
 * Main JavaScript File
 * Load all components and initialize functionality
 */

// ==================== COMPONENT LOADER ====================
function loadComponent(componentId, componentFile) {
    fetch(`components/${componentFile}`)
        .then(response => response.text())
        .then(data => {
            document.getElementById(componentId).innerHTML = data;
            
            // Initialize specific functionality after component loads
            if (componentId === 'hero-component') {
                initCounterAnimation();
            }
        })
        .catch(error => console.error(`Error loading ${componentFile}:`, error));
}

// Load all components
document.addEventListener('DOMContentLoaded', function() {
    loadComponent('hero-component', 'hero.html');
    loadComponent('services-component', 'services.html');
    loadComponent('products-component', 'products-section.html');
    loadComponent('testimonials-component', 'testimonials.html');
    loadComponent('footer-component', 'footer.html');
    
    // Initialize other functionality
    initSmoothScroll();
});

// ==================== COUNTER ANIMATION ====================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    let count = 0;
    const speed = 2000; // Total animation time in ms
    const increment = target / speed * 10;

    const updateCount = () => {
        count += increment;
        if (count < target) {
            element.textContent = Math.ceil(count) + '+';
            setTimeout(updateCount, 10);
        } else {
            element.textContent = target + '+';
        }
    };

    updateCount();
}

function initCounterAnimation() {
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    if (counter.textContent === '0') {
                        animateCounter(counter);
                    }
                });
            }
        });
    }, observerOptions);

    // Wait for stats box to be loaded
    const checkStatsBox = setInterval(() => {
        const statsBox = document.querySelector('.stats-box');
        if (statsBox) {
            observer.observe(statsBox);
            clearInterval(checkStatsBox);
        }
    }, 100);
}

// ==================== SMOOTH SCROLLING ====================
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.addEventListener('click', function(e) {
        const anchor = e.target.closest('a[href^="#"]');
        if (anchor) {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        }
    });
}

// ==================== SCROLL REVEAL ANIMATION ====================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.service-card, .product-card, .testimonial-card');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        revealObserver.observe(element);
    });
}

// Initialize scroll reveal after a delay to ensure components are loaded
setTimeout(initScrollReveal, 500);

// ==================== BACK TO TOP BUTTON ====================
function initBackToTop() {
    // Create back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--primary-brown);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        .back-to-top:hover {
            background: var(--dark-text);
            transform: translateY(-5px);
        }
    `;
    document.head.appendChild(style);

    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize back to top button
initBackToTop();

// ==================== UTILITY FUNCTIONS ====================

// Format currency
function formatCurrency(amount) {
    return `$ ${parseFloat(amount).toFixed(2)}`;
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show notification (can be used for cart, orders, etc.)
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 30px;
            padding: 1rem 2rem;
            background: white;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        }
        .notification-success {
            border-left: 4px solid #28a745;
        }
        .notification-error {
            border-left: 4px solid #dc3545;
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

// Example: Add to cart functionality (you can customize this)
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-buy') || e.target.closest('.btn-buy')) {
        e.preventDefault();
        const productCard = e.target.closest('.product-card');
        const productName = productCard?.querySelector('.product-name')?.textContent || 'Product';
        showNotification(`${productName} added to cart!`, 'success');
    }
});

// Console log for debugging
console.log('%c🎉 Coffee Shop Website Loaded Successfully! ☕', 'color: #6F4E37; font-size: 16px; font-weight: bold;');
console.log('%cDeveloped with ❤️', 'color: #A0826D; font-size: 12px;');