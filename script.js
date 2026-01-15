/**
 * Girl, Woman, Other - Literary Analysis Website
 * Interactive JavaScript functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // ========================================
    // Navigation Scroll Effect
    // ========================================
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // ========================================
    // Mobile Navigation Toggle
    // ========================================
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========================================
    // Smooth Scroll for Navigation Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(animateOnScroll, observerOptions);

    // Observe elements that should animate
    document.querySelectorAll('.analysis-card, .detail-item, .citation-list li').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(el);
    });

    // Add animation class style
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // ========================================
    // Staggered Animation for Cards
    // ========================================
    const cards = document.querySelectorAll('.analysis-card');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
    });

    const citations = document.querySelectorAll('.citation-list li');
    citations.forEach((citation, index) => {
        citation.style.transitionDelay = `${index * 0.1}s`;
    });

    // ========================================
    // Active Section Highlighting
    // ========================================
    const sections = document.querySelectorAll('section[id]');

    const highlightNavOnScroll = () => {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNavOnScroll);

    // ========================================
    // Parallax Effect for Hero
    // ========================================
    const heroBg = document.querySelector('.hero-bg');

    const parallaxEffect = () => {
        const scrolled = window.scrollY;
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    };

    window.addEventListener('scroll', parallaxEffect);

    // ========================================
    // Thesis Audio Player
    // ========================================
    const audioBtn = document.getElementById('thesis-audio-btn');
    const thesisAudio = document.getElementById('thesis-audio');

    if (audioBtn && thesisAudio) {
        audioBtn.addEventListener('click', () => {
            if (thesisAudio.paused) {
                thesisAudio.play();
                audioBtn.classList.add('playing');
                audioBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
            } else {
                thesisAudio.pause();
                audioBtn.classList.remove('playing');
                audioBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
            }
        });

        thesisAudio.addEventListener('ended', () => {
            audioBtn.classList.remove('playing');
            audioBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
        });
    }

    // ========================================
    // Conclusion Audio Player
    // ========================================
    const conclusionBtn = document.getElementById('conclusion-audio-btn');
    const conclusionAudio = document.getElementById('conclusion-audio');

    if (conclusionBtn && conclusionAudio) {
        conclusionBtn.addEventListener('click', () => {
            if (conclusionAudio.paused) {
                conclusionAudio.play();
                conclusionBtn.classList.add('playing');
                conclusionBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
            } else {
                conclusionAudio.pause();
                conclusionBtn.classList.remove('playing');
                conclusionBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
            }
        });

        conclusionAudio.addEventListener('ended', () => {
            conclusionBtn.classList.remove('playing');
            conclusionBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
        });
    }

    // ========================================
    // Keyboard Navigation
    // ========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    console.log('Girl, Woman, Other - Literary Analysis Website loaded successfully.');
});
