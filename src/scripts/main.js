document.addEventListener('DOMContentLoaded', () => {
    // Fade in body
    document.body.style.opacity = '1';

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-active');

                // Start counter if it's a stat number
                if (entry.target.classList.contains('stat-number')) {
                    startCounter(entry.target);
                }

                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const elementsToAnimate = document.querySelectorAll(
        '.card-modern, .stat-item, .two-col-grid .content, .two-col-grid .image, .stat-number'
    );

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        animateOnScroll.observe(el);
    });

    // Dynamic Style for Active Animation
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
      .animate-active {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    `;
    document.head.appendChild(styleSheet);
});

function startCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    let current = 0;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.innerText = target + "+";
            clearInterval(timer);
        } else {
            el.innerText = Math.ceil(current);
        }
    }, stepTime);
}
