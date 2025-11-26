// Main JavaScript for GameArena Landing Page

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeParallaxEffects();
    initializeAnimations();
    initializeCounters();
    initializeTabs();
    initializeMobileMenu();
    initializeScrollEffects();
    initializeLiveUpdates();
    initializeInteractiveElements();
});

// Navigation Functions
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link highlighting
    window.addEventListener('scroll', () => {
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

// Mobile Menu Functions
function initializeMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Parallax Effects
function initializeParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax-bg, .parallax-bg-2, .parallax-bg-3, .parallax-bg-4');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        parallaxElements.forEach((element) => {
            const parent = element.parentElement;
            const parentTop = parent.offsetTop;
            const parentHeight = parent.offsetHeight;
            
            // Check if section is in view
            if (scrollTop + windowHeight > parentTop && scrollTop < parentTop + parentHeight) {
                // Calculate relative scroll position
                // 0 means section top is at viewport top
                const relativeScroll = scrollTop - parentTop;
                const speed = 0.2; // Reduced speed to prevent running out of background
                
                // Move background slower than scroll (parallax effect)
                // We use relativeScroll * speed to offset the background
                const yPos = relativeScroll * speed;
                
                element.style.transform = `translateY(${yPos}px)`;
            }
        });
    });

    // Mouse movement parallax for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const xPercent = (clientX / innerWidth - 0.5) * 2;
            const yPercent = (clientY / innerHeight - 0.5) * 2;
            
            const parallaxBg = heroSection.querySelector('.parallax-bg');
            if (parallaxBg) {
                parallaxBg.style.transform = `translate(${xPercent * 20}px, ${yPercent * 20}px)`;
            }
        });
    }
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Stagger animations for card grids
                if (entry.target.classList.contains('tournaments-grid') || 
                    entry.target.classList.contains('matches-grid') ||
                    entry.target.classList.contains('games-grid') ||
                    entry.target.classList.contains('clubs-grid')) {
                    animateCardGrid(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe sections for animations
    document.querySelectorAll('section, .tournaments-grid, .matches-grid, .games-grid, .clubs-grid').forEach(el => {
        observer.observe(el);
    });

    // Add CSS for animations
    addAnimationStyles();
}

function animateCardGrid(grid) {
    const cards = grid.children;
    Array.from(cards).forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .tournaments-grid > *,
        .matches-grid > *,
        .games-grid > *,
        .clubs-grid > * {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        section {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.8s ease;
        }
        
        section.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// Counter Animation Functions
function initializeCounters() {
    const counterElements = document.querySelectorAll('[data-count]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.7 });

    counterElements.forEach(el => {
        counterObserver.observe(el);
    });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = formatNumber(Math.floor(current));
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
}

// Tab Functions
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;
            
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update leaderboard content (mock implementation)
            updateLeaderboardContent(targetTab);
        });
    });
}

function updateLeaderboardContent(gameType) {
    // Mock leaderboard data update
    const leaderboardTable = document.querySelector('.leaderboard-table');
    
    // Add loading animation
    leaderboardTable.style.opacity = '0.5';
    
    setTimeout(() => {
        // Simulate data update
        leaderboardTable.style.opacity = '1';
        console.log(`Updated leaderboard for: ${gameType}`);
    }, 500);
}

// Scroll Effects
function initializeScrollEffects() {
    // Progress bars animation
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 200);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    // Scroll to top button
    createScrollToTopButton();
}

