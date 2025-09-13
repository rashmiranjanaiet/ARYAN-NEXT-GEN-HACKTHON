// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollAnimations();
    initFormHandlers();
    initIntersectionObserver();
    initMobileMenu();
    initParticleEffects();
    
    console.log('Smart Health Surveillance website initialized');
});

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('navMenu');
                mobileMenu.classList.remove('active');
            }
        });
    });
    
    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    }
}

// Scroll animations and effects
function initScrollAnimations() {
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Animate flowing arrows
    animateFlowingArrows();
    
    // Animate step tiles on scroll
    animateStepTiles();
    
    // Animate feature cards
    animateFeatureCards();
}

// Intersection Observer for animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Special handling for different animation types
                if (entry.target.classList.contains('flow-card')) {
                    animateFlowCard(entry.target);
                }
                
                if (entry.target.classList.contains('step-tile')) {
                    animateStepTile(entry.target);
                }
                
                if (entry.target.classList.contains('info-card')) {
                    animateInfoCard(entry.target);
                }
                
                if (entry.target.classList.contains('benefit-item')) {
                    animateBenefitItem(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToObserve = document.querySelectorAll([
        '.flow-card',
        '.step-tile',
        '.info-card',
        '.benefit-item',
        '.feature-card',
        '.contact-item',
        '.animate-on-scroll'
    ].join(','));
    
    elementsToObserve.forEach(el => observer.observe(el));
}

// Form handling
function initFormHandlers() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Button click handlers
    const getStartedBtn = document.getElementById('getStartedBtn');
    const exploreSolutionBtn = document.getElementById('exploreSolutionBtn');
    const tryDemoBtn = document.getElementById('tryDemoBtn');
    const partnerBtn = document.getElementById('partnerBtn');
    
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => scrollToSection('contact'));
    }
    
    if (exploreSolutionBtn) {
        exploreSolutionBtn.addEventListener('click', () => scrollToSection('solution'));
    }
    
    if (tryDemoBtn) {
        tryDemoBtn.addEventListener('click', () => {
            showNotification('Demo coming soon! Contact us for early access.');
        });
    }
    
    if (partnerBtn) {
        partnerBtn.addEventListener('click', () => scrollToSection('contact'));
    }
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Add loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        showNotification('Thank you for your message! We will get back to you soon.');
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : '#f56565'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Animation functions
function animateFlowingArrows() {
    const arrows = document.querySelectorAll('.flowing-arrow');
    arrows.forEach((arrow, index) => {
        arrow.style.animationDelay = `${index * 0.2}s`;
    });
}

function animateStepTiles() {
    const tiles = document.querySelectorAll('.step-tile');
    tiles.forEach((tile, index) => {
        tile.style.animationDelay = `${index * 0.15}s`;
    });
}

function animateFeatureCards() {
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

function animateFlowCard(card) {
    card.style.animation = 'float 6s ease-in-out infinite';
    card.style.animationDelay = `${Math.random() * 2}s`;
}

function animateStepTile(tile) {
    tile.style.animation = 'slideInUp 0.8s ease-out forwards';
}

function animateInfoCard(card) {
    card.style.animation = 'scaleIn 0.6s ease-out forwards';
}

function animateBenefitItem(item) {
    item.style.animation = 'fadeInUp 0.8s ease-out forwards';
}

// Particle effects initialization
function initParticleEffects() {
    createParticles('particles-bg', 50);
    createParticles('ctaParticles', 30);
}

function createParticles(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.3});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particle-float ${Math.random() * 10 + 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 10}s;
        `;
        container.appendChild(particle);
    }
}

// Initialize VanillaTilt for elements with data-tilt attribute
function initTiltEffects() {
    const tiltElements = document.querySelectorAll('[data-tilt]');
    tiltElements.forEach(element => {
        VanillaTilt.init(element, {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
            scale: 1.05
        });
    });
    
    // Initialize tilt cards
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        VanillaTilt.init(card, {
            max: 10,
            speed: 300,
            glare: true,
            "max-glare": 0.2
        });
    });
}

// Initialize tilt effects when VanillaTilt is loaded
if (typeof VanillaTilt !== 'undefined') {
    initTiltEffects();
} else {
    window.addEventListener('load', initTiltEffects);
}

// Performance optimization
function optimizePerformance() {
    // Debounce scroll events
    let scrollTimeout;
    const originalScrollHandler = window.onscroll;
    
    window.onscroll = function() {
        if (scrollTimeout) {
            cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = requestAnimationFrame(function() {
            if (originalScrollHandler) {
                originalScrollHandler();
            }
        });
    };
    
    // Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// Initialize performance optimizations
optimizePerformance();

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Service worker registration (if needed for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}