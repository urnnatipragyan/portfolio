// Custom Cursor
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

// Track mouse position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update cursor position
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

// Smooth follower movement
function animateFollower() {
    // Calculate distance between cursor and follower
    const dx = mouseX - followerX;
    const dy = mouseY - followerY;
    
    // Move follower towards cursor
    followerX += dx * 0.1;
    followerY += dy * 0.1;
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
}

animateFollower();

// Cursor interaction effects
document.querySelectorAll('a, button, .nav-link').forEach(item => {
    item.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursorFollower.style.opacity = '0';
    });
    
    item.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursorFollower.style.opacity = '0.3';
    });
});

// Loading Screen
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);
});

// Navigation
const navbar = document.querySelector('.navbar');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Scroll effect on navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Progress Bar
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// Smooth scrolling for navigation links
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

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections for fade-in effect
document.querySelectorAll('.section, .hero').forEach(section => {
    observer.observe(section);
});

// Skills progress animation
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 500);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.skills-grid').forEach(skillsSection => {
    skillObserver.observe(skillsSection);
});

// Parallax effect for 3D elements
let sceneRotation = 0;

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.1;
    
    // Rotate 3D elements based on scroll
    document.querySelectorAll('.floating-cube, .profile-pyramid, .project-cube').forEach(element => {
        element.style.transform = `rotateX(${rate}deg) rotateY(${rate}deg)`;
    });
});

// Typing effect for code in monitor
const codeLines = [
    'const experience = {',
    '  role: "Web Developer",',
    '  company: "Sentientware",',
    '  skills: ["HTML", "CSS", "JS"]',
    '};',
    '',
    '// Building awesome web experiences',
    'function createPortfolio() {',
    '  return "Interactive & Modern";',
    '}'
];

const monitorScreen = document.querySelector('.monitor-screen');
let lineIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentLine = codeLines[lineIndex];
    
    if (isDeleting) {
        monitorScreen.innerHTML = currentLine.substring(0, charIndex);
        charIndex--;
        
        if (charIndex < 0) {
            isDeleting = false;
            lineIndex++;
            if (lineIndex === codeLines.length) {
                lineIndex = 0;
            }
            setTimeout(typeWriter, 500);
        } else {
            setTimeout(typeWriter, 50);
        }
    } else {
        monitorScreen.innerHTML = currentLine.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentLine.length) {
            isDeleting = true;
            setTimeout(typeWriter, 1000);
        } else {
            setTimeout(typeWriter, 100);
        }
    }
}

// Start typing effect when experience section is visible
const experienceSection = document.getElementById('experience');
const typingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            typeWriter();
        }
    });
}, { threshold: 0.5 });

if (experienceSection) {
    typingObserver.observe(experienceSection);
}

// Floating elements animation enhancement
function animateFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-cube, .floating-sphere, .profile-pyramid');
    
    floatingElements.forEach((element, index) => {
        const rect = element.getBoundingClientRect();
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const dx = (rect.left + rect.width / 2) - centerX;
        const dy = (rect.top + rect.height / 2) - centerY;
        
        const tiltX = (dy / centerY) * 10;
        const tiltY = -(dx / centerX) * 10;
        
        element.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
}

window.addEventListener('mousemove', animateFloatingElements);

// Scroll indicator click handler
document.querySelector('.scroll-indicator').addEventListener('click', () => {
    const nextSection = document.querySelector('.section');
    if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
    }
});

// Theme toggle functionality (optional)
let isDarkTheme = true;

function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    document.documentElement.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
}

// Add theme toggle button dynamically
const themeToggle = document.createElement('button');
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.style.position = 'fixed';
themeToggle.style.bottom = '20px';
themeToggle.style.right = '20px';
themeToggle.style.padding = '10px 15px';
themeToggle.style.backgroundColor = 'var(--primary-color)';
themeToggle.style.border = 'none';
themeToggle.style.borderRadius = '50px';
themeToggle.style.cursor = 'pointer';
themeToggle.style.zIndex = '1000';
themeToggle.style.fontSize = '1.5rem';
themeToggle.style.color = '#000';
themeToggle.style.boxShadow = '0 4px 15px rgba(0, 240, 255, 0.3)';

