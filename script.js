// Birthday Website Interactive Features

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Surprise Opening Animation
function setupSurpriseAnimation() {
    const surpriseOverlay = document.getElementById('surpriseOverlay');
    const revealBtn = document.getElementById('revealBtn');
    
    // Prevent scrolling while surprise is showing
    document.body.style.overflow = 'hidden';
    
    revealBtn.addEventListener('click', function() {
        // Add click effect
        this.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            // Create explosion effect
            createSurpriseExplosion();
            
            // Hide surprise overlay
            setTimeout(() => {
                surpriseOverlay.classList.add('hidden');
                document.body.style.overflow = 'auto';
                
                // Show celebration message
                setTimeout(() => {
                    showRandomMessage();
                }, 1000);
            }, 1000);
        }, 200);
    });
    
    // Auto-reveal after 10 seconds if user doesn't click
    setTimeout(() => {
        if (!surpriseOverlay.classList.contains('hidden')) {
            revealBtn.click();
        }
    }, 10000);
}

function createSurpriseExplosion() {
    const surpriseContent = document.querySelector('.surprise-content');
    const explosionEmojis = ['🎉', '🎊', '✨', '🌟', '💫', '🎈', '🎁', '💚', '💕', '🌸'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = explosionEmojis[Math.floor(Math.random() * explosionEmojis.length)];
            emoji.style.position = 'absolute';
            emoji.style.fontSize = '2rem';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '10001';
            
            const rect = surpriseContent.getBoundingClientRect();
            emoji.style.left = rect.left + rect.width / 2 + 'px';
            emoji.style.top = rect.top + rect.height / 2 + 'px';
            
            const angle = (i / 20) * Math.PI * 2;
            const distance = 150 + Math.random() * 100;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            emoji.style.animation = `surpriseExplode 2s ease-out forwards`;
            emoji.style.setProperty('--endX', endX + 'px');
            emoji.style.setProperty('--endY', endY + 'px');
            
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                emoji.remove();
            }, 2000);
        }, i * 50);
    }
    
    // Add CSS for surprise explosion
    if (!document.querySelector('#surpriseExplodeStyle')) {
        const style = document.createElement('style');
        style.id = 'surpriseExplodeStyle';
        style.textContent = `
            @keyframes surpriseExplode {
                0% {
                    transform: translate(0, 0) scale(1) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--endX), var(--endY)) scale(0) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function initializeWebsite() {
    // Initialize all features
    setupSurpriseAnimation();
    setupMusicControl();
    setupCandleBlowing();
    setupScrollAnimations();
    setupInteractiveElements();
    setupCurrentYear();
    createFloatingElements();
    setupPageLoader();
    setupConfetti();
    setupMobileOptimizations();
}

// Music Control Functionality
function setupMusicControl() {
    const musicBtn = document.getElementById('musicToggle');
    const audio = document.getElementById('birthdayMusic');
    let isPlaying = false;

    // Create a simple birthday tune using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    musicBtn.addEventListener('click', function() {
        if (!isPlaying) {
            playBirthdayTune();
            musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
            musicBtn.style.background = 'linear-gradient(45deg, #FF69B4, #FFB6C1)';
            isPlaying = true;
        } else {
            stopBirthdayTune();
            musicBtn.innerHTML = '<i class="fas fa-music"></i>';
            musicBtn.style.background = 'linear-gradient(45deg, #8FBC8F, #98FB98)';
            isPlaying = false;
        }
    });

    let oscillator;
    let gainNode;

    function playBirthdayTune() {
        // Simple melody notes for "Happy Birthday"
        const notes = [
            { freq: 261.63, duration: 500 }, // C
            { freq: 261.63, duration: 500 }, // C
            { freq: 293.66, duration: 1000 }, // D
            { freq: 261.63, duration: 1000 }, // C
            { freq: 349.23, duration: 1000 }, // F
            { freq: 329.63, duration: 2000 }, // E
        ];

        let currentNote = 0;
        
        function playNote() {
            if (currentNote >= notes.length) {
                currentNote = 0; // Loop the melody
            }
            
            if (!isPlaying) return;
            
            oscillator = audioContext.createOscillator();
            gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(notes[currentNote].freq, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + notes[currentNote].duration / 1000);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + notes[currentNote].duration / 1000);
            
            currentNote++;
            
            setTimeout(playNote, notes[currentNote - 1].duration);
        }
        
        playNote();
    }

    function stopBirthdayTune() {
        if (oscillator) {
            oscillator.stop();
        }
    }
}

// Candle Blowing Animation
function setupCandleBlowing() {
    const blowBtn = document.getElementById('blowCandles');
    const wishMessage = document.getElementById('wishMessage');
    const candles = document.querySelectorAll('.candle');
    
    blowBtn.addEventListener('click', function() {
        // Add blowing animation
        blowBtn.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            blowBtn.style.transform = 'scale(1)';
        }, 150);
        
        // Blow out candles one by one
        candles.forEach((candle, index) => {
            setTimeout(() => {
                candle.classList.add('blown');
                
                // Add smoke effect
                const smoke = document.createElement('div');
                smoke.className = 'smoke-effect';
                smoke.innerHTML = '💨';
                smoke.style.position = 'absolute';
                smoke.style.top = '-30px';
                smoke.style.left = '50%';
                smoke.style.transform = 'translateX(-50%)';
                smoke.style.fontSize = '20px';
                smoke.style.animation = 'smoke 2s ease-out forwards';
                candle.appendChild(smoke);
                
                setTimeout(() => {
                    smoke.remove();
                }, 2000);
            }, index * 500);
        });
        
        // Show wish message
        setTimeout(() => {
            wishMessage.style.display = 'block';
            blowBtn.style.display = 'none';
            
            // Trigger confetti
            createConfetti();
            
            // Add sparkle effects
            createSparkles();
        }, 1500);
    });
}

// Scroll Animations
function setupScrollAnimations() {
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
    
    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll('.message-card, .love-note, .photo-frame');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Interactive Elements
function setupInteractiveElements() {
    // Add click effects to message cards
    const messageCards = document.querySelectorAll('.message-card');
    messageCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
            }, 200);
        });
    });
    
    // Add hover effects to characters
    const characters = document.querySelectorAll('.character');
    characters.forEach(character => {
        character.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        character.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add click effects to love notes
    const loveNotes = document.querySelectorAll('.love-note');
    loveNotes.forEach(note => {
        note.addEventListener('click', function() {
            // Create heart explosion
            createHeartExplosion(this);
        });
    });
    
    // Add interactive photo frames
    const photoFrames = document.querySelectorAll('.photo-frame');
    photoFrames.forEach(frame => {
        frame.addEventListener('click', function() {
            this.style.transform = 'rotate(0deg) scale(1.1)';
            
            setTimeout(() => {
                this.style.transform = 'rotate(2deg) scale(1.05)';
            }, 300);
        });
    });
}

// Set Current Year
function setupCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Create Floating Elements
function createFloatingElements() {
    const container = document.querySelector('.floating-hearts');
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.innerHTML = Math.random() > 0.5 ? '🌸' : '🦋';
            element.style.position = 'absolute';
            element.style.left = Math.random() * 100 + '%';
            element.style.top = '100%';
            element.style.fontSize = '20px';
            element.style.pointerEvents = 'none';
            element.style.animation = 'floatUp 4s ease-out forwards';
            
            container.appendChild(element);
            
            setTimeout(() => {
                element.remove();
            }, 4000);
        }
    }, 2000);
    
    // Add CSS for float up animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Page Loader
function setupPageLoader() {
    // Create loader
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = '<div class="loader-heart">💚</div>';
    document.body.appendChild(loader);
    
    // Hide loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1000);
    });
}

// Confetti System
function setupConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    document.body.appendChild(confettiContainer);
}

function createConfetti() {
    const container = document.querySelector('.confetti-container');
    const colors = ['#8FBC8F', '#98FB98', '#90EE90', '#F5F5DC', '#DDD6C7'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            
            container.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 100);
    }
}

// Heart Explosion Effect
function createHeartExplosion(element) {
    const hearts = ['💚', '💖', '💕', '💗', '🌿'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + rect.height / 2 + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        
        const angle = (i / 8) * Math.PI * 2;
        const distance = 100;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        heart.style.animation = `heartExplode 1s ease-out forwards`;
        heart.style.setProperty('--endX', endX + 'px');
        heart.style.setProperty('--endY', endY + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
    
    // Add CSS for heart explosion
    if (!document.querySelector('#heartExplodeStyle')) {
        const style = document.createElement('style');
        style.id = 'heartExplodeStyle';
        style.textContent = `
            @keyframes heartExplode {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--endX), var(--endY)) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Sparkle Effects
