// =================================
// Portfolio Website JavaScript
// =================================

// =================================
// 1. Typing Animation
// =================================
class TypeWriter {
    constructor(element, words, wait = 3000) {
        this.element = element;
        this.words = words;
        this.wait = parseInt(wait, 10);
        this.wordIndex = 0;
        this.txt = '';
        this.isDeleting = false;
        this.type();
    }

    type() {
        const current = this.wordIndex % this.words.length;
        const fullTxt = this.words[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.element.innerHTML = this.txt + '<span class="typing-text"></span>';

        let typeSpeed = 150;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Initialize typing animation
document.addEventListener('DOMContentLoaded', () => {
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const words = [
            'CSE Student',
            'Cyber Security Enthusiast',
            'Web Developer',
            'Problem Solver',
            'Tech Enthusiast',
            'Software Engineer',
            'Creative Coder'
        ];
        new TypeWriter(typingElement, words, 2000);
    }
});

// =================================
// 2. Custom Cursor
// =================================
document.addEventListener('DOMContentLoaded', () => {
    // Create main cursor dot
    const cursorDot = document.createElement('div');
    cursorDot.classList.add('cursor-dot');
    document.body.appendChild(cursorDot);
    
    // Create trail elements
    const trailElements = [];
    for (let i = 0; i < 4; i++) {
        const trail = document.createElement('div');
        trail.classList.add('cursor-trail');
        document.body.appendChild(trail);
        trailElements.push(trail);
    }
    
    let mouseX = 0;
    let mouseY = 0;
    const trailPositions = [
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 }
    ];
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animate cursor and trail
    const animateCursor = () => {
        // Update main dot position instantly
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
        
        // Update trail positions with decreasing delay for following effect
        trailPositions[0].x += (mouseX - trailPositions[0].x) * 0.3;
        trailPositions[0].y += (mouseY - trailPositions[0].y) * 0.3;
        trailElements[0].style.left = trailPositions[0].x + 'px';
        trailElements[0].style.top = trailPositions[0].y + 'px';
        
        trailPositions[1].x += (trailPositions[0].x - trailPositions[1].x) * 0.25;
        trailPositions[1].y += (trailPositions[0].y - trailPositions[1].y) * 0.25;
        trailElements[1].style.left = trailPositions[1].x + 'px';
        trailElements[1].style.top = trailPositions[1].y + 'px';
        
        trailPositions[2].x += (trailPositions[1].x - trailPositions[2].x) * 0.2;
        trailPositions[2].y += (trailPositions[1].y - trailPositions[2].y) * 0.2;
        trailElements[2].style.left = trailPositions[2].x + 'px';
        trailElements[2].style.top = trailPositions[2].y + 'px';
        
        trailPositions[3].x += (trailPositions[2].x - trailPositions[3].x) * 0.15;
        trailPositions[3].y += (trailPositions[2].y - trailPositions[3].y) * 0.15;
        trailElements[3].style.left = trailPositions[3].x + 'px';
        trailElements[3].style.top = trailPositions[3].y + 'px';
        
        requestAnimationFrame(animateCursor);
    };
    
    animateCursor();
    
    // Hide cursor when leaving the window
    document.addEventListener('mouseleave', () => {
        cursorDot.style.display = 'none';
        trailElements.forEach(trail => trail.style.display = 'none');
    });
    
    document.addEventListener('mouseenter', () => {
        cursorDot.style.display = 'block';
        trailElements.forEach(trail => trail.style.display = 'block');
    });
});

// =================================
// Section Reveal Animations
// =================================
document.addEventListener('DOMContentLoaded', () => {
    // Add reveal classes to all sections
    const sections = document.querySelectorAll('.section');
    const revealTypes = ['section-reveal', 'section-reveal-left', 'section-reveal-right', 'section-reveal-scale'];
    
    sections.forEach((section, index) => {
        // Assign different reveal animations in a pattern
        section.classList.add(revealTypes[index % revealTypes.length]);
        
        // Add stagger animation to container children (only headings and cards)
        const container = section.querySelector('.container');
        if (container) {
            const children = container.children;
            Array.from(children).forEach((child, childIndex) => {
                // Only add stagger to specific elements
                if (child.classList.contains('section-title') || 
                    child.classList.contains('section-subtitle') ||
                    child.classList.contains('card') ||
                    child.tagName === 'H2' || 
                    child.tagName === 'H3') {
                    child.classList.add('stagger-item');
                    child.style.transitionDelay = `${childIndex * 0.1}s`;
                }
            });
        }
    });

    // Intersection Observer for scroll-triggered animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of section is visible
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class for subtle animation on scroll
                entry.target.classList.add('active');
                
                // Stop observing once triggered
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections
    sections.forEach(section => {
        revealObserver.observe(section);
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Add active class to target section for reveal effect
                targetSection.classList.add('active');
                
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active navigation highlighting on scroll
    const navItems = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // Create scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    // Update progress bar on scroll
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;
    });
});

// =================================
// 2. Mobile Navigation Toggle
// =================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// =================================
// 3. Scroll Animations (Intersection Observer)
// =================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const animateOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            
            // Handle circular skill progress animation
            const circleProgress = entry.target.querySelectorAll('.circle-progress');
            circleProgress.forEach(circle => {
                const progress = circle.getAttribute('data-progress');
                const circleFill = circle.querySelector('.circle-fill');
                if (circleFill) {
                    const circumference = 314; // 2 * PI * radius (50)
                    const offset = circumference - (progress / 100) * circumference;
                    setTimeout(() => {
                        circleFill.style.strokeDashoffset = offset;
                    }, 300);
                }
            });

