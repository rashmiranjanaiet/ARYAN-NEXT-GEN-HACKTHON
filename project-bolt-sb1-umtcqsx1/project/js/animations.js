// Advanced animation handlers and effects
class AnimationController {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupCustomAnimations();
        this.setupInteractiveElements();
        this.setupScrollTriggers();
        this.setupHoverEffects();
    }
    
    // Custom animations setup
    setupCustomAnimations() {
        this.animateCounters();
        this.animateProgressBars();
        this.setupTypewriterEffect();
        this.setupMorphingShapes();
    }
    
    // Interactive element animations
    setupInteractiveElements() {
        this.setupButtonAnimations();
        this.setupCardInteractions();
        this.setupIconAnimations();
        this.setupFormAnimations();
    }
    
    // Button animation effects
    setupButtonAnimations() {
        const buttons = document.querySelectorAll('.cta-button');
        
        buttons.forEach(button => {
            // Ripple effect
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: rippleEffect 0.6s ease-out;
                    pointer-events: none;
                `;
                
                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);
                
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.parentNode.removeChild(ripple);
                    }
                }, 600);
            });
            
            // 3D hover effect
            button.addEventListener('mouseenter', (e) => {
                button.style.transform = 'translateY(-3px) scale(1.05)';
            });
            
            button.addEventListener('mouseleave', (e) => {
                button.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    // Card interaction animations
    setupCardInteractions() {
        const cards = document.querySelectorAll('.info-card, .flow-card, .benefit-item');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.animateCard(card, 'enter');
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.animateCard(card, 'leave');
            });
            
            // Touch support for mobile
            card.addEventListener('touchstart', (e) => {
                this.animateCard(card, 'enter');
            });
            
            card.addEventListener('touchend', (e) => {
                setTimeout(() => {
                    this.animateCard(card, 'leave');
                }, 150);
            });
        });
    }
    
    animateCard(card, action) {
        if (action === 'enter') {
            card.style.transform = 'translateY(-10px) rotateX(5deg)';
            card.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)';
            
            // Animate card content
            const icon = card.querySelector('.card-icon, .info-icon, .benefit-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        } else {
            card.style.transform = 'translateY(0) rotateX(0deg)';
            card.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
            
            const icon = card.querySelector('.card-icon, .info-icon, .benefit-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        }
    }
    
    // Icon animation effects
    setupIconAnimations() {
        const rotatingIcons = document.querySelectorAll('.rotating-icon');
        
        rotatingIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.animation = 'rotate360 1s ease-in-out';
            });
            
            icon.addEventListener('animationend', () => {
                icon.style.animation = '';
            });
        });
        
        // Bounce animation for specific icons
        const bounceIcons = document.querySelectorAll('.bounce-icon');
        bounceIcons.forEach(icon => {
            icon.addEventListener('click', () => {
                const iconElement = icon.querySelector('.stat-icon, .benefit-icon');
                if (iconElement) {
                    iconElement.style.animation = 'bounce 0.6s ease-in-out';
                    setTimeout(() => {
                        iconElement.style.animation = '';
                    }, 600);
                }
            });
        });
    }
    
    // Form animation effects
    setupFormAnimations() {
        const formInputs = document.querySelectorAll('input, textarea');
        
        formInputs.forEach(input => {
            input.addEventListener('focus', (e) => {
                e.target.style.transform = 'scale(1.02)';
                e.target.style.boxShadow = '0 0 0 3px rgba(66, 153, 225, 0.1)';
            });
            
            input.addEventListener('blur', (e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '';
            });
            
            // Floating label effect
            const label = input.previousElementSibling;
            if (label && label.tagName === 'LABEL') {
                input.addEventListener('input', (e) => {
                    if (e.target.value) {
                        label.style.transform = 'translateY(-25px) scale(0.8)';
                        label.style.color = '#4299e1';
                    } else {
                        label.style.transform = 'translateY(0) scale(1)';
                        label.style.color = '';
                    }
                });
            }
        });
    }
    
    // Counter animation
    animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        counters.forEach(counter => observer.observe(counter));
    }
    
    animateCounter(element) {
        const target = parseFloat(element.textContent.replace(/[^\d.]/g, ''));
        const duration = 2000;
        const start = performance.now();
        const suffix = element.textContent.replace(/[\d.]/g, '');
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = target * this.easeOutCubic(progress);
            element.textContent = Math.floor(current) + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    // Easing function
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    // Progress bar animations
    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progress = entry.target.dataset.progress || 100;
                    entry.target.style.width = progress + '%';
                    observer.unobserve(entry.target);
                }
            });
        });
        
        progressBars.forEach(bar => observer.observe(bar));
    }
    
    // Typewriter effect
    setupTypewriterEffect() {
        const typewriterElements = document.querySelectorAll('.typewriter');
        
        typewriterElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.typeWriter(element, text, 50);
                        observer.unobserve(element);
                    }
                });
            });
            
            observer.observe(element);
        });
    }
    
    typeWriter(element, text, speed) {
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }
    
    // Morphing shapes
    setupMorphingShapes() {
        const morphShapes = document.querySelectorAll('.morph-shape');
        
        morphShapes.forEach(shape => {
            shape.style.animation = 'morphing 8s ease-in-out infinite';
            shape.style.animationDelay = Math.random() * 4 + 's';
        });
    }
    
    // Scroll trigger animations
    setupScrollTriggers() {
        const triggers = document.querySelectorAll('[data-scroll-trigger]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animation = entry.target.dataset.scrollTrigger;
                    this.triggerScrollAnimation(entry.target, animation);
                }
            });
        });
        
        triggers.forEach(trigger => observer.observe(trigger));
    }
    
    triggerScrollAnimation(element, animation) {
        switch (animation) {
            case 'slideInLeft':
                element.style.animation = 'slideInLeft 0.8s ease-out forwards';
                break;
            case 'slideInRight':
                element.style.animation = 'slideInRight 0.8s ease-out forwards';
                break;
            case 'fadeInUp':
                element.style.animation = 'fadeInUp 0.8s ease-out forwards';
                break;
            case 'scaleIn':
                element.style.animation = 'scaleIn 0.6s ease-out forwards';
                break;
            case 'rotateIn':
                element.style.animation = 'rotateIn 0.8s ease-out forwards';
                break;
        }
    }
    
    // Hover effects setup
    setupHoverEffects() {
        this.setupGlowEffects();
        this.setupTiltEffects();
        this.setupMagneticEffects();
    }
    
    setupGlowEffects() {
        const glowElements = document.querySelectorAll('.glow-effect');
        
        glowElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.textShadow = '0 0 20px currentColor';
                element.style.boxShadow = '0 0 30px rgba(66, 153, 225, 0.5)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.textShadow = '';
                element.style.boxShadow = '';
            });
        });
    }
    
    setupTiltEffects() {
        const tiltElements = document.querySelectorAll('.custom-tilt');
        
        tiltElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const tiltX = ((y - centerY) / centerY) * -10;
                const tiltY = ((x - centerX) / centerX) * 10;
                
                element.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.05, 1.05, 1.05)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            });
        });
    }
    
    setupMagneticEffects() {
        const magneticElements = document.querySelectorAll('.magnetic-effect');
        
        magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'translate(0, 0)';
            });
        });
    }
    
    // Parallax scrolling effects
    setupParallaxScrolling() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrollTop * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
    
    // Cursor trail effect
    setupCursorTrail() {
        const trail = [];
        const trailLength = 20;
        
        for (let i = 0; i < trailLength; i++) {
            const dot = document.createElement('div');
            dot.className = 'cursor-dot';
            dot.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: rgba(66, 153, 225, ${1 - i / trailLength});
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                transition: opacity 0.3s ease;
            `;
            document.body.appendChild(dot);
            trail.push(dot);
        }
        
        document.addEventListener('mousemove', (e) => {
            trail.forEach((dot, index) => {
                setTimeout(() => {
                    dot.style.left = e.clientX + 'px';
                    dot.style.top = e.clientY + 'px';
                }, index * 10);
            });
        });
    }
}

// CSS animations for ripple effect
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(1);
            opacity: 0;
        }
    }
    
    .cursor-dot {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    body:hover .cursor-dot {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// Initialize animation controller
const animationController = new AnimationController();

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/iamdustan/smoothscroll@master/src/smoothscroll.js';
    document.head.appendChild(script);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}