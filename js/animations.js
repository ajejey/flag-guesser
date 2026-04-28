// ============================================
// Flag Guesser - Animations Module
// Confetti and visual effects
// ============================================

const Animations = {
    confettiActive: false,
    particles: [],
    canvas: null,
    ctx: null,

    init() {
        this.canvas = document.getElementById('confetti-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        
        window.addEventListener('resize', () => this.resize());
    },

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    // Confetti effect
    launchConfetti(options = {}) {
        const defaults = {
            particleCount: 150,
            spread: 360,
            origin: { x: 0.5, y: 0.5 },
            colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF8E8E', '#7DDDD7', '#F7D794'],
            gravity: 0.5,
            decay: 0.95,
            ticks: 200
        };
        
        const config = { ...defaults, ...options };
        
        // Create particles
        for (let i = 0; i < config.particleCount; i++) {
            const angle = (Math.random() * config.spread * Math.PI) / 180;
            const velocity = Math.random() * 15 + 5;
            
            this.particles.push({
                x: config.origin.x * this.canvas.width,
                y: config.origin.y * this.canvas.height,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - 5,
                color: config.colors[Math.floor(Math.random() * config.colors.length)],
                size: Math.random() * 8 + 4,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                gravity: config.gravity,
                decay: config.decay,
                ticks: config.ticks,
                shape: Math.random() > 0.5 ? 'circle' : 'square'
            });
        }
        
        if (!this.confettiActive) {
            this.confettiActive = true;
            this.animateConfetti();
        }
    },

    animateConfetti() {
        if (!this.ctx || !this.canvas) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.vx *= p.decay;
            p.vy *= p.decay;
            p.rotation += p.rotationSpeed;
            p.ticks--;
            
            // Draw particle
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.fillStyle = p.color;
            
            if (p.shape === 'circle') {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            } else {
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            }
            
            this.ctx.restore();
            
            return p.ticks > 0 && p.y < this.canvas.height + 50;
        });
        
        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.animateConfetti());
        } else {
            this.confettiActive = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    },

    // Mini confetti burst for single achievement
    miniBurst(element) {
        if (!element) {
            this.launchConfetti({ particleCount: 50, spread: 60 });
            return;
        }
        
        const rect = element.getBoundingClientRect();
        const origin = {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight
        };
        
        this.launchConfetti({
            particleCount: 40,
            spread: 80,
            origin: origin
        });
    },

    // Bounce animation
    bounce(element) {
        if (!element) return;
        element.classList.add('bounce');
        setTimeout(() => element.classList.remove('bounce'), 500);
    },

    // Shake animation
    shake(element) {
        if (!element) return;
        element.classList.add('shake');
        setTimeout(() => element.classList.remove('shake'), 500);
    },

    // Fade in
    fadeIn(element, duration = 300) {
        if (!element) return;
        element.style.opacity = '0';
        element.style.transition = `opacity ${duration}ms ease`;
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
        });
    },

    // Slide in from bottom
    slideIn(element, duration = 300) {
        if (!element) return;
        element.style.transform = 'translateY(20px)';
        element.style.opacity = '0';
        element.style.transition = `all ${duration}ms ease`;
        
        requestAnimationFrame(() => {
            element.style.transform = 'translateY(0)';
            element.style.opacity = '1';
        });
    },

    // Pulse animation
    pulse(element, times = 3) {
        if (!element) return;
        
        let count = 0;
        const pulseInterval = setInterval(() => {
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 150);
            
            count++;
            if (count >= times) {
                clearInterval(pulseInterval);
            }
        }, 300);
    },

    // Mascot animation
    mascotJump() {
        const mascot = document.getElementById('mascot');
        if (!mascot) return;
        
        mascot.style.transition = 'transform 0.3s ease';
        mascot.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            mascot.style.transform = 'translateY(0)';
        }, 300);
    },

    mascotCelebrate() {
        const mascot = document.getElementById('mascot');
        if (!mascot) return;
        
        mascot.style.transition = 'transform 0.5s ease';
        mascot.style.transform = 'scale(1.1) rotate(10deg)';
        
        setTimeout(() => {
            mascot.style.transform = 'scale(1) rotate(0deg)';
        }, 500);
    },

    mascotSad() {
        const mascot = document.getElementById('mascot');
        if (!mascot) return;
        
        mascot.style.transition = 'transform 0.3s ease';
        mascot.style.transform = 'rotate(-5deg)';
        
        setTimeout(() => {
            mascot.style.transform = 'rotate(0deg)';
        }, 300);
    },

    // Score counter animation
    animateCounter(element, targetValue, duration = 1000) {
        if (!element) return;
        
        const startValue = parseInt(element.textContent) || 0;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            const currentValue = Math.round(startValue + (targetValue - startValue) * easeOutQuart);
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },

    // Streak fire animation
    fireStreak(element, streak) {
        if (!element) return;
        
        const fireIntensity = Math.min(streak / 20, 1);
        const colors = [
            `rgba(255, 107, 107, ${0.3 + fireIntensity * 0.4})`,
            `rgba(255, 142, 142, ${0.2 + fireIntensity * 0.3})`
        ];
        
        element.style.textShadow = `0 0 ${10 + fireIntensity * 20}px ${colors[0]}, 0 0 ${20 + fireIntensity * 30}px ${colors[1]}`;
        
        if (streak > 0) {
            setTimeout(() => {
                element.style.textShadow = 'none';
            }, 500);
        }
    },

    // Progress bar animation
    animateProgressBar(element, targetPercent, duration = 800) {
        if (!element) return;
        
        const startPercent = parseFloat(element.style.width) || 0;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentPercent = startPercent + (targetPercent - startPercent) * easeOutCubic;
            
            element.style.width = `${currentPercent}%`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    window.Animations = Animations;
}