function createSparkles() {
    const cake = document.querySelector('.birthday-cake');
    const sparkles = ['✨', '⭐', '🌟', '💫'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'absolute';
            sparkle.style.left = Math.random() * 200 + 'px';
            sparkle.style.top = Math.random() * 150 + 'px';
            sparkle.style.fontSize = '16px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'sparkle 2s ease-out forwards';
            
            cake.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, i * 200);
    }
    
    // Add CSS for sparkle animation
    if (!document.querySelector('#sparkleStyle')) {
        const style = document.createElement('style');
        style.id = 'sparkleStyle';
        style.textContent = `
            @keyframes sparkle {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: scale(1.2) rotate(180deg);
                    opacity: 1;
                }
                100% {
                    transform: scale(0) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Enhanced Mobile Optimizations
function setupMobileOptimizations() {
    // Detect if device is mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    
    if (isMobile) {
        // Add mobile-specific class
        document.body.classList.add('mobile-device');
        
        if (isIOS) {
            document.body.classList.add('ios-device');
            setupIOSOptimizations();
        }
        
        setupMobileInteractions();
        setupTouchGestures();
        optimizeForMobile();
    }
}

function setupIOSOptimizations() {
    // Prevent zoom on input focus
    const viewport = document.querySelector('meta[name=viewport]');
    if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
    
    // Handle iOS safe areas
    const style = document.createElement('style');
    style.textContent = `
        @supports (padding: max(0px)) {
            .hero-section {
                padding-top: max(20px, env(safe-area-inset-top));
            }
            
            .surprise-content {
                padding-top: max(40px, calc(40px + env(safe-area-inset-top)));
            }
        }
    `;
    document.head.appendChild(style);
}

function setupMobileInteractions() {
    // Enhanced touch feedback for mobile devices
    const interactiveElements = document.querySelectorAll('.message-card, .love-note, .photo-frame, .blow-candles-btn, .reveal-btn');
    
    interactiveElements.forEach(element => {
        // Touch start feedback
        element.addEventListener('touchstart', function(e) {
            this.style.transform = 'scale(0.98)';
            this.style.transition = 'transform 0.1s ease';
            
            // Add haptic feedback if available
            if (navigator.vibrate) {
                navigator.vibrate(10);
            }
        }, { passive: true });
        
        // Touch end feedback
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
                this.style.transition = 'transform 0.3s ease';
            }, 100);
        }, { passive: true });
        
        // Prevent touch callout on iOS
        element.style.webkitTouchCallout = 'none';
        element.style.webkitUserSelect = 'none';
    });
}

function setupTouchGestures() {
    // Double tap to show photo overlay on mobile
    const photoFrames = document.querySelectorAll('.photo-frame');
    
    photoFrames.forEach(frame => {
        let lastTap = 0;
        
        frame.addEventListener('touchend', function(e) {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            
            if (tapLength < 500 && tapLength > 0) {
                // Double tap detected
                e.preventDefault();
                const overlay = this.querySelector('.photo-overlay');
                if (overlay) {
                    overlay.style.transform = overlay.style.transform === 'translateY(0px)' ? 'translateY(100%)' : 'translateY(0px)';
                }
                
                // Add haptic feedback
                if (navigator.vibrate) {
                    navigator.vibrate([50, 50, 50]);
                }
            }
            
            lastTap = currentTime;
        });
    });
}

function optimizeForMobile() {
    // Optimize animations for mobile performance
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (reducedMotion) {
        // Disable complex animations for users who prefer reduced motion
        const style = document.createElement('style');
        style.textContent = `
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Lazy load images for better performance
    const images = document.querySelectorAll('.gallery-image');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Don't set opacity to 0 initially - causes mobile issues
                    img.style.transition = 'opacity 0.3s ease';
                    
                    // Check if image is already loaded
                    if (img.complete && img.naturalHeight !== 0) {
                        img.style.opacity = '1';
                    } else {
                        img.onload = () => {
                            img.style.opacity = '1';
                        };
                        
                        img.onerror = () => {
                            console.warn('Failed to load image:', img.src);
                            img.style.opacity = '1'; // Show broken image instead of hiding
                        };
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px' // Load images 50px before they come into view
        });
        
        images.forEach(img => {
            // Ensure images are visible by default
            img.style.opacity = '1';
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.style.opacity = '1';
        });
    }
}

