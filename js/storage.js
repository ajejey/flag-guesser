// ============================================
// Flag Guesser - Storage Module
// localStorage persistence for progress
// ============================================

const Storage = {
    KEYS: {
        PROGRESS: 'flagGuesser_progress',
        SETTINGS: 'flagGuesser_settings',
        DAILY: 'flagGuesser_daily',
        STICKERS: 'flagGuesser_stickers'
    },

    // Initialize storage with defaults
    init() {
        if (!localStorage.getItem(this.KEYS.PROGRESS)) {
            this.resetProgress();
        }
        if (!localStorage.getItem(this.KEYS.SETTINGS)) {
            this.saveSettings(this.getDefaultSettings());
        }
        if (!localStorage.getItem(this.KEYS.DAILY)) {
            this.saveDaily(this.getDefaultDaily());
        }
        if (!localStorage.getItem(this.KEYS.STICKERS)) {
            this.saveStickers([]);
        }
    },

    getDefaultProgress() {
        return {
            totalScore: 0,
            totalCorrect: 0,
            totalAttempts: 0,
            flagsLearned: [],
            flagsSeen: [],
            badges: [],
            streakRecord: 0,
            currentStreak: 0,
            dailyStreak: 0,
            lastPlayedDate: null,
            lastDailyCompleted: null,
            perfectRounds: 0,
            speedRecords: 0,
            learnModeCount: 0,
            gamesPlayed: 0
        };
    },

    getDefaultSettings() {
        const DEFAULT_SETTINGS = {
            soundEnabled: true,
            difficulty: 'mixed',
            highContrast: false,
            ttsEnabled: true
        };
        return DEFAULT_SETTINGS;
    },

    getDefaultDaily() {
        return {
            currentDate: new Date().toDateString(),
            completed: false,
            countryId: null,
            attempts: 0
        };
    },

    // Progress methods
    getProgress() {
        const data = localStorage.getItem(this.KEYS.PROGRESS);
        return data ? JSON.parse(data) : this.getDefaultProgress();
    },

    saveProgress(progress) {
        localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(progress));
    },

    resetProgress() {
        localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(this.getDefaultProgress()));
        localStorage.setItem(this.KEYS.STICKERS, JSON.stringify([]));
        localStorage.setItem(this.KEYS.DAILY, JSON.stringify(this.getDefaultDaily()));
    },

    // Settings methods
    getSettings() {
        const data = localStorage.getItem(this.KEYS.SETTINGS);
        return data ? JSON.parse(data) : this.getDefaultSettings();
    },

    saveSettings(settings) {
        localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
    },

    // Daily challenge methods
    getDaily() {
        const data = localStorage.getItem(this.KEYS.DAILY);
        const daily = data ? JSON.parse(data) : this.getDefaultDaily();
        
        // Check if it's a new day
        const today = new Date().toDateString();
        if (daily.currentDate !== today) {
            // Pick new country for today
            const allCountries = Data.getAllCountries();
            const randomCountry = allCountries[Math.floor(Math.random() * allCountries.length)];
            
            daily.currentDate = today;
            daily.completed = false;
            daily.countryId = randomCountry.id;
            daily.attempts = 0;
            
            this.saveDaily(daily);
        }
        
        return daily;
    },

    saveDaily(daily) {
        localStorage.setItem(this.KEYS.DAILY, JSON.stringify(daily));
    },

    completeDailyChallenge() {
        const daily = this.getDaily();
        daily.completed = true;
        daily.attempts++;
        this.saveDaily(daily);
        
        // Update daily streak
        const progress = this.getProgress();
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (progress.lastPlayedDate === yesterday.toDateString()) {
            progress.dailyStreak++;
        } else if (progress.lastPlayedDate !== today.toDateString()) {
            progress.dailyStreak = 1;
        }
        
        progress.lastDailyCompleted = today.toDateString();
        this.saveProgress(progress);
        
        return progress.dailyStreak;
    },

    // Stickers methods
    getStickers() {
        const data = localStorage.getItem(this.KEYS.STICKERS);
        return data ? JSON.parse(data) : [];
    },

    saveStickers(stickers) {
        localStorage.setItem(this.KEYS.STICKERS, JSON.stringify(stickers));
    },

    addSticker(countryId) {
        const stickers = this.getStickers();
        if (!stickers.find(s => s.countryId === countryId)) {
            // Determine rarity based on difficulty
            const country = Data.getCountryById(countryId);
            const rarity = country.difficulty === 'hard' ? 'legendary' : 
                          country.difficulty === 'medium' ? 'epic' : 'rare';
            
            stickers.push({
                countryId,
                rarity,
                earnedAt: new Date().toISOString()
            });
            this.saveStickers(stickers);
        }
    },

    // Update methods for gameplay
    addCorrectGuess(countryId, timeTaken) {
        const progress = this.getProgress();
        
        // Update totals
        progress.totalCorrect++;
        progress.totalAttempts++;
        progress.currentStreak++;
        
        // Update streak record
        if (progress.currentStreak > progress.streakRecord) {
            progress.streakRecord = progress.currentStreak;
        }
        
        // Add to flags learned if not already
        if (!progress.flagsLearned.includes(countryId)) {
            progress.flagsLearned.push(countryId);
        }
        
        // Add to flags seen
        if (!progress.flagsSeen.includes(countryId)) {
            progress.flagsSeen.push(countryId);
        }
        
        // Calculate score
        let points = 100;
        if (timeTaken < 2) {
            points += 50; // Speed bonus
            progress.speedRecords++;
        } else if (timeTaken < 5) {
            points += 25;
        }
        
        // Streak bonus
        points += Math.min(progress.currentStreak * 10, 100);
        
        progress.totalScore += points;
        
        // Update last played
        progress.lastPlayedDate = new Date().toDateString();
        
        this.saveProgress(progress);
        this.addSticker(countryId);
        
        return { points, streak: progress.currentStreak, progress };
    },

    addWrongGuess() {
        const progress = this.getProgress();
        progress.totalAttempts++;
        progress.currentStreak = 0;
        this.saveProgress(progress);
        return progress;
    },

    // Badge checking
    checkNewBadges() {
        const progress = this.getProgress();
        const badges = Data.getBadges();
        const newBadges = [];
        
        badges.forEach(badge => {
            if (progress.badges.includes(badge.id)) return;
            
            let earned = false;
            switch (badge.type) {
                case 'correct':
                    earned = progress.totalCorrect >= badge.requirement;
                    break;
                case 'streak':
                    earned = progress.streakRecord >= badge.requirement;
                    break;
                case 'speed':
                    earned = progress.speedRecords >= badge.requirement;
                    break;
                case 'learn':
                    earned = progress.learnModeCount >= badge.requirement;
                    break;
                case 'perfect':
                    earned = progress.perfectRounds >= badge.requirement;
                    break;
                case 'daily':
                    earned = progress.dailyStreak >= badge.requirement;
                    break;
                case 'seen':
                    earned = progress.flagsSeen.length >= badge.requirement;
                    break;
                case 'grand':
                    earned = progress.badges.length >= badge.requirement;
                    break;
            }
            
            if (earned) {
                progress.badges.push(badge.id);
                newBadges.push(badge);
            }
        });
        
        if (newBadges.length > 0) {
            this.saveProgress(progress);
        }
        
        return newBadges;
    },

    // Stats for display
    getStats() {
        const progress = this.getProgress();
        return {
            totalScore: progress.totalScore,
            totalCorrect: progress.totalCorrect,
            totalAttempts: progress.totalAttempts,
            accuracy: progress.totalAttempts > 0 
                ? Math.round((progress.totalCorrect / progress.totalAttempts) * 100) 
                : 0,
            flagsLearned: progress.flagsLearned.length,
            totalFlags: Data.getAllCountries().length,
            streakRecord: progress.streakRecord,
            dailyStreak: progress.dailyStreak,
            badgesEarned: progress.badges.length,
            totalBadges: Data.getBadges().length,
            gamesPlayed: progress.gamesPlayed
        };
    },

    // Learn mode tracking
    trackLearnMode(countryId) {
        const progress = this.getProgress();
        
        if (!progress.flagsLearned.includes(countryId)) {
            progress.flagsLearned.push(countryId);
        }
        if (!progress.flagsSeen.includes(countryId)) {
            progress.flagsSeen.push(countryId);
        }
        
        progress.learnModeCount++;
        progress.lastPlayedDate = new Date().toDateString();
        
        this.saveProgress(progress);
    },

    // Perfect round tracking
    trackPerfectRound() {
        const progress = this.getProgress();
        progress.perfectRounds++;
        progress.gamesPlayed++;
        this.saveProgress(progress);
    },

    // Game played tracking
    trackGamePlayed() {
        const progress = this.getProgress();
        progress.gamesPlayed++;
        progress.lastPlayedDate = new Date().toDateString();
        this.saveProgress(progress);
        
        // Check daily streak
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (progress.lastPlayedDate === yesterday.toDateString()) {
            progress.dailyStreak++;
        } else if (progress.lastPlayedDate !== today.toDateString()) {
            progress.dailyStreak = 1;
        }
        
        this.saveProgress(progress);
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    window.Storage = Storage;
}