themeToggle.addEventListener('click', toggleTheme);
document.body.appendChild(themeToggle);

// Contact form simulation (if needed)
document.querySelectorAll('.contact-card').forEach(card => {
    card.addEventListener('click', () => {
        const contactType = card.querySelector('h3').textContent;
        alert(`You clicked on ${contactType}. In a real application, this would open a contact form or redirect to the appropriate platform.`);
    });
});

// Add some interactive hover effects to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
    });
});

// Add confetti effect on scroll (optional enhancement)
let confettiActive = false;

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    if (scrollPosition >= documentHeight - 100 && !confettiActive) {
        confettiActive = true;
        createConfetti();
    }
});

function createConfetti() {
    const colors = ['#00f0ff', '#ff0055', '#ffffff', '#ffff00'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        const fallDuration = Math.random() * 3 + 2;
        const moveDistance = Math.random() * 100 - 50;
        
        confetti.animate([
            { transform: 'translateY(-10px) rotate(0deg)', opacity: 1 },
            { transform: `translate(${moveDistance}px, ${window.innerHeight + 10}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: fallDuration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => confetti.remove();
    }
}

// Add subtle background animation
const backgroundCanvas = document.createElement('canvas');
backgroundCanvas.style.position = 'fixed';
backgroundCanvas.style.top = '0';
backgroundCanvas.style.left = '0';
backgroundCanvas.style.width = '100vw';
backgroundCanvas.style.height = '100vh';
backgroundCanvas.style.zIndex = '-1';
backgroundCanvas.style.opacity = '0.1';
document.body.appendChild(backgroundCanvas);

const ctx = backgroundCanvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    backgroundCanvas.width = window.innerWidth;
    backgroundCanvas.height = window.innerHeight;
    particles = [];
    initParticles();
}

function initParticles() {
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * backgroundCanvas.width,
            y: Math.random() * backgroundCanvas.height,
            size: Math.random() * 3 + 1,
            speedX: Math.random() * 0.5 - 0.25,
            speedY: Math.random() * 0.5 - 0.25,
            color: Math.random() > 0.5 ? '#00f0ff' : '#ff0055'
        });
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, backgroundCanvas.width, backgroundCanvas.height);
    
    particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
        
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        if (particle.x < 0 || particle.x > backgroundCanvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > backgroundCanvas.height) particle.speedY *= -1;
    });
    
    requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();

window.addEventListener('resize', resizeCanvas);

// Final touch: Add a subtle vignette effect
const vignette = document.createElement('div');
vignette.style.position = 'fixed';
vignette.style.top = '0';
vignette.style.left = '0';
vignette.style.width = '100%';
vignette.style.height = '100%';
vignette.style.background = 'radial-gradient(circle at center, transparent 40%, rgba(0, 0, 0, 0.8) 100%)';
vignette.style.pointerEvents = 'none';
vignette.style.zIndex = '999';
document.body.appendChild(vignette);

console.log('🚀 Portfolio loaded successfully! Built with ❤️ and 3D magic.');

// Accessibility improvements
document.addEventListener('DOMContentLoaded', () => {
    // Add ARIA labels
    document.querySelector('.hamburger').setAttribute('aria-label', 'Toggle navigation menu');
    document.querySelector('.scroll-indicator').setAttribute('aria-label', 'Scroll to next section');
    
    // Add skip link for accessibility
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.position = 'absolute';
    skipLink.style.left = '-9999px';
    skipLink.style.top = '10px';
    skipLink.style.zIndex = '9999';
    skipLink.style.padding = '8px 16px';
    skipLink.style.backgroundColor = 'var(--primary-color)';
    skipLink.style.color = '#000';
    skipLink.style.textDecoration = 'none';
    skipLink.style.borderRadius = '4px';
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.left = '10px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.left = '-9999px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
});