            // Handle counter animation
            const counters = entry.target.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                animateCounter(counter);
            });

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-animate attribute
document.querySelectorAll('[data-animate]').forEach(el => {
    animateOnScroll.observe(el);
});

// =================================
// 4. Counter Animation
// =================================
function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += step;
        if (current < target) {
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };

    updateCounter();
}

// =================================
// 5. Skill Bar Animation
// =================================
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.getAttribute('data-progress');
                entry.target.style.width = progress + '%';
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Initialize skill bars
animateSkillBars();

// =================================
// 6. Navbar Scroll Effect
// =================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// =================================
// 7. Active Navigation Link
// =================================
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// =================================
// 8. Smooth Scroll for Navigation Links
// =================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// =================================
// 9. Project Card Hover Effects
// =================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// =================================
// 10. Form Handling
// =================================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            this.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// =================================
// 11. Notification System
// =================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #27ca40, #1fa32a)' : 'linear-gradient(135deg, #ff5f56, #ff385c)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.5s ease-out;
        font-family: 'Poppins', sans-serif;
    `;

    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// =================================
// 12. Parallax Effect for Hero Section
// =================================
const heroVisual = document.querySelector('.code-block');
const heroSection = document.querySelector('.hero');

if (heroVisual && heroSection) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        heroVisual.style.transform = `perspective(1000px) rotateY(-5deg) rotateX(5deg) translateY(${rate}px)`;
    });
}

// =================================
// 13. Floating Particles Animation
// =================================
const floatingParticles = document.querySelectorAll('.floating-particle');

floatingParticles.forEach((particle, index) => {
    particle.style.animationDelay = `${index * 2}s`;
    particle.style.animationDuration = `${15 + Math.random() * 10}s`;
});

// =================================
// 14. Mouse Move Effect for Hero
// =================================
if (heroVisual) {
    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        heroVisual.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
        heroVisual.style.transform = 'perspective(1000px) rotateY(-5deg) rotateX(5deg)';
    });
}

// =================================
// 15. Scroll Progress Indicator
// =================================
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.innerHTML = '<div class="scroll-progress-bar"></div>';
document.body.appendChild(scrollProgress);

const progressBar = document.querySelector('.scroll-progress-bar');
if (progressBar) {
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // Add styles for scroll progress
    const progressStyles = document.createElement('style');
    progressStyles.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            z-index: 10000;
            background: rgba(108, 92, 231, 0.1);
        }
        .scroll-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #667eea, #764ba2);
            width: 0;
            transition: width 0.1s;
        }
    `;
    document.head.appendChild(progressStyles);
}

// =================================
// 16. Loading Animation
// =================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add loading styles
    const loadingStyles = document.createElement('style');
    loadingStyles.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s;
        }
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(loadingStyles);
});

// =================================
// 17. Keyboard Navigation Support
// =================================
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// =================================
// 18. Back to Top Button
// =================================
const backToTopBtn = document.createElement('button');
backToTopBtn.className = 'back-to-top';
backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
document.body.appendChild(backToTopBtn);

