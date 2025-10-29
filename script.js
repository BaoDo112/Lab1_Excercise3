// Change navbar appearance when scrolling
window.addEventListener('scroll', function() {
    var navbar = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll to section when clicking navigation links
var navLinks = document.querySelectorAll('.nav-links a');

for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function(e) {
        e.preventDefault();
        var targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
}

// Function to scroll smoothly to a specific section
function scrollToSection(sectionId) {
    var targetSection = document.getElementById(sectionId);
    
    if (targetSection) {
        var offsetTop = targetSection.offsetTop;
        
        // Smooth scroll animation
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ===== CAROUSEL FUNCTIONALITY =====
var currentSlideIndex = 0;
var slides = document.querySelectorAll('.carousel-slide');
var dots = document.querySelectorAll('.dot');

// Function to change slide
function changeSlide(direction) {
    // Remove active class from current slide and dot
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Update index
    currentSlideIndex = currentSlideIndex + direction;
    
    // Loop around if needed
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Add active class to new slide and dot
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

// Function to go to specific slide
function currentSlide(index) {
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    currentSlideIndex = index;
    
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

// Auto-play carousel every 5 seconds
setInterval(function() {
    changeSlide(1);
}, 5000);

// ===== SCROLL REVEAL ANIMATION =====
function revealElements() {
    var reveals = document.querySelectorAll('.reveal');
    
    for (var i = 0; i < reveals.length; i++) {
        var element = reveals[i];
        var elementTop = element.getBoundingClientRect().top;
        var windowHeight = window.innerHeight;
        
        // If element is in viewport
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    }
}

// Check on scroll
window.addEventListener('scroll', revealElements);

// Check on page load
window.addEventListener('load', revealElements);

// ===== COUNTDOWN TIMER =====
// Set launch date (30 days from now)
var launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 30);

function updateCountdown() {
    var now = new Date().getTime();
    var distance = launchDate - now;
    
    // Calculate time units
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Update DOM elements
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    
    // If countdown is finished
    if (distance < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', function() {
    var scrolled = window.pageYOffset;
    var parallaxBg = document.querySelector('.parallax-bg');
    
    if (parallaxBg) {
        // Move background slower than scroll for parallax effect
        parallaxBg.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
    }
});

// ===== NOTIFY BUTTON =====
function notifyMe() {
    alert('Thank you! We will notify you when the product launches! 🎉');
}

// ===== INTERACTIVE HOVER EFFECTS =====
var featureCards = document.querySelectorAll('.feature-card');

for (var i = 0; i < featureCards.length; i++) {
    featureCards[i].addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
}

// ===== CTA BUTTON ANIMATION =====
var ctaButtons = document.querySelectorAll('.cta-button, .notify-button');

for (var i = 0; i < ctaButtons.length; i++) {
    ctaButtons[i].addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        
        var btn = this;
        setTimeout(function() {
            btn.style.transform = 'scale(1)';
        }, 100);
    });
}
