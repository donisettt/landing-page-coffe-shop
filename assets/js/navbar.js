/**
 * Navbar Component Loader and Functionality
 * Load navbar component and handle scroll effects
 */

// Load Navbar Component
function loadNavbar() {
    fetch('components/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar-component').innerHTML = data;
            initNavbarScroll();
        })
        .catch(error => console.error('Error loading navbar:', error));
}

// Initialize Navbar Scroll Effect
function initNavbarScroll() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', loadNavbar);