// Touch and Mobile Interactions (Legacy)
function setupMobileInteractionsLegacy() {
    // Add touch feedback for mobile devices
    const interactiveElements = document.querySelectorAll('.message-card, .love-note, .photo-frame, .blow-candles-btn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Initialize mobile interactions (Legacy support)
if ('ontouchstart' in window) {
    setupMobileInteractionsLegacy();
}

// Smooth Scrolling
function setupSmoothScrolling() {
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

// Initialize smooth scrolling
setupSmoothScrolling();

// Keyboard Accessibility
document.addEventListener('keydown', function(e) {
    // Space or Enter to blow candles
    if ((e.code === 'Space' || e.code === 'Enter') && e.target.id === 'blowCandles') {
        e.preventDefault();
        e.target.click();
    }
    
    // M key to toggle music
    if (e.code === 'KeyM' && !e.target.matches('input, textarea')) {
        document.getElementById('musicToggle').click();
    }
});

// Performance Optimization
function optimizePerformance() {
    // Throttle scroll events
    let ticking = false;
    
    function updateScrollEffects() {
        // Add any scroll-based effects here
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });
}

// Initialize performance optimizations
optimizePerformance();

// Error Handling
window.addEventListener('error', function(e) {
    console.log('An error occurred, but the birthday celebration continues!', e.error);
});

// Celebration Messages
const celebrationMessages = [
    "You're absolutely amazing! 🌟",
    "Hope your day is as beautiful as you are! 🌸",
    "Sending you lots of love and birthday wishes! 💕",
    "May all your dreams come true this year! ✨",
    "You deserve all the happiness in the world! 🎉"
];

// Random celebration message
function showRandomMessage() {
    const message = celebrationMessages[Math.floor(Math.random() * celebrationMessages.length)];
    
    // Create toast notification
    const toast = document.createElement('div');
    toast.innerHTML = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, #8FBC8F, #98FB98);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 1000;
        animation: slideDown 0.5s ease, slideUp 0.5s ease 2.5s forwards;
        box-shadow: 0 4px 15px rgba(143, 188, 143, 0.3);
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
    
    // Add CSS for toast animations
    if (!document.querySelector('#toastStyle')) {
        const style = document.createElement('style');
        style.id = 'toastStyle';
        style.textContent = `
            @keyframes slideDown {
                from { transform: translateX(-50%) translateY(-100%); }
                to { transform: translateX(-50%) translateY(0); }
            }
            @keyframes slideUp {
                from { transform: translateX(-50%) translateY(0); }
                to { transform: translateX(-50%) translateY(-100%); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Show random messages periodically
setInterval(showRandomMessage, 15000);

// Initial message after page loads
setTimeout(showRandomMessage, 3000);

console.log('🎉 Happy Birthday! The celebration has begun! 🎂');