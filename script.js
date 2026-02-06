/* ============================================
   MOUNI KAVLANI - PURE SOUL PORTFOLIO
   JavaScript - Animations & Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initParticles();
    initNavigation();
    initTypewriter();
    initScrollAnimations();
    initSkillAnimations();
    initContactForm();
    initSmoothScroll();
    initParallax();
    initMedicalEffects();
});

/* ─────────────────────────────────────────────
   FLOATING PARTICLES
   ───────────────────────────────────────────── */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Random position
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100 + 100}%`;

    // Random size
    const size = Math.random() * 6 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Random animation duration and delay
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 10;

    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    container.appendChild(particle);

    // Recreate particle after animation ends
    particle.addEventListener('animationend', () => {
        particle.remove();
        createParticle(container);
    });
}

/* ─────────────────────────────────────────────
   NAVIGATION
   ───────────────────────────────────────────── */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navToggle?.classList.remove('active');
            navLinks?.classList.remove('active');
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Active section highlighting
    const sections = document.querySelectorAll('section[id]');

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -70% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                updateActiveNav(id);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

function updateActiveNav(sectionId) {
    const links = document.querySelectorAll('.nav-link');

    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

/* ─────────────────────────────────────────────
   TYPEWRITER EFFECT
   ───────────────────────────────────────────── */
function initTypewriter() {
    const typewriter = document.getElementById('typewriter');
    if (!typewriter) return;

    const phrases = [
        'Future Healer',
        'AIIMS Jodhpur',
        'Pure Heart, Brilliant Mind',
        'Compassionate Soul',
        'Medical Student',
        'Aspiring Cardiologist'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typewriter.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriter.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            // Pause at the end of phrase
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing after a delay
    setTimeout(type, 1500);
}

/* ─────────────────────────────────────────────
   SCROLL ANIMATIONS (AOS-like)
   ───────────────────────────────────────────── */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;

                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);

                // Optional: unobserve after animation
                // animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
}

/* ─────────────────────────────────────────────
   SKILL BAR ANIMATIONS
   ───────────────────────────────────────────── */
function initSkillAnimations() {
    const skillCategories = document.querySelectorAll('.skill-category');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');

                progressBars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.classList.add('animate');
                    }, index * 150);
                });

                skillObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    skillCategories.forEach(category => {
        skillObserver.observe(category);
    });
}

/* ─────────────────────────────────────────────
   CONTACT FORM
   ───────────────────────────────────────────── */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('.submit-btn');
        const originalContent = submitBtn.innerHTML;

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual submission logic)
        await simulateSubmission();

        // Show success state
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = `
            <span class="btn-text">Message Sent!</span>
            <span class="btn-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
            </span>
        `;
        submitBtn.style.background = 'linear-gradient(135deg, #2d8b8b 0%, #1a6b6b 100%)';

        // Reset form
        form.reset();

        // Reset button after delay
        setTimeout(() => {
            submitBtn.innerHTML = originalContent;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    });
}

function simulateSubmission() {
    return new Promise(resolve => setTimeout(resolve, 1500));
}

/* ─────────────────────────────────────────────
   SMOOTH SCROLL
   ───────────────────────────────────────────── */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ─────────────────────────────────────────────
   PARALLAX EFFECTS (Optional enhancement)
   ───────────────────────────────────────────── */
function initParallax() {
    const heroImage = document.querySelector('.hero-image-container');
    const floatingElements = document.querySelectorAll('.float-element');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        if (heroImage && scrolled < window.innerHeight) {
            const speed = 0.3;
            heroImage.style.transform = `translateY(${scrolled * speed}px)`;
        }

        floatingElements.forEach((el, index) => {
            const speed = 0.1 + (index * 0.05);
            el.style.transform = `translate(
                var(--x), 
                calc(var(--y) + ${scrolled * speed}px)
            )`;
        });
    });
}

/* ─────────────────────────────────────────────
   UTILITY FUNCTIONS
   ───────────────────────────────────────────── */
function debounce(func, wait = 100) {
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

function throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* ─────────────────────────────────────────────
   MEDICAL-THEMED EFFECTS
   ───────────────────────────────────────────── */
function initMedicalEffects() {
    // Animate ECG line path
    const ecgPath = document.querySelector('.ecg-path');
    if (ecgPath) {
        // ECG animation already handled by CSS, but we can add interactivity
        window.addEventListener('scroll', throttle(() => {
            const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
            const strokeOffset = 1000 - (scrollPercent * 2000);
            ecgPath.style.strokeDashoffset = strokeOffset;
        }, 50));
    }

    // Quality badges pulse on hover
    const qualityBadges = document.querySelectorAll('.quality-badge');
    qualityBadges.forEach(badge => {
        badge.addEventListener('mouseenter', () => {
            badge.style.transform = 'scale(1.1)';
        });
        badge.addEventListener('mouseleave', () => {
            badge.style.transform = 'scale(1)';
        });
    });
}

/* ─────────────────────────────────────────────
   EASTER EGG - Console Message
   ───────────────────────────────────────────── */
console.log(`
%c💫 Pure Soul - Mouni Kavlani 💫
%c
A brilliant mind with a heart that beats for healing.
Beautiful, compassionate, and extraordinary in every way.

This portfolio was crafted with immense love and admiration
for someone truly special — a future healer who will 
touch countless lives with her grace, intelligence, and care.

%c"She shines not just with academic brilliance,
but with a warmth that makes the world better." %c

Made with 🩺 and ❤️
`,
    'color: #4a90a4; font-size: 20px; font-weight: bold; text-shadow: 0 2px 4px rgba(74,144,164,0.3);',
    'color: #b76e79; font-size: 13px; line-height: 1.6;',
    'color: #2d8b8b; font-size: 12px; font-style: italic;',
    'color: #5d9b7c; font-size: 11px;'
);
