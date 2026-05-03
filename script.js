// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Add styles for active nav links in mobile if needed
        if (navLinks.classList.contains('active')) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '80px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 10, 12, 0.95)';
            navLinks.style.padding = '20px';
            navLinks.style.textAlign = 'center';
        } else {
            navLinks.style.display = 'none';
        }
    });
}

// Social Login Simulation
function simulateSocialLogin(provider) {
    const loader = document.getElementById('login-loader');
    const providerName = document.getElementById('provider-name');
    
    if (loader && providerName) {
        providerName.textContent = provider;
        loader.style.display = 'flex';
        
        // Simulate connection delay
        setTimeout(() => {
            loader.innerHTML = `
                <div class="loader-content">
                    <i class="fas fa-check-circle" style="font-size: 3rem; color: #00ff88; margin-bottom: 20px;"></i>
                    <p>Welcome, Player!</p>
                    <p style="font-size: 0.9rem; color: #a0a0a0;">Redirecting to your dashboard...</p>
                </div>
            `;
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 2000);
    }
}

// Password Visibility Toggle
function togglePassword(inputId) {
    const passwordInput = document.getElementById(inputId);
    const toggleIcon = passwordInput.nextElementSibling;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}

// Form Validation Logic
const authForms = document.querySelectorAll('.auth-form');
authForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Determine if it's Login or Signup
        const isSignup = form.closest('.auth-card').querySelector('h1').textContent.includes('Create');
        
        if (isSignup) {
            handleSignup(form);
        } else {
            handleLogin(form);
        }
    });
});

function handleLogin(form) {
    const usernameInput = form.querySelector('#email');
    const passwordInput = form.querySelector('#password');
    const errorMsg = document.getElementById('error-msg');
    
    if (usernameInput && passwordInput && errorMsg) {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // Check for specific demo credentials OR locally saved user
        const savedUser = JSON.parse(localStorage.getItem('user'));
        
        if ((username === "admin" && password === "1234") || 
            (savedUser && username === savedUser.username && password === savedUser.password)) {
            errorMsg.style.display = 'none';
            // Save current user session
            localStorage.setItem('currentUser', JSON.stringify({
                username: username,
                email: savedUser ? savedUser.email : 'admin@3rdweb.com'
            }));
            handleSuccessfulAuth(form, "Welcome, Player!", 'profile.html');
        } else {
            errorMsg.textContent = "Invalid username or password";
            errorMsg.style.display = 'block';
            resetBtn(form);
        }
    }
}

function handleSignup(form) {
    const username = form.querySelector('#username').value.trim();
    const email = form.querySelector('#email').value.trim();
    const password = form.querySelector('#password').value.trim();
    const terms = form.querySelector('#terms').checked;
    const msg = document.getElementById('signup-msg');

    if (!username || !email || !password || !terms) {
        msg.style.color = "#ff4d4d";
        msg.textContent = "All fields and terms are required";
        msg.style.display = 'block';
        return;
    }

    if (password.length < 6) {
        msg.style.color = "#ff4d4d";
        msg.textContent = "Password must be at least 6 characters";
        msg.style.display = 'block';
        return;
    }

    // Save user locally (demo only)
    const user = { username, email, password };
    localStorage.setItem('user', JSON.stringify(user));

    msg.style.color = "#00ff88";
    msg.textContent = "Account created successfully! You can now login.";
    msg.style.display = 'block';

    handleSuccessfulAuth(form, "Profile Initialized!", 'login.html');
}

function resetBtn(form) {
    const btn = form.querySelector('button[type="submit"]');
    if (btn.id === 'watch-trailer') return;
    btn.innerHTML = btn.textContent.includes('Create') ? 'Initialize Profile' : 'Authorize Access';
    btn.disabled = false;
}

function handleSuccessfulAuth(form, successText, redirectUrl = 'index.html') {
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;
    
    setTimeout(() => {
        const loader = document.getElementById('login-loader');
        if (loader) {
            loader.style.display = 'flex';
            
            setTimeout(() => {
                loader.innerHTML = `
                    <div class="loader-content">
                        <i class="fas fa-check-circle" style="font-size: 3rem; color: #00ff88; margin-bottom: 20px;"></i>
                        <p>${successText}</p>
                        <p style="font-size: 0.9rem; color: #a0a0a0;">Syncing your game data...</p>
                    </div>
                `;
                setTimeout(() => {
                    window.location.href = redirectUrl;
                }, 1500);
            }, 2000);
        }
    }, 1500);
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            // Close mobile menu if open
            navLinks.classList.remove('active');
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Header Scroll Effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.background = 'rgba(10, 10, 12, 0.98)';
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        header.style.padding = '0';
        header.style.background = 'rgba(10, 10, 12, 0.9)';
        header.style.boxShadow = 'none';
    }
});

// Reveal animations on scroll
const revealElements = document.querySelectorAll('.game-card, .news-item, .section-header, .feature-card, .table-row');
const revealOnScroll = () => {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.style.transition = 'all 0.6s ease-out';
        }
    });
};

// Initial state for reveal elements
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Mock Newsletter Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        alert(`Thanks for subscribing with ${email}! (This is a demo)`);
        newsletterForm.reset();
    });
}

// Video Modal Logic
const videoModal = document.getElementById('video-modal');
const watchTrailerBtn = document.getElementById('watch-trailer');
const closeModal = document.querySelector('.close-modal');
const trailerVideo = document.getElementById('trailer-video');
const videoId = 'qicqNueSreY'; // High-quality cinematic gaming trailer (Stable)

if (watchTrailerBtn && videoModal) {
    watchTrailerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        videoModal.style.display = 'block';
        // Added mute=1 because browsers block autoplay with sound. 
        // Added origin to fix Error 153 configuration issues.
        const origin = window.location.origin || 'http://localhost';
        trailerVideo.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0&showinfo=0&enablejsapi=1&origin=${origin}`;
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    closeModal.addEventListener('click', () => {
        videoModal.style.display = 'none';
        trailerVideo.src = ''; // Stop video
        document.body.style.overflow = 'auto'; // Restore scrolling
    });

    window.addEventListener('click', (e) => {
        if (e.target == videoModal) {
            videoModal.style.display = 'none';
            trailerVideo.src = '';
            document.body.style.overflow = 'auto';
        }
    });
}