function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #00f5ff, #ff006e);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        font-size: 1.2rem;
    `;

    document.body.appendChild(scrollBtn);

    // Show/hide scroll button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });

    // Scroll to top functionality
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Live Updates Simulation
function initializeLiveUpdates() {
    // Update live match scores
    updateLiveScores();
    setInterval(updateLiveScores, 30000); // Update every 30 seconds

    // Update viewer counts
    updateViewerCounts();
    setInterval(updateViewerCounts, 10000); // Update every 10 seconds

    // Update tournament status
    updateTournamentStatus();
    setInterval(updateTournamentStatus, 60000); // Update every minute
}

function updateLiveScores() {
    const liveMatches = document.querySelectorAll('.match-card .match-status.live');
    
    liveMatches.forEach(match => {
        const scoreElements = match.closest('.match-card').querySelectorAll('.score');
        if (scoreElements.length >= 2 && Math.random() > 0.7) {
            // Randomly update scores occasionally
            const currentScore1 = parseInt(scoreElements[0].textContent);
            const currentScore2 = parseInt(scoreElements[1].textContent);
            
            if (Math.random() > 0.5) {
                scoreElements[0].textContent = currentScore1 + 1;
                animateScoreUpdate(scoreElements[0]);
            } else {
                scoreElements[1].textContent = currentScore2 + 1;
                animateScoreUpdate(scoreElements[1]);
            }
        }
    });
}

function animateScoreUpdate(element) {
    element.style.transform = 'scale(1.2)';
    element.style.color = '#ffaa00';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
        element.style.color = '#00f5ff';
    }, 500);
}

function updateViewerCounts() {
    const viewerElements = document.querySelectorAll('.match-viewers span');
    
    viewerElements.forEach(element => {
        const currentCount = parseInt(element.textContent.replace(/,/g, ''));
        const variation = Math.floor(Math.random() * 1000) - 500; // ±500 viewers
        const newCount = Math.max(1000, currentCount + variation);
        element.textContent = newCount.toLocaleString() + ' viewers';
    });
}

function updateTournamentStatus() {
    // Mock tournament progress updates
    const progressBars = document.querySelectorAll('.tournament-card .progress-fill');
    
    progressBars.forEach(bar => {
        const currentWidth = parseInt(bar.style.width);
        if (currentWidth < 100 && Math.random() > 0.8) {
            const newWidth = Math.min(100, currentWidth + Math.floor(Math.random() * 5));
            bar.style.width = newWidth + '%';
        }
    });
}

// Interactive Elements
function initializeInteractiveElements() {
    // Card hover effects
    initializeCardEffects();
    
    // Button interactions
    initializeButtonEffects();
    
    // Tournament registration
    initializeTournamentRegistration();
    
    // Live match watching
    initializeLiveWatching();
}

function initializeCardEffects() {
    const cards = document.querySelectorAll('.tournament-card, .match-card, .game-card, .club-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function initializeButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Ripple effect
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function initializeTournamentRegistration() {
    const registerButtons = document.querySelectorAll('.btn:contains("Register")');
    
    registerButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            showRegistrationModal();
        });
    });
}

function initializeLiveWatching() {
    const watchButtons = document.querySelectorAll('.btn:contains("Watch")');
    
    watchButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            showLiveStreamModal();
        });
    });
}

// Modal Functions
function showRegistrationModal() {
    const modal = createModal('Tournament Registration', `
        <div class="modal-content">
            <h3>Join the Tournament</h3>
            <form class="registration-form">
                <input type="text" placeholder="Player Name" required>
                <input type="email" placeholder="Email" required>
                <select required>
                    <option value="">Select Skill Level</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="pro">Professional</option>
                </select>
                <button type="submit" class="btn btn-primary">Register Now</button>
            </form>
        </div>
    `);
    
    modal.querySelector('.registration-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showSuccessMessage('Registration successful! Check your email for details.');
        closeModal(modal);
    });
}

function showLiveStreamModal() {
    const modal = createModal('Live Stream', `
        <div class="modal-content">
            <div class="stream-player">
                <div class="stream-placeholder">
                    <i class="fas fa-play-circle" style="font-size: 4rem; color: #00f5ff;"></i>
                    <p>Live Stream Would Play Here</p>
                    <p>Connect to your Laravel backend to integrate with actual streaming services</p>
                </div>
            </div>
            <div class="stream-chat">
                <div class="chat-messages">
                    <div class="chat-message">
                        <strong>ProGamer_X:</strong> Amazing play!
                    </div>
                    <div class="chat-message">
                        <strong>SkillMaster:</strong> This is intense!
                    </div>
                    <div class="chat-message">
                        <strong>EliteShooter:</strong> Let's go team!
                    </div>
                </div>
                <div class="chat-input">
                    <input type="text" placeholder="Type a message...">
                    <button class="btn btn-primary">Send</button>
                </div>
            </div>
        </div>
    `);
}

function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    modal.innerHTML = `
        <div class="modal" style="
            background: linear-gradient(135deg, #1a1a2e 0%, #0a0a0f 100%);
            border-radius: 20px;
            padding: 30px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            border: 1px solid rgba(255, 255, 255, 0.1);
            position: relative;
        ">
            <button class="close-modal" style="
                position: absolute;
                top: 15px;
                right: 15px;
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
            ">&times;</button>
            <h2 style="color: #00f5ff; margin-bottom: 20px;">${title}</h2>
            ${content}
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal functionality
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('close-modal')) {
            closeModal(modal);
        }
    });

    return modal;
}

function closeModal(modal) {
    modal.style.opacity = '0';
    setTimeout(() => modal.remove(), 300);
}

function showSuccessMessage(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4caf50, #45a049);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10001;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Performance Optimizations
function initializePerformanceOptimizations() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(() => {
                // Scroll-dependent functions here
                scrollTimeout = null;
            }, 16); // ~60fps
        }
    });
}

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Initialize performance optimizations
initializePerformanceOptimizations();

// Add additional modal styles
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .registration-form {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
    
    .registration-form input,
    .registration-form select {
        padding: 12px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        font-family: 'Rajdhani', sans-serif;
    }
    
    .registration-form input::placeholder {
        color: #b0b3b8;
    }
    
    .stream-player {
        background: #000;
        height: 300px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 20px;
    }
    
    .stream-placeholder p {
        color: #b0b3b8;
        margin: 5px 0;
    }
    
    .stream-chat {
        height: 200px;
        display: flex;
        flex-direction: column;
    }
    
    .chat-messages {
        flex: 1;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        padding: 15px;
        overflow-y: auto;
        margin-bottom: 10px;
    }
    
    .chat-message {
        color: #b0b3b8;
        margin-bottom: 8px;
    }
    
    .chat-message strong {
        color: #00f5ff;
    }
    
    .chat-input {
        display: flex;
        gap: 10px;
    }
    
    .chat-input input {
        flex: 1;
        padding: 10px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.1);
        color: white;
    }
    
    .modal-overlay {
        animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(modalStyles);

console.log('Gamestival Landing Page Initialized Successfully! 🎮');