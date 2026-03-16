// ===================================
// GLOBAL VARIABLES & INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initializeNavbar();
    initializeHeroSlider();
    initializeTestimonialSlider();
    initializeScrollAnimations();
    initializeThemeToggle();
    initializeFilters();
    initializeContactForm();
    initializeBookingForm();
});


// ===================================
// NAVIGATION
// ===================================
function initializeNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
   
    // Hamburger menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
       
        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
       
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
   
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}


// ===================================
// HERO SLIDER
// ===================================
function initializeHeroSlider() {
    const slider = document.getElementById('heroSlider');
    if (!slider) return;
   
    const slides = slider.querySelectorAll('.hero-slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('sliderDots');
   
    let currentSlide = 0;
    let slideInterval;
   
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
   
    const dots = dotsContainer.querySelectorAll('.slider-dot');
   
    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
       
        currentSlide = (n + slides.length) % slides.length;
       
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
   
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
   
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
   
    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
   
    // Auto-play
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, 5000);
    }
   
    function stopAutoPlay() {
        clearInterval(slideInterval);
    }
   
    startAutoPlay();
   
    // Pause on hover
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);
}


// ===================================
// TESTIMONIALS SLIDER
// ===================================
function initializeTestimonialSlider() {
    const testimonialsSlider = document.getElementById('testimonialsSlider');
    if (!testimonialsSlider) return;
   
    const testimonials = testimonialsSlider.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
   
    let currentTestimonial = 0;
   
    function showTestimonial(n) {
        testimonials.forEach((testimonial, index) => {
            testimonial.style.display = 'none';
            if (index === n) {
                testimonial.style.display = 'block';
                testimonial.style.animation = 'fadeInUp 0.6s ease-out';
            }
        });
    }
   
    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }
   
    function prevTestimonial() {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentTestimonial);
    }
   
    if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);
    if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
   
    // Show first testimonial
    showTestimonial(0);
   
    // Auto-rotate
    setInterval(nextTestimonial, 6000);
}


// ===================================
// SCROLL ANIMATIONS
// ===================================
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
   
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
   
    // Observe cards and sections
    const animatedElements = document.querySelectorAll(
        '.destination-card, .service-card, .value-card, .team-card, ' +
        '.feature-item, .award-item, .destination-detail-card'
    );
   
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(el);
    });
}


// ===================================
// THEME TOGGLE (DARK MODE)
// ===================================
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
   
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-mode', currentTheme === 'dark');
   
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
       
        const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
       
        // Show confirmation message
        showNotification(`Switched to ${theme} mode`, 'success');
    });
}


// ===================================
// DESTINATION FILTERS
// ===================================
function initializeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const destinationCards = document.querySelectorAll('.destination-detail-card');
   
    if (filterBtns.length === 0) return;
   
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
           
            const filter = btn.getAttribute('data-filter');
           
            destinationCards.forEach(card => {
                const categories = card.getAttribute('data-category');
               
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}


// ===================================
// CONTACT FORM VALIDATION
// ===================================
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
   
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
       
        // Get form values
        const firstName = document.getElementById('contactFirstName').value.trim();
        const lastName = document.getElementById('contactLastName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        const travelType = document.getElementById('travelType').value;
        const message = document.getElementById('message').value.trim();
       
        // Clear previous errors
        clearErrors();
       
        let isValid = true;
       
        // Validate first name
        if (firstName === '') {
            showError('firstNameError', 'First name is required');
            isValid = false;
        } else if (firstName.length < 2) {
            showError('firstNameError', 'First name must be at least 2 characters');
            isValid = false;
        }
       
        // Validate last name
        if (lastName === '') {
            showError('lastNameError', 'Last name is required');
            isValid = false;
        } else if (lastName.length < 2) {
            showError('lastNameError', 'Last name must be at least 2 characters');
            isValid = false;
        }
       
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            showError('emailError', 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
       
        // Validate phone
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (phone === '') {
            showError('phoneError', 'Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(phone) || phone.replace(/\D/g, '').length < 10) {
            showError('phoneError', 'Please enter a valid phone number');
            isValid = false;
        }
       
        // Validate travel type
        if (travelType === '') {
            showError('travelTypeError', 'Please select a travel type');
            isValid = false;
        }
       
        // Validate message
        if (message === '') {
            showError('messageError', 'Message is required');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }
       
        if (isValid) {
            // Show success message
            contactForm.style.display = 'none';
            document.getElementById('successMessage').classList.add('show');
           
            // Show notification
            showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
           
            // Reset form after 3 seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                document.getElementById('successMessage').classList.remove('show');
            }, 5000);
        } else {
            showNotification('Please fix the errors in the form', 'error');
        }
    });
}


