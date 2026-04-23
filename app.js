// Loading Screen
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hide');
    }, 2000);
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cursorFollower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    
    document.querySelectorAll('a, button, .project-card, .service-card, .btn-primary, .btn-secondary').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(1.5)`;
            cursor.style.borderColor = '#888';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(1)`;
            cursor.style.borderColor = '#fff';
        });
    });
}

// Typing Effect
const typedElement = document.getElementById('typed');
const words = ['Full Stack Developer', '16 year old programmer', 'Veb developer', 'Creative Thinker', 'Problem Solver'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typedElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
        return;
    }
    
    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

if (typedElement) {
    typeEffect();
}

// Navbar Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active Nav Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Burger Menu
const burger = document.querySelector('.burger');
const navLinksContainer = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        burger.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        burger.classList.remove('active');
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Counter Animation
const counters = document.querySelectorAll('.stat-num[data-count], .counter-num[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-count'));
            let current = 0;
            const increment = target / 50;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    el.textContent = Math.floor(current);
                    setTimeout(updateCounter, 20);
                } else {
                    el.textContent = target;
                }
            };
            updateCounter();
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// Skill Bars Animation
const skillBars = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 100);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// Initialize Swiper
const projectSwiper = new Swiper('.projectSwiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: { 640: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});

const testimonialsSwiper = new Swiper('.testimonialsSwiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        faqItem.classList.toggle('active');
    });
});

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = contactForm.querySelectorAll('input, textarea');
        let valid = true;
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) valid = false;
        });
        
        if (valid) {
            alert('✅ Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman.');
            contactForm.reset();
        } else {
            alert('❌ Iltimos, barcha maydonlarni to\'ldiring!');
        }
    });
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        if (input.value.trim()) {
            alert('✅ Obuna bo\'ldingiz! Rahmat.');
            newsletterForm.reset();
        } else {
            alert('❌ Iltimos, email manzilingizni kiriting!');
        }
    });
}

// Back to Top
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
let isDark = true;

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        if (isDark) {
            document.documentElement.style.setProperty('--dark-bg', '#0a0a0a');
            document.documentElement.style.setProperty('--darker', '#050505');
            document.documentElement.style.setProperty('--card-bg', '#111111');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.style.setProperty('--dark-bg', '#f5f5f5');
            document.documentElement.style.setProperty('--darker', '#ffffff');
            document.documentElement.style.setProperty('--card-bg', '#e8e8e8');
            document.documentElement.style.setProperty('--text', '#1a1a1a');
            document.documentElement.style.setProperty('--text-muted', '#666666');
            document.documentElement.style.setProperty('--border', '#ddd');
            document.documentElement.style.setProperty('--white', '#000000');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// Particles Effect
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > window.innerWidth) this.x = 0;
        if (this.x < 0) this.x = window.innerWidth;
        if (this.y > window.innerHeight) this.y = 0;
        if (this.y < 0) this.y = window.innerHeight;
    }
    
    draw(ctx) {
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particlesCanvas = document.getElementById('particles');
if (particlesCanvas) {
    const ctx = particlesCanvas.getContext('2d');
    let particles = [];
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle(Math.random() * window.innerWidth, Math.random() * window.innerHeight));
        }
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        particles.forEach(particle => {
            particle.update();
            particle.draw(ctx);
        });
        requestAnimationFrame(animateParticles);
    }
    
    window.addEventListener('resize', () => {
        particlesCanvas.width = window.innerWidth;
        particlesCanvas.height = window.innerHeight;
        initParticles();
    });
    
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
    initParticles();
    animateParticles();
}

// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
});

// Profile Image Fallback
const profileImg = document.getElementById('profileImg');
if (profileImg) {
    profileImg.onerror = () => {
        profileImg.src = 'daler.jpg ';
    };
}

// Dynamic Year
const footerYear = document.querySelector('.footer-bottom p:first-child');
if (footerYear) {
    footerYear.innerHTML = `&copy; ${new Date().getFullYear()} Daleroj Yusupov. All rights reserved.`;
}

// Console Message
console.log('%c🚀 DALER PORTFOLIO | Ultimate Professional Version', 'color: #fff; background: #1a1a1a; font-size: 16px; padding: 10px;');
console.log('%c📍 Buxoro, Konchilar 52 | 📞 +998 97 304 57 95', 'color: #888');
console.log('%c📱 Telegram: @dalerxayatov |  | GitHub: ', 'color: #888');
console.log('%c✨ This portfolio has 9+ sections, 3 sliders, animations, and professional design!', 'color: #fff');