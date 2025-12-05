// ============================================
// NIRD - Interactive JavaScript
// Particle animation, smooth scrolling, and effects
// ============================================

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
    particles: {
        count: window.innerWidth < 768 ? 50 : 100,
        maxDistance: 150,
        speed: 0.5,
        size: 2,
        color: {
            r: 0,
            g: 247,
            b: 255,
            a: 0.8
        }
    },
    animations: {
        scrollRevealDelay: 100,
        loadingDuration: 1500
    }
};

// ============================================
// PARTICLE SYSTEM
// ============================================
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.animationFrame = null;
        
        this.init();
    }
    
    init() {
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = document.documentElement.scrollHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < CONFIG.particles.count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * CONFIG.particles.speed,
                vy: (Math.random() - 0.5) * CONFIG.particles.speed,
                size: Math.random() * CONFIG.particles.size + 1
            });
        }
    }
    
    drawParticle(particle) {
        const { r, g, b, a } = CONFIG.particles.color;
        
        // Draw particle
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;
        this.ctx.fill();
        
        // Add glow effect
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.5)`;
    }
    
    drawConnections(particle, index) {
        const { r, g, b } = CONFIG.particles.color;
        
        for (let i = index + 1; i < this.particles.length; i++) {
            const other = this.particles[i];
            const dx = particle.x - other.x;
            const dy = particle.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < CONFIG.particles.maxDistance) {
                const opacity = (1 - distance / CONFIG.particles.maxDistance) * 0.3;
                this.ctx.beginPath();
                this.ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
                this.ctx.lineWidth = 0.5;
                this.ctx.moveTo(particle.x, particle.y);
                this.ctx.lineTo(other.x, other.y);
                this.ctx.stroke();
            }
        }
        
        this.ctx.shadowBlur = 0;
    }
    
    updateParticle(particle) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off edges
        if (particle.x < 0 || particle.x > this.canvas.width) {
            particle.vx *= -1;
        }
        if (particle.y < 0 || particle.y > this.canvas.height) {
            particle.vy *= -1;
        }
        
        // Keep particles within bounds
        particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            this.updateParticle(particle);
            this.drawParticle(particle);
            this.drawConnections(particle, index);
        });
        
        this.animationFrame = requestAnimationFrame(() => this.animate());
    }
    
    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }
    
    init() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, options);
        
        // Observe pillar cards
        document.querySelectorAll('.pillar-card').forEach(card => {
            this.observer.observe(card);
        });
        
        // Observe footer sections with staggered delay
        document.querySelectorAll('.footer-section').forEach((section, index) => {
            section.style.animationDelay = `${index * 0.2}s`;
            this.observer.observe(section);
        });
    }
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// NAVIGATION TOGGLE (MOBILE)
// ============================================
function initNavToggle() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-container')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
        
        // Close menu when clicking a link
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================
function initParallax() {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                // Parallax for hero content
                const heroContent = document.querySelector('.hero-content');
                if (heroContent) {
                    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                    heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
                }
                
                // Parallax for panel glows
                document.querySelectorAll('.panel-glow, .card-glow').forEach(glow => {
                    const rect = glow.parentElement.getBoundingClientRect();
                    const offset = (window.innerHeight - rect.top) * 0.05;
                    glow.style.transform = `translate(-50%, -50%) rotate(${offset}deg)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
}

// ============================================
// INTERACTIVE GLOW EFFECTS
// ============================================
function initGlowEffects() {
    // Add glow effect to buttons on hover
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            btn.style.setProperty('--mouse-x', `${x}px`);
            btn.style.setProperty('--mouse-y', `${y}px`);
        });
    });
    
    // Add glow effect to cards on mouse move
    document.querySelectorAll('.pillar-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 247, 255, 0.15) 0%, transparent 50%)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const glow = card.querySelector('.card-glow');
            if (glow) {
                const isPillar2 = card.getAttribute('data-pillar') === '2';
                const color = isPillar2 ? '57, 255, 20' : '0, 247, 255';
                glow.style.background = `radial-gradient(circle, rgba(${color}, 0.1) 0%, transparent 70%)`;
            }
        });
    });
}

// ============================================
// LOADING SCREEN
// ============================================
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Remove from DOM after transition
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, CONFIG.animations.loadingDuration);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        // Escape key closes mobile menu
        if (e.key === 'Escape') {
            const navMenu = document.getElementById('nav-menu');
            const navToggle = document.getElementById('nav-toggle');
            if (navMenu && navToggle) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        }
    });
}

// ============================================
// RESIZE HANDLER
// ============================================
function handleResize() {
    let resizeTimeout;
    
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        
        resizeTimeout = setTimeout(() => {
            // Update particle count based on screen size
            const newCount = window.innerWidth < 768 ? 50 : 100;
            if (CONFIG.particles.count !== newCount) {
                CONFIG.particles.count = newCount;
                if (window.particleSystem) {
                    window.particleSystem.createParticles();
                }
            }
        }, 250);
    });
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================
function initAccessibility() {
    // Add focus visible class for keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
    
    // Ensure proper focus management
    document.querySelectorAll('.nav-link, .link-neon, .footer-link, .btn-primary').forEach(link => {
        link.addEventListener('focus', function() {
            this.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });
}

// ============================================
// PERFORMANCE MONITORING
// ============================================
function monitorPerformance() {
    if ('PerformanceObserver' in window) {
        // Monitor long tasks
        try {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 50) {
                        console.warn('Long task detected:', entry);
                    }
                }
            });
            observer.observe({ entryTypes: ['longtask'] });
        } catch (e) {
            // PerformanceObserver might not support longtask
        }
    }
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        window.particleSystem = new ParticleSystem(canvas);
    }
    
    // Initialize all features
    new ScrollAnimations();
    initSmoothScroll();
    initNavToggle();
    initParallax();
    initGlowEffects();
    initKeyboardNav();
    initAccessibility();
    handleResize();
    
    // Hide loading screen
    hideLoadingScreen();
    
    // Performance monitoring (dev mode)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        monitorPerformance();
    }
    
    // Log initialization
    console.log('%c🚀 NIRD - Digital Resistance Initialized', 
        'color: #00f7ff; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #00f7ff;');
});

// ============================================
// CLEANUP ON UNLOAD
// ============================================
window.addEventListener('beforeunload', () => {
    if (window.particleSystem) {
        window.particleSystem.destroy();
    }
});

// ============================================
// EASTER EGG (KONAMI CODE)
// ============================================
(function() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            
            if (konamiIndex === konamiCode.length) {
                // Activate special effect
                document.body.style.animation = 'rainbow 2s linear infinite';
                console.log('%c🎮 KONAMI CODE ACTIVATED! 🎮', 
                    'color: #39ff14; font-size: 20px; font-weight: bold;');
                
                // Add rainbow animation
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes rainbow {
                        0% { filter: hue-rotate(0deg); }
                        100% { filter: hue-rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);
                
                // Reset after 10 seconds
                setTimeout(() => {
                    document.body.style.animation = '';
                    konamiIndex = 0;
                }, 10000);
            }
        } else {
            konamiIndex = 0;
        }
    });
})();