function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}


function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.classList.remove('show');
    });
}


// ===================================
// BOOKING MODAL & FORM
// ===================================
function showBookingModal(packageName, price) {
    const modal = document.getElementById('bookingModal');
    if (!modal) return;
   
    document.getElementById('modalDestination').textContent = packageName;
    document.getElementById('summaryPackage').textContent = packageName;
    document.getElementById('summaryPrice').textContent = `$${price.toLocaleString()}`;
   
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}


function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (!modal) return;
   
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
   
    // Reset form
    const form = document.getElementById('bookingForm');
    if (form) form.reset();
}


function initializeBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) return;
   
    // Close modal when clicking outside
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeBookingModal();
            }
        });
    }
   
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
       
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const travelers = document.getElementById('travelers').value;
        const travelDate = document.getElementById('travelDate').value;
       
        // Basic validation
        if (!firstName || !lastName || !email || !phone || !travelers || !travelDate) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
       
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
       
        // Show success notification
        showNotification('Booking inquiry submitted successfully! We\'ll contact you within 24 hours.', 'success');
       
        // Close modal and reset form
        setTimeout(() => {
            closeBookingModal();
        }, 2000);
    });
}


// ===================================
// NOTIFICATION SYSTEM
// ===================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) {
        existingNotif.remove();
    }
   
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
   
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.4s ease-out;
        max-width: 400px;
    `;
   
    document.body.appendChild(notification);
   
    // Auto-remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-out';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}


// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
   
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
   
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
   
    .notification-icon {
        font-size: 1.5rem;
        font-weight: bold;
    }
   
    .notification-message {
        font-weight: 500;
    }
`;
document.head.appendChild(style);


// ===================================
// SMOOTH SCROLL TO SECTIONS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
       
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});


// ===================================
// LAZY LOADING IMAGES
// ===================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
   
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}


// ===================================
// PARALLAX EFFECT FOR HERO
// ===================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero && window.innerWidth > 768) {
        const scrolled = window.pageYOffset;
        const heroSlider = hero.querySelector('.hero-slider');
        if (heroSlider) {
            heroSlider.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
});


// ===================================
// FORM INPUT ANIMATIONS
// ===================================
document.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
   
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});


// ===================================
// COUNTER ANIMATION FOR STATS
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
   
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.dataset.suffix || '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.dataset.suffix || '');
        }
    }, 16);
}


// Trigger counter animation when stats come into view
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = parseInt(entry.target.dataset.target);
            animateCounter(entry.target, target);
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });


document.querySelectorAll('.stat-number').forEach(stat => {
    const text = stat.textContent;
    const number = parseInt(text.replace(/\D/g, ''));
    const suffix = text.replace(/\d/g, '');
   
    stat.dataset.target = number;
    stat.dataset.suffix = suffix;
    stat.textContent = '0' + suffix;
   
    statObserver.observe(stat);
});


// ===================================
// KEYBOARD NAVIGATION
// ===================================
document.addEventListener('keydown', (e) => {
    // Close modal with Escape key
    if (e.key === 'Escape') {
        const modal = document.getElementById('bookingModal');
        if (modal && modal.classList.contains('active')) {
            closeBookingModal();
        }
    }
   
    // Navigate hero slider with arrow keys
    if (e.key === 'ArrowLeft' && document.getElementById('prevSlide')) {
        document.getElementById('prevSlide').click();
    }
    if (e.key === 'ArrowRight' && document.getElementById('nextSlide')) {
        document.getElementById('nextSlide').click();
    }
});


// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Debounce function for scroll events
function debounce(func, wait = 10) {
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
window.addEventListener('scroll', debounce(() => {
    // Scroll-based animations here
}, 10));


console.log('🌍 Wanderlust Escapes - Website Loaded Successfully!');

