// Interactive functionality for Sohan's CV

// Global state management
const appState = {
    currentTheme: 'dark',
    animations: {
        enabled: true,
        reducedMotion: false
    },
    interactions: {
        hoverEffects: true,
        soundEffects: false
    }
};

// Check for reduced motion preference
function checkReducedMotion() {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    appState.animations.reducedMotion = mediaQuery.matches;
    
    mediaQuery.addListener((e) => {
        appState.animations.reducedMotion = e.matches;
        updateAnimationPreferences();
    });
}

// Update animation preferences
function updateAnimationPreferences() {
    const elements = document.querySelectorAll('.loading');
    if (appState.animations.reducedMotion) {
        elements.forEach(el => {
            el.style.transition = 'none';
        });
    }
}

// Smooth scroll for internal links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Intersection Observer for animations
function initScrollAnimations() {
    if (appState.animations.reducedMotion) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add loading class to elements and observe them
    const animatedElements = document.querySelectorAll(
        '.stat-card, .expertise-card, .project-card, .recognition-card, .skill-category-card, .timeline-item, .education-item'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('loading');
        observer.observe(el);
    });
}

// Enhanced hover effects
function initHoverEffects() {
    if (!appState.interactions.hoverEffects) return;
    
    // Skill tags hover effect with stagger
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach((tag, index) => {
        tag.addEventListener('mouseenter', function() {
            if (!appState.animations.reducedMotion) {
                this.style.transitionDelay = `${index * 50}ms`;
            }
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transitionDelay = '0ms';
        });
    });
    
    // Cards with enhanced glow effect
    const cards = document.querySelectorAll('.expertise-card, .project-card, .recognition-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!appState.animations.reducedMotion) {
                this.style.transform = 'translateY(-12px) scale(1.02)';
                this.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(0, 217, 255, 0.3)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
}

// Profile image interaction
function initProfileInteractions() {
    const profileImage = document.querySelector('.profile-image');
    if (!profileImage) return;
    
    profileImage.addEventListener('click', function() {
        if (!appState.animations.reducedMotion) {
            this.style.animation = 'none';
            this.offsetHeight; // Trigger reflow
            this.style.animation = 'pulse 1s ease-in-out';
        }
    });
    
    // Add hover effect
    profileImage.addEventListener('mouseenter', function() {
        if (!appState.animations.reducedMotion) {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });
    
    profileImage.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
}

// Stats counter animation
function initStatsAnimation() {
    if (appState.animations.reducedMotion) return;
    
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const hasPercent = text.includes('%');
    const hasDash = text.includes('-');
    
    let finalNumber;
    if (hasDash) {
        // Handle ranges like "15-30%"
        const range = text.match(/\d+/);
        finalNumber = range ? parseInt(range[0]) : 0;
    } else {
        finalNumber = parseInt(text.replace(/[^\d]/g, '')) || 0;
    }
    
    let current = 0;
    const increment = finalNumber / 30; // Animation duration control
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= finalNumber) {
            current = finalNumber;
            clearInterval(timer);
        }
        
        let displayText = Math.floor(current).toString();
        if (hasDash) {
            displayText = Math.floor(current) + '-' + (finalNumber + 15) + (hasPercent ? '%' : '');
        } else {
            displayText += hasPlus ? '+' : '';
            displayText += hasPercent ? '%' : '';
        }
        
        element.textContent = displayText;
    }, 50);
}

// External link handlers
function openExternalLink(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
}

// Show certifications modal (simulated)
function showCertifications() {
    // In a real implementation, this would open a modal or navigate to a certifications page
    const certifications = [
        'Duke University - Introduction to Sustainability',
        'University of Copenhagen - Urban Planning',
        'Udemy - Advanced BIM Workflows',
        'Coursera - AI for Architecture',
        'LinkedIn Learning - Business Strategy'
    ];
    
    alert('Certifications & Courses:\n\n' + certifications.join('\n'));
}

// Keyboard navigation
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Enable keyboard navigation for interactive elements
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
        
        // Quick navigation with numbers
        const sectionMap = {
            '1': '.hero-section',
            '2': '.section-padding:nth-of-type(1)',
            '3': '.section-padding:nth-of-type(2)',
            '4': '.section-padding:nth-of-type(3)',
            '5': '.section-padding:nth-of-type(4)',
            '6': '.section-padding:nth-of-type(5)',
            '7': '.section-padding:nth-of-type(6)',
            '8': '.cta-footer'
        };
        
        if (e.altKey && sectionMap[e.key]) {
            e.preventDefault();
            const target = document.querySelector(sectionMap[e.key]);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
    
    // Remove keyboard navigation class on mouse use
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Performance monitoring
function initPerformanceMonitoring() {
    // Monitor scroll performance
    let scrollTimer = null;
    const scrollHandler = () => {
        if (scrollTimer) {
            clearTimeout(scrollTimer);
        }
        
        scrollTimer = setTimeout(() => {
            // Scroll ended - can perform expensive operations here
            updateVisibleElements();
        }, 150);
    };
    
    window.addEventListener('scroll', scrollHandler, { passive: true });
}

function updateVisibleElements() {
    // Update elements that are currently visible
    const viewportHeight = window.innerHeight;
    const cards = document.querySelectorAll('.expertise-card, .project-card, .recognition-card');
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < viewportHeight && rect.bottom > 0;
        
        if (isVisible) {
            card.classList.add('in-viewport');
        } else {
            card.classList.remove('in-viewport');
        }
    });
}

// Contact form enhancement (if needed in future)
function initContactEnhancements() {
    // Add any contact form validations or enhancements here
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Could add analytics tracking or other functionality
            console.log('Email contact initiated');
        });
    });
    
    const linkedinLinks = document.querySelectorAll('a[href*="linkedin"]');
    linkedinLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('LinkedIn contact initiated');
        });
    });
}

// Theme management (for future enhancement)
function initThemeManager() {
    // Could add theme switching functionality here
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    appState.currentTheme = prefersDark.matches ? 'dark' : 'light';
    
    prefersDark.addListener((e) => {
        appState.currentTheme = e.matches ? 'dark' : 'light';
        // Update theme if needed
    });
}

// Error handling
function initErrorHandling() {
    window.addEventListener('error', function(e) {
        console.error('Application error:', e.error);
        // Could implement error reporting here
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        console.error('Unhandled promise rejection:', e.reason);
    });
}

// Resize handler
function initResizeHandler() {
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Handle resize events
            updateResponsiveElements();
        }, 250);
    });
}

function updateResponsiveElements() {
    // Update any elements that need responsive adjustments
    const isMobile = window.innerWidth <= 768;
    document.body.classList.toggle('mobile-view', isMobile);
}

// Initialize all functionality
function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
        return;
    }
    
    console.log('Initializing Sohan CV Application...');
    
    try {
        // Core functionality
        checkReducedMotion();
        initSmoothScrolling();
        initScrollAnimations();
        initHoverEffects();
        initProfileInteractions();
        initStatsAnimation();
        
        // Enhanced features
        initKeyboardNavigation();
        initPerformanceMonitoring();
        initContactEnhancements();
        initThemeManager();
        initErrorHandling();
        initResizeHandler();
        
        // Initial setup
        updateResponsiveElements();
        
        console.log('Application initialized successfully!');
        
    } catch (error) {
        console.error('Error during initialization:', error);
    }
}

// Start the application
init();

// Export functions for global access
window.CVApp = {
    openExternalLink,
    showCertifications,
    appState
};