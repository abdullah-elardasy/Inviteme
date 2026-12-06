/* ========================================
   INVITEME - MOBILE-FIRST LANDING PAGE
   Lightweight Vanilla JavaScript
   ======================================== */

// ========== WAIT FOR DOM TO LOAD ==========
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== MOBILE MENU TOGGLE ==========
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            
            // Change icon
            const icon = this.querySelector('svg path');
            if (mobileMenu.classList.contains('active')) {
                icon.setAttribute('d', 'M18 6L6 18M6 6l12 12');
            } else {
                icon.setAttribute('d', 'M3 12h18M3 6h18M3 18h18');
            }
        });
        
        // Close menu when clicking on links
        const menuLinks = document.querySelectorAll('.menu-link');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                const icon = menuToggle.querySelector('svg path');
                icon.setAttribute('d', 'M3 12h18M3 6h18M3 18h18');
            });
        });
    }
    
    // ========== SMOOTH SCROLLING ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#' || !targetId) {
                e.preventDefault();
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    const icon = menuToggle.querySelector('svg path');
                    icon.setAttribute('d', 'M3 12h18M3 6h18M3 18h18');
                }
                
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========== THEME FILTER ==========
    const filterPills = document.querySelectorAll('.pill');
    const themeCards = document.querySelectorAll('.theme-card');
    const themeFeatured = document.querySelector('.theme-featured');
    
    if (filterPills.length > 0) {
        filterPills.forEach(pill => {
            pill.addEventListener('click', function() {
                // Remove active class from all pills
                filterPills.forEach(p => p.classList.remove('active'));
                
                // Add active class to clicked pill
                this.classList.add('active');
                
                // Get filter category
                const category = this.getAttribute('data-category');
                
                // Filter themes
                filterThemes(category);
            });
        });
    }
    
    function filterThemes(category) {
        // Filter featured theme
        if (themeFeatured) {
            const featuredCategory = themeFeatured.getAttribute('data-category');
            if (category === 'semua' || featuredCategory === category) {
                themeFeatured.classList.remove('hidden');
                themeFeatured.style.animation = 'fadeIn 0.6s ease';
            } else {
                themeFeatured.classList.add('hidden');
            }
        }
        
        // Filter theme cards
        themeCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'semua' || cardCategory === category) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeIn 0.6s ease';
            } else {
                card.classList.add('hidden');
            }
        });
    }
    
    // ========== SCROLL ANIMATIONS ==========
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // ========== HEADER SHADOW ON SCROLL ==========
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 10) {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        } else {
            header.style.boxShadow = 'none';
        }
    });
    
    // ========== PERFORMANCE MONITORING ==========
    window.addEventListener('load', function() {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
        console.log(`⚡ Page loaded in ${loadTime}ms`);
    });
    
    // ========== CONSOLE BRANDING ==========
    console.log('%c💍 Inviteme', 'color: #6B1D2F; font-size: 20px; font-weight: bold;');
    console.log('%c✨ Undangan Digital Website', 'color: #C5A059; font-size: 14px;');
    console.log('%c🚀 inviteme.my.id', 'color: #666; font-size: 12px;');
    
});

// ========== UTILITY FUNCTIONS ==========

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
