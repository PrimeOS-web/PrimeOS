/**
 * PrimeOS - JavaScript Principal
 * Estilo Microsoft - Multi-página
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initAccordions();
    initScrollAnimations();
});

/**
 * Mobile menu toggle
 */
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (!mobileBtn || !navLinks) return;

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const isOpen = navLinks.classList.contains('active');
        mobileBtn.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

/**
 * Accordion functionality (Microsoft-style expand/collapse)
 */
function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.ms-accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Subtle fade-in animations on scroll
 */
function initScrollAnimations() {
    const elements = document.querySelectorAll('.ms-section, .ms-download-card, .ms-contact-card, .ms-stat, .ms-architecture');

    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('ms-fadein', 'active');
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -30px 0px'
    });

    elements.forEach(el => {
        observer.observe(el);
    });
}
