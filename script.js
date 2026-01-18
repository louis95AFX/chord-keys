document.addEventListener('DOMContentLoaded', () => {
    const heroText = document.querySelector('.hero-content h1');
    
    // Simple entry animation for Hero
    setTimeout(() => {
        heroText.style.opacity = '1';
        heroText.style.transform = 'translateY(0)';
        heroText.style.transition = '1.5s ease-out';
    }, 500);

    // Smooth Scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button');
        btn.innerText = "PROCESSING...";
        btn.style.opacity = "0.7";
        btn.disabled = true;

        // In a real scenario, you'd send data to a server here.
        // For now, we simulate a small delay for a "premium" feel.
        setTimeout(() => {
            window.location.href = "success.html";
        }, 1200);
    });
}
// Scroll-triggered animations for gallery items
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.gallery-item').forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    item.style.transition = "all 0.8s ease-out";
    observer.observe(item);
});
// Auto-close mobile menu on link click
const navLinks = document.querySelectorAll('.nav-links a');
const navCheck = document.getElementById('nav-check');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navCheck.checked = false;
    });
});