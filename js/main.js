// Initialize Lucide icons if not already done in HTML
if (window.lucide) {
    lucide.createIcons();
}

// Mobile Menu Toggle (Simplified for now)
const setupMobileMenu = () => {
    // We can add a hamburger icon and logic here if needed
};

// Scroll Reveal Animation (Simple version)
const revealOnScroll = () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.card, .hero-content, .hero-image');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
};

// Search Redirection
const setupSearch = () => {
    const searchBtn = document.querySelector('.search-box button');
    const serviceInput = document.querySelector('.search-box input[type="text"]:first-child');
    const locationInput = document.querySelector('.search-box input[type="text"]:last-child');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const service = serviceInput.value || '';
            const location = locationInput.value || '';
            window.location.href = `workers.html?service=${encodeURIComponent(service)}&location=${encodeURIComponent(location)}`;
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    revealOnScroll();
    setupSearch();
});
