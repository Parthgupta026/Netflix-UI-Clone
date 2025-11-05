// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Trending Carousel
    initCarousel();
    
    // FAQ Accordion
    initFAQ();
    
    // Email Form Validation
    initEmailForms();
    
    // Smooth scrolling
    initSmoothScrolling();
});

// Carousel functionality
function initCarousel() {
    const carousel = document.getElementById('trendingCarousel');
    const nextBtn = document.getElementById('trendingNext');
    
    if (!carousel || !nextBtn) return;
    
    let scrollAmount = 0;
    const scrollStep = 220; // Width of item + gap
    
    nextBtn.addEventListener('click', function() {
        scrollAmount += scrollStep;
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        
        if (scrollAmount > maxScroll) {
            scrollAmount = 0; // Reset to beginning
        }
        
        carousel.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
    
    // Auto-scroll on mouse wheel (horizontal)
    carousel.addEventListener('wheel', function(e) {
        if (e.deltaY !== 0) {
            e.preventDefault();
            carousel.scrollLeft += e.deltaY;
        }
    });
}

// FAQ Accordion functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Email form validation and submission
function initEmailForms() {
    const heroForm = document.getElementById('heroEmailForm');
    const footerForm = document.getElementById('footerEmailForm');
    
    if (heroForm) {
        heroForm.addEventListener('submit', handleEmailSubmit);
    }
    
    if (footerForm) {
        footerForm.addEventListener('submit', handleEmailSubmit);
    }
}

function handleEmailSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showError(emailInput, 'Email is required');
        return;
    }
    
    if (!emailRegex.test(email)) {
        showError(emailInput, 'Please enter a valid email address');
        return;
    }
    
    // Success - in real app, this would send to server
    showSuccess(emailInput, 'Thank you! Redirecting...');
    
    // Simulate redirect after 2 seconds
    setTimeout(() => {
        // In a real app, you would redirect to signup page
        console.log('Email submitted:', email);
        // window.location.href = '/signup?email=' + encodeURIComponent(email);
    }, 2000);
}

function showError(input, message) {
    // Remove existing error
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Remove success styling
    input.style.borderColor = '';
    
    // Add error styling
    input.style.borderColor = '#E50914';
    
    // Create error message
    const errorMsg = document.createElement('span');
    errorMsg.className = 'error-message';
    errorMsg.style.color = '#E50914';
    errorMsg.style.fontSize = '14px';
    errorMsg.style.display = 'block';
    errorMsg.style.marginTop = '5px';
    errorMsg.textContent = message;
    
    input.parentElement.appendChild(errorMsg);
    
    // Focus input
    input.focus();
}

function showSuccess(input, message) {
    // Remove existing messages
    const existingMessage = input.parentElement.querySelector('.error-message, .success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Add success styling
    input.style.borderColor = '#43e97b';
    
    // Create success message
    const successMsg = document.createElement('span');
    successMsg.className = 'success-message';
    successMsg.style.color = '#43e97b';
    successMsg.style.fontSize = '14px';
    successMsg.style.display = 'block';
    successMsg.style.marginTop = '5px';
    successMsg.textContent = message;
    
    input.parentElement.appendChild(successMsg);
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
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

// Add loading animation for carousel items
function addCarouselAnimations() {
    const carouselItems = document.querySelectorAll('.carousel-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    carouselItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(item);
    });
}

// Initialize animations when page loads
window.addEventListener('load', function() {
    addCarouselAnimations();
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    } else {
        header.style.backgroundColor = 'transparent';
    }
});

