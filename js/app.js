// ============================================
// Flag Guesser - Main Application
// Entry point and UI controller
// ============================================

const App = {
    initialized: false,

    init() {
        if (this.initialized) return;
        
        // Initialize modules
        Storage.init();
        Audio.init();
        Animations.init();
        Game.init();
        
        // Render SVG icons
        this.renderIcons();
        
        // Preload speech synthesis voices
        if ('speechSynthesis' in window) {
            window.speechSynthesis.getVoices();
            // Voices may load asynchronously
            window.speechSynthesis.onvoiceschanged = () => {
                window.speechSynthesis.getVoices();
            };
        }
        
        // Load initial data
        this.updateStatsBar();
        this.checkDailyChallenge();
        this.setupEventListeners();
        
        // Initial screen
        this.showScreen('home-screen');
        
        this.initialized = true;
        console.log('Flag Guesser initialized! 🐼');
    },

    renderIcons() {
        // Stats bar icons
        const scoreIcon = document.getElementById('score-icon');
        const streakIcon = document.getElementById('streak-icon');
        const globeIcon = document.getElementById('globe-icon');
        
        if (scoreIcon) scoreIcon.innerHTML = Icons.star;
        if (streakIcon) streakIcon.innerHTML = Icons.flame;
        if (globeIcon) globeIcon.innerHTML = Icons.globe;
        
        // Mode card icons
        const targetIcon = document.getElementById('target-icon');
        const lightningIcon = document.getElementById('lightning-icon');
        const bookIcon = document.getElementById('book-icon');
        const refreshIcon = document.getElementById('refresh-icon');
        
        if (targetIcon) targetIcon.innerHTML = Icons.target;
        if (lightningIcon) lightningIcon.innerHTML = Icons.lightning;
        if (bookIcon) bookIcon.innerHTML = Icons.book;
        if (refreshIcon) refreshIcon.innerHTML = Icons.refresh;
        
        // Quick start rocket
        const rocketIcon = document.getElementById('rocket-icon');
        if (rocketIcon) rocketIcon.innerHTML = Icons.rocket;
        
        // Calendar icon for daily challenge
        const calendarIcon = document.getElementById('calendar-icon');
        if (calendarIcon) calendarIcon.innerHTML = Icons.calendar;
        
        // Lightbulb for hint
        const lightbulbIcon = document.getElementById('lightbulb-icon');
        if (lightbulbIcon) lightbulbIcon.innerHTML = Icons.lightbulb;
        
        // Navigation icons
        const navHomeIcon = document.getElementById('nav-home-icon');
        const navTrophyIcon = document.getElementById('nav-trophy-icon');
        const navSettingsIcon = document.getElementById('nav-settings-icon');
        
        if (navHomeIcon) navHomeIcon.innerHTML = Icons.home;
        if (navTrophyIcon) navTrophyIcon.innerHTML = Icons.trophy;
        if (navSettingsIcon) navSettingsIcon.innerHTML = Icons.settings;
        
        // Brain icon for results
        const brainIcon = document.getElementById('brain-icon');
        if (brainIcon) brainIcon.innerHTML = Icons.education;
    },

    setupEventListeners() {
        // Audio toggle
        const audioBtn = document.getElementById('audio-toggle');
        if (audioBtn) {
            // Set initial icon
            this.updateAudioIcon(Audio.isEnabled());
            
            audioBtn.addEventListener('click', () => {
                const enabled = Audio.toggle();
                this.updateAudioIcon(enabled);
                Audio.playClick();
            });
        }
        
        this.setupRestOfEventListeners();
    },

    updateAudioIcon(enabled) {
        const audioBtn = document.getElementById('audio-toggle');
        if (audioBtn) {
            audioBtn.innerHTML = enabled ? Icons.volumeOn : Icons.volumeOff;
            audioBtn.classList.toggle('muted', !enabled);
        }
    },

    // Text-to-speech for country names
    speak(text) {
        const settings = Storage.getSettings();
        if (!settings.ttsEnabled) return;
        
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9; // Slightly slower for kids
            utterance.pitch = 1.1; // Slightly higher pitch, friendly
            utterance.volume = 0.8;
            
            // Show speaking indicator
            this.showSpeakingIndicator(true);
            
            utterance.onend = () => {
                this.showSpeakingIndicator(false);
            };
            
            utterance.onerror = () => {
                this.showSpeakingIndicator(false);
            };
            
            // Try to find a good voice
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => 
                v.name.includes('Female') || 
                v.name.includes('Samantha') || 
                v.name.includes('Victoria') ||
                v.lang.startsWith('en-')
            );
            if (preferredVoice) {
                utterance.voice = preferredVoice;
            }
            
            window.speechSynthesis.speak(utterance);
        }
    },

    showSpeakingIndicator(show) {
        // Add/remove speaking class to mascot or create a visual indicator
        const mascot = document.getElementById('mascot');
        if (mascot) {
            mascot.classList.toggle('speaking', show);
        }
    },

    speakCountry(countryName, isCorrect) {
        const prefix = isCorrect ? 'Correct! That was' : 'That was';
        this.speak(`${prefix} ${countryName}`);
    },

    setupRestOfEventListeners() {
        // Settings modal
        const settingsModal = document.getElementById('settings-modal');
        if (settingsModal) {
            settingsModal.addEventListener('click', (e) => {
                if (e.target === settingsModal) {
                    this.closeSettings();
                }
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeSettings();
            }
        });
        
        // Initialize audio on first interaction
        const initAudio = () => {
            Audio.createContext();
            document.removeEventListener('click', initAudio);
            document.removeEventListener('touchstart', initAudio);
        };
        document.addEventListener('click', initAudio, { once: true });
        document.addEventListener('touchstart', initAudio, { once: true });
        
        // Collection tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });
        
        // Settings change handlers
        document.getElementById('sound-toggle')?.addEventListener('change', () => this.saveSettings());
        document.getElementById('tts-toggle')?.addEventListener('change', () => this.saveSettings());
        document.getElementById('difficulty-select')?.addEventListener('change', () => this.saveSettings());
        document.getElementById('high-contrast')?.addEventListener('change', () => this.saveSettings());
    },

    // Screen management
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
            Animations.fadeIn(screen);
        }
        
        // Update nav buttons
        this.updateNavButtons(screenId);
    },

    updateNavButtons(activeScreen) {
        const navMap = {
            'home-screen': 0,
            'collection-screen': 1
        };
        
        const activeIndex = navMap[activeScreen];
        if (activeIndex !== undefined) {
            document.querySelectorAll('.nav-btn').forEach((btn, index) => {
                btn.classList.toggle('active', index === activeIndex);
            });
        }
    },

    // Navigation
    goHome() {
        Audio.playClick();
        this.showScreen('home-screen');
        this.updateStatsBar();
    },

    // Game modes
    startMode(mode, options = {}) {
        Audio.playClick();
        Game.start(mode, options);
        this.showScreen('game-screen');
    },

    startDailyChallenge() {
        const daily = Storage.getDaily();
        if (daily.completed) {
            alert("You've already completed today's challenge! Come back tomorrow for a new flag.");
            return;
        }
        this.startMode(Game.MODES.DAILY);
    },

    restartGame() {
        Audio.playClick();
        const lastMode = Game.mode || Game.MODES.CLASSIC;
        Game.start(lastMode);
        this.showScreen('game-screen');
    },

    // Collection
    showCollection() {
        Audio.playClick();
        this.renderCollection();
        this.showScreen('collection-screen');
    },

    renderCollection() {
        this.renderBadges();
        this.renderStickers();
        this.renderStats();
    },

    renderBadges() {
        const grid = document.getElementById('badges-grid');
        if (!grid) return;
        
        const progress = Storage.getProgress();
        const badges = Data.getBadges();
        
        grid.innerHTML = badges.map(badge => {
            const unlocked = progress.badges.includes(badge.id);
            return `
                <div class="badge-item ${unlocked ? 'unlocked' : ''}">
                    <div class="badge-icon">${badge.icon}</div>
                    <div class="badge-name">${badge.name}</div>
                </div>
            `;
        }).join('');
    },

    renderStickers() {
        const book = document.getElementById('stickers-book');
        if (!book) return;
        
        const stickers = Storage.getStickers();
        const allCountries = Data.getAllCountries();
        
        book.innerHTML = allCountries.map(country => {
            const sticker = stickers.find(s => s.countryId === country.id);
            const rarityIcons = {
                common: '⚪',
                rare: '🔵',
                epic: '🟣',
                legendary: '🟡'
            };
            
            if (sticker) {
                return `
                    <div class="sticker-slot">
                        <span class="fi fi-${country.id}"></span>
                        <span class="sticker-rarity">${rarityIcons[sticker.rarity] || '⚪'}</span>
                    </div>
                `;
            } else {
                return `
                    <div class="sticker-slot empty">
                        <span>?</span>
                    </div>
                `;
            }
        }).join('');
    },

    renderStats() {
        const container = document.getElementById('stats-detailed');
        if (!container) return;
        
        const stats = Storage.getStats();
        
        container.innerHTML = `
            <div class="stat-row">
                <span class="label">Total Score</span>
                <span class="value">${stats.totalScore.toLocaleString()}</span>
            </div>
            <div class="stat-row">
                <span class="label">Correct Answers</span>
                <span class="value">${stats.totalCorrect}</span>
            </div>
            <div class="stat-row">
                <span class="label">Accuracy</span>
                <span class="value">${stats.accuracy}%</span>
            </div>
            <div class="stat-row">
                <span class="label">Flags Learned</span>
                <span class="value">${stats.flagsLearned} / ${stats.totalFlags}</span>
            </div>
            <div class="stat-row">
                <span class="label">Best Streak</span>
                <span class="value">${stats.streakRecord}</span>
            </div>
            <div class="stat-row">
                <span class="label">Daily Streak</span>
                <span class="value">${stats.dailyStreak} days</span>
            </div>
            <div class="stat-row">
                <span class="label">Badges Earned</span>
                <span class="value">${stats.badgesEarned} / ${stats.totalBadges}</span>
            </div>
            <div class="stat-row">
                <span class="label">Games Played</span>
                <span class="value">${stats.gamesPlayed}</span>
            </div>
        `;
    },

    // Settings
    openSettings() {
        Audio.playClick();
        const settings = Storage.getSettings();
        
        document.getElementById('sound-toggle').checked = settings.soundEnabled;
        document.getElementById('tts-toggle').checked = settings.ttsEnabled;
        document.getElementById('difficulty-select').value = settings.difficulty;
        document.getElementById('high-contrast').checked = settings.highContrast;
        
        const modal = document.getElementById('settings-modal');
        modal.classList.add('show');
    },

    closeSettings() {
        const modal = document.getElementById('settings-modal');
        modal.classList.remove('show');
    },

    saveSettings() {
        const settings = {
            soundEnabled: document.getElementById('sound-toggle').checked,
            ttsEnabled: document.getElementById('tts-toggle').checked,
            difficulty: document.getElementById('difficulty-select').value,
            highContrast: document.getElementById('high-contrast').checked
        };
        
        Storage.saveSettings(settings);
        Audio.enabled = settings.soundEnabled;
        
        // Apply high contrast
        if (settings.highContrast) {
            document.documentElement.setAttribute('data-high-contrast', 'true');
        } else {
            document.documentElement.removeAttribute('data-high-contrast');
        }
        
        Audio.playClick();
        this.closeSettings();
    },

    resetProgress() {
        if (confirm('Are you sure? This will reset ALL your progress, badges, and stickers!')) {
            Storage.resetProgress();
            this.updateStatsBar();
            this.closeSettings();
            Audio.playCelebration();
            alert('Progress reset! Start fresh! 🐼');
        }
    },

    // Stats bar
    updateStatsBar() {
        const stats = Storage.getStats();
        
        const scoreEl = document.getElementById('total-score');
        const streakEl = document.getElementById('streak-count');
        const flagsEl = document.getElementById('flags-learned');
        
        if (scoreEl) scoreEl.textContent = stats.totalScore.toLocaleString();
        if (streakEl) streakEl.textContent = stats.dailyStreak;
        if (flagsEl) flagsEl.textContent = `${stats.flagsLearned}/${stats.totalFlags}`;
    },

    // Daily challenge
    checkDailyChallenge() {
        const daily = Storage.getDaily();
        const banner = document.getElementById('daily-banner');
        const statusEl = document.getElementById('daily-status');
        
        if (banner && statusEl) {
            if (daily.completed) {
                statusEl.textContent = '✅ Completed today!';
                banner.style.opacity = '0.7';
            } else {
                statusEl.textContent = 'Complete to earn 2x points!';
                banner.style.opacity = '1';
            }
        }
    },

    // Collection tabs
    switchTab(tabName) {
        Audio.playClick();
        
        // Update buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeContent = document.getElementById(`${tabName}-tab`);
        if (activeContent) {
            activeContent.classList.add('active');
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Expose to window for HTML event handlers
if (typeof window !== 'undefined') {
    window.App = App;
    window.app = App; // Alias for convenience
}

// Service Worker for offline support (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Simple offline cache
        caches.open('flag-guesser-v1').then(cache => {
            return cache.addAll([
                '/',
                '/index.html',
                '/css/styles.css',
                '/js/data.js',
                '/js/storage.js',
                '/js/audio.js',
                '/js/animations.js',
                '/js/game.js',
                '/js/app.js'
            ]);
        }).catch(err => {
            console.log('Cache setup failed:', err);
        });
    });
}
