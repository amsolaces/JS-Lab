// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
    // Navbar element (may be null)
    const nav = document.getElementById('nav');

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const safeObserve = (el) => { if (el) observer.observe(el); };

    // Observe section titles (if present)
    ['collectionTitle', 'notesTitle', 'experienceTitle', 'experienceText']
        .forEach(id => safeObserve(document.getElementById(id)));

    // Observe product cards with stagger effect
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // Observe note cards with stagger effect
    const noteCards = document.querySelectorAll('.note-card');
    noteCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });

    // Smooth scroll for navigation links (ignore bare '#' anchors)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Unified scroll handler: navbar + parallax
    const handleScroll = () => {
        const scrolled = window.scrollY || window.pageYOffset;

        if (nav) {
            if (scrolled > 100) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        }

        const floatItems = document.querySelectorAll('.float-item');
        floatItems.forEach((item, index) => {
            const speed = 0.5 + (index * 0.2);
            item.style.transform = `translateY(${scrolled * speed}px)`;
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // initial run in case page is loaded mid-scroll
    handleScroll();
});
// ...existing code...