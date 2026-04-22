/**
 * Budding Leaders - Shared JavaScript functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const contactForm = document.getElementById('contact-form');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // 1. Highlight Active Nav Link
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // 2. Sticky Header Scroll Effect
    const isHomePage = currentPath === 'index.html' || currentPath === '';
    
    const updateHeader = () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(12, 35, 64, 0.95)';
            header.style.padding = '0.5rem 0';
            header.style.backdropFilter = 'blur(10px)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        } else {
            // Only transparent at top of homepage
            if (isHomePage) {
                header.style.background = 'transparent';
                header.style.padding = '1.5rem 0';
                header.style.boxShadow = 'none';
            } else {
                header.style.background = 'rgba(12, 35, 64, 1)';
                header.style.padding = '0.5rem 0';
                header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            }
            header.style.backdropFilter = 'none';
        }
    };

    window.addEventListener('scroll', updateHeader);
    updateHeader(); // Initial call to set correct state on load

    // 3. Mobile Menu Toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 4. Form Submission Handling (Generic)
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending...';
            submitBtn.style.opacity = '0.7';

            // Simulate form submission
            setTimeout(() => {
                alert('Thank you for your inquiry. Our administration will contact you within 24-48 hours.');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
                submitBtn.style.opacity = '1';
            }, 1500);
        });
    }

    // 5. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing after reveal
                // revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});
