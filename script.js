// ===== Mobile Menu Toggle =====
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== Navbar Scroll Effect =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

// Function to make element visible
function makeElementVisible(element) {
    const delay = element.getAttribute('data-delay') || 0;
    setTimeout(() => {
        element.classList.add('visible', 'force-visible');
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }, parseInt(delay));
}

let observer;
if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                makeElementVisible(entry.target);
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
} else {
    // Fallback: If IntersectionObserver is not supported, show all elements
    console.warn('IntersectionObserver not supported, showing all content');
}

// Observe all elements with slide-up class
document.addEventListener('DOMContentLoaded', () => {
    // Add class to body to indicate JS is enabled
    document.body.classList.add('js-enabled');
    
    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Small delay to ensure DOM is fully ready
    setTimeout(() => {
        const slideUpElements = document.querySelectorAll('.slide-up');
        slideUpElements.forEach((el) => {
            // Check if element is already in viewport - if so, make it visible immediately
            if (isInViewport(el)) {
                el.classList.add('visible', 'force-visible');
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            } else {
                // Only hide if not in viewport
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.visibility = 'visible';
            }
            // Only observe if observer is available
            if (observer) {
                observer.observe(el);
            } else {
                // Fallback: If no observer, make visible immediately
                makeElementVisible(el);
            }
        });

        // Observe fade-in elements with scroll
        let fadeInObserver;
        if ('IntersectionObserver' in window) {
            fadeInObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const delay = entry.target.getAttribute('data-delay') || 0;
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                            entry.target.classList.add('force-visible');
                        }, parseInt(delay));
                        fadeInObserver.unobserve(entry.target);
                    }
                });
            }, observerOptions);
        }

        const fadeInElements = document.querySelectorAll('.fade-in');
        fadeInElements.forEach((el) => {
            // Only set initial opacity if not already visible (for hero content)
            const isHeroOrCTA = el.classList.contains('hero-content') || 
                               el.classList.contains('cta-content') ||
                               el.closest('.hero') !== null;
            if (isHeroOrCTA) {
                // Force hero and CTA content to be visible immediately
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                el.style.visibility = 'visible';
                el.classList.add('force-visible');
                return; // Skip observer for hero/CTA content
            }
            
            // For other fade-in elements
            // Check if already in viewport
            if (isInViewport(el)) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                el.classList.add('force-visible');
            } else {
                el.style.opacity = '0';
            }
            // Only observe if observer is available
            if (fadeInObserver) {
                fadeInObserver.observe(el);
            } else {
                // Fallback: If no observer, make visible immediately
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                el.classList.add('force-visible');
            }
        });
    }, 100);
});

// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber && !statNumber.classList.contains('animated')) {
                const target = parseInt(statNumber.getAttribute('data-target'));
                statNumber.classList.add('animated');
                animateCounter(statNumber, target);
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        statsObserver.observe(item);
    });
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formMessage = document.getElementById('formMessage');
        const formData = new FormData(contactForm);
        
        // Simulate form submission
        formMessage.textContent = 'Thank you! Your message has been sent successfully.';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
        
        // In a real application, you would send the data to a server
        // fetch('your-endpoint', {
        //     method: 'POST',
        //     body: formData
        // })
        // .then(response => response.json())
        // .then(data => {
        //     formMessage.textContent = 'Thank you! Your message has been sent successfully.';
        //     formMessage.className = 'form-message success';
        //     formMessage.style.display = 'block';
        //     contactForm.reset();
        // })
        // .catch(error => {
        //     formMessage.textContent = 'Sorry, there was an error sending your message. Please try again.';
        //     formMessage.className = 'form-message error';
        //     formMessage.style.display = 'block';
        // });
    });
}

// ===== Parallax Effect for Hero Section =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    }
});

// ===== Active Navigation Link Highlighting =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// ===== Button Ripple Effect =====
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', createRipple);
});

// ===== Lazy Loading for Images (if added later) =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Scroll to Top Button (Optional Enhancement) =====
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    z-index: 999;
    transition: all 0.3s ease;
`;
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'scale(1.1)';
    scrollTopBtn.style.background = 'var(--accent-color)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'scale(1)';
    scrollTopBtn.style.background = 'var(--primary-color)';
});

// ===== Add CSS for ripple effect =====
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Performance Optimization: Debounce Scroll Events =====
function debounce(func, wait) {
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

// Apply debounce to scroll events
const debouncedScroll = debounce(() => {
    // Scroll-based animations are handled by IntersectionObserver
    // This is just for any additional scroll-based logic
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ===== Touch Event Handling for Mobile =====
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    // Optional: Add swipe gestures if needed
}

// ===== Safety: Ensure content is visible after page fully loads =====
window.addEventListener('load', () => {
    // Double-check that all slide-up elements in viewport are visible
    const slideUpElements = document.querySelectorAll('.slide-up:not(.visible)');
    slideUpElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < windowHeight && rect.bottom > 0) {
            // Element is in viewport, make it visible
            el.classList.add('visible', 'force-visible');
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            if (observer) {
                observer.unobserve(el);
            }
        }
    });
    
    // Same for fade-in elements
    const fadeInElements = document.querySelectorAll('.fade-in:not(.force-visible)');
    fadeInElements.forEach(el => {
        const isHeroOrCTA = el.classList.contains('hero-content') || 
                           el.classList.contains('cta-content') ||
                           el.closest('.hero') !== null;
        if (!isHeroOrCTA) {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight || document.documentElement.clientHeight;
            if (rect.top < windowHeight && rect.bottom > 0) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                el.classList.add('force-visible');
            }
        }
    });
});

// ===== Initialize on Page Load =====
document.addEventListener('DOMContentLoaded', () => {
    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        const windowWidth = window.innerWidth || document.documentElement.clientWidth;
        return (
            rect.top < windowHeight &&
            rect.bottom > 0 &&
            rect.left < windowWidth &&
            rect.right > 0
        );
    }
    
    // Ensure all animations are ready - but don't hide content that's already visible
    const slideUpElements = document.querySelectorAll('.slide-up');
    slideUpElements.forEach(el => {
        if (!el.classList.contains('visible')) {
            // Only hide if not in viewport
            if (!isInViewport(el)) {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
            } else {
                // If in viewport, make visible immediately
                el.classList.add('visible', 'force-visible');
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
            el.style.visibility = 'visible';
        }
    });
    
    // Handle fade-in elements (except hero and cta which should be visible immediately)
    const fadeInElements = document.querySelectorAll('.fade-in');
    fadeInElements.forEach(el => {
        const isHeroOrCTA = el.classList.contains('hero-content') || 
                           el.classList.contains('cta-content') ||
                           el.closest('.hero') !== null;
        if (isHeroOrCTA) {
            // Force hero and CTA content to be visible
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.style.visibility = 'visible';
            el.classList.add('force-visible');
        } else {
            // Only hide if not in viewport
            if (!isInViewport(el)) {
                el.style.opacity = '0';
            } else {
                // If in viewport, make visible immediately
                el.classList.add('force-visible');
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        }
    });
});

