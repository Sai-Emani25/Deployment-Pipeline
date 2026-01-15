// Particle animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        particlesContainer.appendChild(particle);
    }
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Simulate deployment
function simulateDeployment() {
    showToast('Deployment triggered! Check the pipeline status.');
    
    // Update deployment time
    const deploymentTime = document.getElementById('deploymentTime');
    deploymentTime.textContent = 'Just now';
    
    // Animate pipeline steps
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        step.style.opacity = '0.5';
        setTimeout(() => {
            step.style.opacity = '1';
            step.style.animation = 'pulse 0.5s ease';
        }, index * 500);
    });
}

// View logs simulation
function viewLogs() {
    const logs = [
        '🚀 Starting deployment pipeline...',
        '📦 Installing dependencies...',
        '🔍 Running ESLint checks...',
        '✅ Linting passed!',
        '🔨 Building project...',
        '✅ Build successful!',
        '🌐 Deploying to production...',
        '✅ Deployment complete!',
        '🎉 Your site is now live!'
    ];
    
    console.clear();
    console.log('%c=== Deployment Logs ===', 'color: #667eea; font-size: 20px; font-weight: bold;');
    
    logs.forEach((log, index) => {
        setTimeout(() => {
            console.log(`%c${log}`, 'color: #a0aec0; font-size: 14px;');
        }, index * 300);
    });
    
    showToast('Logs opened in console (F12)');
}

// Update time periodically
function updateDeploymentTime() {
    const deploymentTime = document.getElementById('deploymentTime');
    const startTime = new Date();
    
    setInterval(() => {
        const now = new Date();
        const diff = Math.floor((now - startTime) / 1000);
        
        if (diff < 60) {
            deploymentTime.textContent = 'Just now';
        } else if (diff < 3600) {
            const minutes = Math.floor(diff / 60);
            deploymentTime.textContent = `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        } else {
            const hours = Math.floor(diff / 3600);
            deploymentTime.textContent = `${hours} hour${hours > 1 ? 's' : ''} ago`;
        }
    }, 30000); // Update every 30 seconds
}

// Smooth scroll for navigation
function setupSmoothScroll() {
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    setupSmoothScroll();
    updateDeploymentTime();
    
    // Event listeners
    const triggerDeployBtn = document.getElementById('triggerDeploy');
    const viewLogsBtn = document.getElementById('viewLogs');
    
    if (triggerDeployBtn) {
        triggerDeployBtn.addEventListener('click', simulateDeployment);
    }
    
    if (viewLogsBtn) {
        viewLogsBtn.addEventListener('click', viewLogs);
    }
    
    // Welcome message
    console.log('%c🚀 Deployment Pipeline Demo', 'color: #667eea; font-size: 24px; font-weight: bold;');
    console.log('%cBuilt with GitHub Actions', 'color: #a0aec0; font-size: 14px;');
    console.log('%cPush to deploy automatically!', 'color: #10b981; font-size: 14px;');
});

// Add intersection observer for animations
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

// Observe feature cards and workflow steps
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .workflow-step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
