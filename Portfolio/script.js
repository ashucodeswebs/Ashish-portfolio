// DOM Elements
const loader = document.querySelector('.loader');
const cursor = document.querySelector('.cursor');
const cursor2 = document.querySelector('.cursor2');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const typedText = document.querySelector('.typed-text');
const skillCards = document.querySelectorAll('.skill-card');
const skillProgress = document.querySelectorAll('.skill-progress');
const stats = document.querySelectorAll('.stat-number');
const timelineItems = document.querySelectorAll('.timeline-item');
const projectCards = document.querySelectorAll('.project-card');

// Text typing effect
const texts = ['AI Developer', 'Full Stack Developer', 'Builder', 'Problem Solver'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typedText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeWriter, typeSpeed);
}

// Custom Cursor
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor2.style.left = e.clientX + 'px';
    cursor2.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .skill-card, .project-card, .timeline-content').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-follower');
        cursor2.classList.add('cursor-follower');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-follower');
        cursor2.classList.remove('cursor-follower');
    });
});

// Navbar Mobile Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Smooth Scroll for Nav Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// Loading Animation
window.addEventListener('load', () => {
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
    }, 500);
    
    // Start typing effect after load
    setTimeout(typeWriter, 1500);
});

// Animate Skills on Scroll
function animateSkills() {
    skillProgress.forEach(progress => {
        const width = progress.getAttribute('data-width');
        progress.style.width = width + '%';
    });
}

// Animate Stats Counter
function animateStats() {
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateStat = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateStat);
            } else {
                stat.textContent = target;
            }
        };
        updateStat();
    });
}

// Scroll Reveal Animations
function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    
    // Timeline items
    timelineItems.forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < triggerBottom) {
            item.classList.add('animate');
            item.style.transitionDelay = `${index * 0.2}s`;
        }
    });
    
    // Stats
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const statsTop = statsSection.getBoundingClientRect().top;
        if (statsTop < triggerBottom) {
            animateStats();
        }
    }
    
    // Skills
    skillCards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.transitionDelay = `${index * 0.1}s`;
            if (!card.classList.contains('skills-animated')) {
                animateSkills();
                card.classList.add('skills-animated');
            }
        }
    });
}

// Intersection Observer for Performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Parallax Hero Background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (scrolled > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
    
    revealOnScroll();
});

// Project Card Hover Effects
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) rotateX(5deg)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0)';
    });
});

// Form Submission
const contactForm = document.querySelector('.contact-form form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate form submission
    const btn = contactForm.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = 'SENT!';
    btn.style.background = 'var(--primary-green)';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
    }, 2000);
});

// Initialize animations on load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial states
    skillCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    });
    
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
    });
});

// Window Resize Handler
window.addEventListener('resize', () => {
    revealOnScroll();
});

// Performance: Throttle scroll events
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(() => {
            revealOnScroll();
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

// Back to top on navbar logo click
document.querySelector('.logo-text').addEventListener('click', () => {
    document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
});

// Neon glow pulse effect for hero title
setInterval(() => {
    const heroTitle = document.querySelector('.hero-title');
    heroTitle.style.filter = 'drop-shadow(0 0 20px rgba(0, 245, 255, 0.5))';
    setTimeout(() => {
        heroTitle.style.filter = '';
    }, 500);
}, 3000);