// Add styles for back to top button
const backToTopStyles = document.createElement('style');
backToTopStyles.textContent = `
    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s;
        z-index: 9999;
        box-shadow: 0 5px 20px rgba(108, 92, 231, 0.4);
    }
    .back-to-top.visible {
        opacity: 1;
        visibility: visible;
    }
    .back-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px rgba(108, 92, 231, 0.6);
    }
`;
document.head.appendChild(backToTopStyles);

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

// =================================
// 19. Certification Links Handler
// =================================
document.querySelectorAll('.certification-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const certTitle = link.closest('.certification-content').querySelector('.certification-title').textContent;
        showNotification(`Opening certificate for: ${certTitle}`, 'info');
        // Here you would add actual link functionality
    });
});

// =================================
// 20. Performance Optimization
// =================================
// Lazy load images when they come into view
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// =================================
// 21. Console Easter Egg
// =================================
console.log('%c🚀 Welcome to my portfolio!', 'color: #6c5ce7; font-size: 20px; font-weight: bold;');
console.log('%cInterested in the code? Check out my GitHub!', 'color: #a29bfe; font-size: 14px;');

// =================================
// GitHub Repositories Integration
// =================================
const GITHUB_USERNAME = 'Rajvirsinghkanwar';

async function fetchGitHubProjects() {
    const projectsGrid = document.getElementById('github-projects');
    if (!projectsGrid) return;

    try {
        // Fetch repositories from GitHub API
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc&per_page=100`,
            {
                headers: {
                    'Accept': 'application/vnd.github.v3+json'
                }
            }
        );
        
        if (!response.ok) {
            console.log('GitHub API error:', response.status);
            return;
        }
        
        const repos = await response.json();
        
        if (!Array.isArray(repos)) {
            console.log('GitHub returned error object');
            return;
        }
        
        // Clear container (removes placeholder projects)
        projectsGrid.innerHTML = '';
        
        // Filter out forked repos and excluded projects
        const publicRepos = repos.filter(repo => !repo.fork);
        
        const excludedProjects = ['OS-project-Round-Robin-Algorithm', 'PascalTriangle'];
        const filteredRepos = publicRepos.filter(repo => {
            const repoName = repo.name.toLowerCase();
            return !excludedProjects.some(excluded => repoName.includes(excluded.toLowerCase()));
        });
        
        if (filteredRepos.length === 0) {
            return;
        }
        
        // Create project cards for each repository
        filteredRepos.slice(0, 6).forEach((repo, index) => {
            const projectCard = createProjectCard(repo, index);
            projectsGrid.appendChild(projectCard);
        });
        
        // Observe for scroll animations
        setTimeout(() => {
            projectsGrid.querySelectorAll('[data-animate]').forEach(el => {
                animateOnScroll.observe(el);
            });
        }, 100);
        
    } catch (error) {
        console.error('Error fetching GitHub projects:', error);
    }
}



function createProjectCard(repo, index) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-animate', 'fade-up');
    card.style.animationDelay = `${index * 100}ms`;
    
    // Get appropriate icon based on language or repo topic
    const icon = getProjectIcon(repo);
    
    // Get language color
    const languageColor = getLanguageColor(repo.language);
    
    card.innerHTML = `
        <div class="project-image">
            <div class="project-placeholder">
                <i class="${icon}"></i>
            </div>
            <div class="project-overlay">
                <div class="project-links">
                    ${(repo.homepage && repo.homepage !== '') ? `<a href="${repo.homepage}" class="project-link" aria-label="View Demo" target="_blank" rel="noopener noreferrer"><i class="fas fa-external-link-alt"></i></a>` : ''}
                    <a href="${repo.html_url}" class="project-link" aria-label="View Code" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i></a>
                </div>
            </div>
        </div>
        <div class="project-content">
            <h3 class="project-title">${escapeHtml(repo.name)}</h3>
            <p class="project-description">
                ${repo.description ? escapeHtml(repo.description) : 'No description available for this project.'}
            </p>
            <div class="project-stats">
                ${repo.language ? `
                    <span>
                        <span class="language-dot" style="background-color: ${languageColor}"></span>
                        ${repo.language}
                    </span>
                ` : ''}
                <span><i class="far fa-star"></i> ${repo.stargazers_count}</span>
                <span><i class="far fa-fork"></i> ${repo.forks_count}</span>
            </div>
            <div class="project-tech">
                ${getTopicTags(repo.topics)}
            </div>
        </div>
    `;
    
    return card;
}

function getProjectIcon(repo) {
    // Map languages to icons
    const languageIcons = {
        'JavaScript': 'fab fa-js',
        'TypeScript': 'fab fa-js-square',
        'Python': 'fab fa-python',
        'Java': 'fab fa-java',
        'C++': 'fas fa-code',
        'C#': 'fas fa-code',
        'Go': 'fas fa-code',
        'Rust': 'fas fa-cog',
        'PHP': 'fab fa-php',
        'Ruby': 'gem',
        'Swift': 'fab fa-swift',
        'Kotlin': 'fab fa-android',
        'HTML': 'fab fa-html5',
        'CSS': 'fab fa-css3-alt',
        'Shell': 'fas fa-terminal'
    };
    
    if (repo.language && languageIcons[repo.language]) {
        return languageIcons[repo.language];
    }
    
    // Check topics for relevant icons
    if (repo.topics && repo.topics.length > 0) {
        const topics = repo.topics.join(' ').toLowerCase();
        if (topics.includes('react') || topics.includes('vue') || topics.includes('angular')) {
            return 'fab fa-react';
        }
        if (topics.includes('node') || topics.includes('express')) {
            return 'fab fa-node-js';
        }
        if (topics.includes('security') || topics.includes('cybersecurity')) {
            return 'fas fa-shield-alt';
        }
        if (topics.includes('machine-learning') || topics.includes('ai') || topics.includes('tensorflow')) {
            return 'fas fa-brain';
        }
        if (topics.includes('web')) {
            return 'fas fa-globe';
        }
        if (topics.includes('api')) {
            return 'fas fa-plug';
        }
    }
    
    return 'fas fa-code';
}

function getLanguageColor(language) {
    const colors = {
        'JavaScript': '#f7df1e',
        'TypeScript': '#3178c6',
        'Python': '#3572A5',
        'Java': '#b07219',
        'C++': '#f34b7d',
        'C#': '#178600',
        'Go': '#00ADD8',
        'Rust': '#dea584',
        'PHP': '#4F5D95',
        'Ruby': '#701516',
        'Swift': '#F05138',
        'Kotlin': '#A97BFF',
        'HTML': '#e34c26',
        'CSS': '#563d7c',
        'Shell': '#89e051'
    };
    
    return colors[language] || '#8b949e';
}

function getTopicTags(topics) {
    if (!topics || topics.length === 0) return '';
    
    return topics.slice(0, 4).map(topic => 
        `<span>${escapeHtml(topic)}</span>`
    ).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// =================================
// Initialize All Functionality
// =================================
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('[data-animate]').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                animateOnScroll.observe(el);
            }
        });
    }, 100);
    
    // Fetch GitHub projects
    fetchGitHubProjects();
});

// Also try on window load as backup
window.addEventListener('load', () => {
    fetchGitHubProjects();
});

// =================================
// Resize Handler for Responsive Design
// =================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Reinitialize any resize-dependent functionality
        animateSkillBars();
    }, 250);
});

// =================================
// Accessibility Improvements
// =================================
document.querySelectorAll('.btn, .nav-link, .social-link, .project-link').forEach(el => {
    el.addEventListener('focus', function() {
        this.style.outline = '2px solid #6c5ce7';
        this.style.outlineOffset = '2px';
    });
    
    el.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

// =================================
// Print Styles Handler
// =================================
window.addEventListener('beforeprint', () => {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

// Add print-specific styles
const printStyles = document.createElement('style');
printStyles.media = 'print';
printStyles.textContent = `
    .navbar, .scroll-progress, .back-to-top, .floating-elements, .scroll-indicator {
        display: none !important;
    }
    body {
        background: white !important;
        color: black !important;
    }
`;
document.head.appendChild(printStyles);

// =================================
// Interactive Platform Cards
// =================================
document.addEventListener('DOMContentLoaded', () => {
    const platformCards = document.querySelectorAll('.platform-card');
    
    platformCards.forEach(card => {
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
        
        // Add click ripple effect
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple-effect';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
});