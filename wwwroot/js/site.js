// Page Transition System - Smooth Fade (no annoying blockers)
document.addEventListener('DOMContentLoaded', function() {
    // Create subtle fade overlay
    const overlay = document.createElement('div');
    overlay.className = 'page-fade-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:#fff;pointer-events:none;z-index:99999;opacity:0;transition:opacity 300ms ease;';
    document.body.appendChild(overlay);

    // Subtle entrance fade
    requestAnimationFrame(() => {
        overlay.style.opacity = '0.6';
        setTimeout(() => { overlay.style.opacity = '0'; }, 50);
    });

    // Smooth transitions for INTERNAL links only (skip external/mailto/tel)
    document.querySelectorAll('a[href^="/"], a[href^="./"], a[href^="../"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;

            e.preventDefault();
            overlay.style.opacity = '0.4';
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });

    // Intersection Observer for scroll reveals
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .img-reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Navbar scroll behavior
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar-mono');
    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 100) {
                navbar.style.boxShadow = currentScroll > lastScroll 
                    ? '0 1px 0 rgba(0,0,0,0.1)' 
                    : 'none';
            } else {
                navbar.style.boxShadow = 'none';
            }
            lastScroll = currentScroll;
        });
    }

    // Form input animation helper
    document.querySelectorAll('.form-group-mono input, .form-group-mono textarea').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Car card click ripple effect
    document.querySelectorAll('.car-card-mono').forEach(card => {
        card.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 0;
                height: 0;
                border-radius: 50%;
                background: rgba(0,0,0,0.1);
                transform: translate(-50%, -50%);
                pointer-events: none;
                animation: ripple 0.6s ease-out;
                left: ${x}px;
                top: ${y}px;
            `;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Ripple animation keyframes (injected via JS)
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            width: 400px;
            height: 400px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

