// ============================================
// Flag Guesser - Audio Module
// Sound effects using Web Audio API
// ============================================

const Audio = {
    context: null,
    enabled: true,
    sounds: {},

    init() {
        // Check if audio is enabled in settings
        const settings = Storage.getSettings();
        this.enabled = settings.soundEnabled;
        
        // Try to create audio context (will be created on first user interaction)
        this.context = null;
        
        // Preload state
        this.sounds = {
            correct: null,
            wrong: null,
            click: null,
            celebration: null,
            badge: null,
            tick: null,
            mascot: null
        };
    },

    createContext() {
        if (!this.context) {
            try {
                this.context = new (window.AudioContext || window.webkitAudioContext)();
            } catch (e) {
                console.log('Web Audio API not supported');
                this.enabled = false;
            }
        }
        return this.context;
    },

    // Generate sound using Web Audio API
    playTone(frequency, duration, type = 'sine', volume = 0.3) {
        if (!this.enabled) return;
        
        const ctx = this.createContext();
        if (!ctx) return;
        
        // Resume context if suspended
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(volume, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
        
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    },

    // Play a sequence of tones
    playSequence(tones) {
        if (!this.enabled) return;
        
        const ctx = this.createContext();
        if (!ctx) return;
        
        let time = ctx.currentTime;
        
        tones.forEach(tone => {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            oscillator.frequency.value = tone.frequency;
            oscillator.type = tone.type || 'sine';
            
            gainNode.gain.setValueAtTime(tone.volume || 0.3, time);
            gainNode.gain.exponentialRampToValueAtTime(0.01, time + tone.duration);
            
            oscillator.start(time);
            oscillator.stop(time + tone.duration);
            
            time += tone.delay || tone.duration;
        });
    },

    // Sound effects
    playCorrect() {
        // Happy ascending major chord
        this.playSequence([
            { frequency: 523.25, duration: 0.1, volume: 0.3 }, // C5
            { frequency: 659.25, duration: 0.1, volume: 0.3, delay: 0.05 }, // E5
            { frequency: 783.99, duration: 0.2, volume: 0.3, delay: 0.1 }, // G5
            { frequency: 1046.50, duration: 0.3, volume: 0.3, delay: 0.15 } // C6
        ]);
    },

    playWrong() {
        // Gentle descending tone
        this.playSequence([
            { frequency: 300, duration: 0.15, volume: 0.2, type: 'triangle' },
            { frequency: 250, duration: 0.2, volume: 0.2, type: 'triangle', delay: 0.1 }
        ]);
    },

    playClick() {
        this.playTone(800, 0.05, 'sine', 0.15);
    },

    playCelebration() {
        // Fanfare
        this.playSequence([
            { frequency: 523.25, duration: 0.1, volume: 0.3 }, // C5
            { frequency: 523.25, duration: 0.1, volume: 0.3, delay: 0.1 },
            { frequency: 523.25, duration: 0.1, volume: 0.3, delay: 0.1 },
            { frequency: 659.25, duration: 0.3, volume: 0.3, delay: 0.05 }, // E5
            { frequency: 783.99, duration: 0.3, volume: 0.3, delay: 0.05 }, // G5
            { frequency: 1046.50, duration: 0.6, volume: 0.3, delay: 0.05 } // C6
        ]);
    },

    playBadge() {
        // Magical sparkle sound
        this.playSequence([
            { frequency: 880, duration: 0.1, volume: 0.3 },
            { frequency: 1108.73, duration: 0.1, volume: 0.3, delay: 0.05 },
            { frequency: 1318.51, duration: 0.15, volume: 0.3, delay: 0.05 },
            { frequency: 1760, duration: 0.3, volume: 0.3, delay: 0.1 }
        ]);
    },

    playTick() {
        // Timer tick
        this.playTone(440, 0.05, 'sine', 0.1);
    },

    playUrgentTick() {
        // Urgent timer tick for last 5 seconds
        this.playTone(800, 0.08, 'square', 0.2);
    },

    playMascot() {
        // Cute friendly sound
        this.playSequence([
            { frequency: 600, duration: 0.08, volume: 0.25, type: 'sine' },
            { frequency: 750, duration: 0.1, volume: 0.25, type: 'sine', delay: 0.05 }
        ]);
    },

    playStreak(streakCount) {
        // Rising pitch based on streak
        const baseFreq = 400;
        const freq = baseFreq + (streakCount * 50);
        this.playSequence([
            { frequency: freq, duration: 0.1, volume: 0.25 },
            { frequency: freq * 1.25, duration: 0.15, volume: 0.3, delay: 0.05 },
            { frequency: freq * 1.5, duration: 0.2, volume: 0.35, delay: 0.05 }
        ]);
    },

    playGameOver() {
        // Game over fanfare
        this.playSequence([
            { frequency: 523.25, duration: 0.2, volume: 0.3 },
            { frequency: 493.88, duration: 0.2, volume: 0.3, delay: 0.05 },
            { frequency: 466.16, duration: 0.2, volume: 0.3, delay: 0.05 },
            { frequency: 440, duration: 0.6, volume: 0.3, delay: 0.05 }
        ]);
    },

    // Toggle
    toggle() {
        this.enabled = !this.enabled;
        const settings = Storage.getSettings();
        settings.soundEnabled = this.enabled;
        Storage.saveSettings(settings);
        return this.enabled;
    },

    isEnabled() {
        return this.enabled;
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    window.Audio = Audio;
}
