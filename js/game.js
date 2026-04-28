// ============================================
// Flag Guesser - Game Logic Module
// Handles all game modes and state
// ============================================

const Game = {
    mode: null,
    currentQuestion: 0,
    totalQuestions: 10,
    score: 0,
    questions: [],
    currentStreak: 0,
    maxStreak: 0,
    timer: null,
    timeLeft: 30,
    timePerQuestion: 30,
    answers: [],
    isPaused: false,
    hintShown: false,
    dailyCountry: null,

    // Game modes
    MODES: {
        CLASSIC: 'classic',
        STREAK: 'streak',
        LEARN: 'learn',
        REVERSE: 'reverse',
        DAILY: 'daily'
    },

    // Initialize game
    init() {
        this.reset();
    },

    reset() {
        this.mode = null;
        this.currentQuestion = 0;
        this.totalQuestions = 10;
        this.score = 0;
        this.questions = [];
        this.currentStreak = 0;
        this.maxStreak = 0;
        this.timer = null;
        this.timeLeft = 30;
        this.answers = [];
        this.isPaused = false;
        this.hintShown = false;
        this.dailyCountry = null;
        if (typeof document !== 'undefined') {
            document.body.classList.remove('time-danger-overlay');
        }
    },

    // Start a game mode
    start(mode, options = {}) {
        this.reset();
        this.mode = mode;
        
        const settings = Storage.getSettings();
        const diff = options.difficulty || settings.difficulty;
        
        switch (mode) {
            case this.MODES.CLASSIC:
                this.setupClassicMode(diff, options.continent);
                break;
            case this.MODES.STREAK:
                this.setupStreakMode(diff, options.continent);
                break;
            case this.MODES.LEARN:
                this.setupLearnMode(diff, options.continent);
                break;
            case this.MODES.REVERSE:
                this.setupReverseMode(diff, options.continent);
                break;
            case this.MODES.DAILY:
                this.setupDailyMode();
                break;
        }
        
        Storage.trackGamePlayed();
        this.loadQuestion();
    },

    // Setup different modes
    setupClassicMode(difficulty, continent) {
        this.totalQuestions = 10;
        this.timePerQuestion = 30;
        
        let pool = [];
        if (continent) {
            pool = Data.getCountriesByContinent(continent);
        } else if (difficulty && difficulty !== 'mixed') {
            pool = Data.getCountriesByDifficulty(difficulty);
        } else {
            // Default mix
            const easy = Data.getRandomCountries(4, 'easy');
            const medium = Data.getRandomCountries(4, 'medium');
            const hard = Data.getRandomCountries(2, 'hard');
            pool = [...easy, ...medium, ...hard];
        }

        // Shuffle and take totalQuestions
        this.questions = pool.sort(() => 0.5 - Math.random()).slice(0, 10);
        
        // Ensure we have 10 questions even if pool is small
        if (this.questions.length < 10 && !continent) {
            const extra = Data.getRandomCountries(10 - this.questions.length, 'mixed', this.questions.map(q => q.id));
            this.questions = [...this.questions, ...extra];
        }
    },

    setupStreakMode(difficulty, continent) {
        this.totalQuestions = Infinity; // Continue until wrong answer
        this.timePerQuestion = 20; // Faster pace
        
        // Generate pool of questions
        if (continent) {
            this.questionPool = Data.getCountriesByContinent(continent);
        } else {
            this.questionPool = Data.getCountriesByDifficulty(difficulty);
        }
        this.questions = this.getRandomQuestions(100); // Large pool
    },

    setupLearnMode(difficulty, continent) {
        this.totalQuestions = 10;
        this.timePerQuestion = Infinity; // No timer
        
        // Prioritize unseen flags
        const progress = Storage.getProgress();
        let pool = Data.getAllCountries();
        
        if (continent) {
            pool = pool.filter(c => c.continent === continent);
        } else if (difficulty && difficulty !== 'mixed') {
            pool = pool.filter(c => c.difficulty === difficulty);
        }

        const unseen = pool.filter(c => !progress.flagsSeen.includes(c.id));
        
        if (unseen.length >= 10) {
            this.questions = unseen.slice(0, 10);
        } else {
            const seen = pool.filter(c => progress.flagsSeen.includes(c.id)).sort(() => 0.5 - Math.random());
            this.questions = [...unseen, ...seen].slice(0, 10);
        }
        
        this.questions.sort(() => 0.5 - Math.random());
    },

    setupReverseMode(difficulty, continent) {
        this.totalQuestions = 10;
        this.timePerQuestion = 30;
        
        if (continent) {
            this.questions = Data.getCountriesByContinent(continent).sort(() => 0.5 - Math.random()).slice(0, 10);
        } else {
            this.questions = Data.getRandomCountries(10, difficulty);
        }
    },

    setupDailyMode() {
        const daily = Storage.getDaily();
        this.dailyCountry = Data.getCountryById(daily.countryId);
        this.totalQuestions = 1;
        this.timePerQuestion = 60;
        this.questions = [this.dailyCountry];
    },

    getRandomQuestions(count) {
        const pool = [...this.questionPool];
        const result = [];
        
        for (let i = 0; i < count && pool.length > 0; i++) {
            const index = Math.floor(Math.random() * pool.length);
            result.push(pool.splice(index, 1)[0]);
        }
        
        return result;
    },

    // Load current question
    loadQuestion() {
        if (this.currentQuestion >= this.questions.length && this.mode !== this.MODES.STREAK) {
            this.endGame();
            return;
        }

        const country = this.questions[this.currentQuestion];
        if (!country) {
            this.endGame();
            return;
        }

        this.hintShown = false;
        this.timeLeft = this.timePerQuestion;
        
        // Update UI
        this.updateQuestionUI(country);
        this.startTimer();
        
        // Mascot message
        this.updateMascotMessage();
    },

    updateQuestionUI(country) {
        // Update progress
        const currentEl = document.getElementById('current-question');
        const totalEl = document.getElementById('total-questions');
        
        if (currentEl) currentEl.textContent = this.currentQuestion + 1;
        if (totalEl) totalEl.textContent = this.mode === this.MODES.STREAK ? '∞' : this.totalQuestions;
        
        // Update timer display
        this.updateTimerDisplay();
        
        // Show flag or options based on mode
        const flagDisplay = document.getElementById('flag-display');
        const answerOptions = document.getElementById('answer-options');
        
        if (this.mode === this.MODES.REVERSE) {
            // Show country name, ask for flag
            this.renderReverseMode(country, flagDisplay, answerOptions);
        } else {
            // Show flag, ask for country
            this.renderNormalMode(country, flagDisplay, answerOptions);
        }
        
        // Reset hint
        const hintDisplay = document.getElementById('hint-display');
        if (hintDisplay) {
            hintDisplay.textContent = '';
            hintDisplay.classList.remove('show');
        }
        
        // Reset feedback
        const feedback = document.getElementById('game-feedback');
        if (feedback) {
            feedback.textContent = '';
            feedback.className = 'game-feedback';
        }
    },

    renderNormalMode(country, flagDisplay, answerOptions) {
        // Show flag
        if (flagDisplay) {
            flagDisplay.innerHTML = `
                <div class="flag-container">
                    <span class="fi fi-${country.id}"></span>
                </div>
            `;
        }
        
        // Get answer options
        const options = Data.getCountryOptions(country, 4);
        
        // Render buttons
        if (answerOptions) {
            answerOptions.innerHTML = options.map(opt => `
                <button class="answer-btn" data-country="${opt.id}" onclick="Game.handleAnswer('${opt.id}', '${country.id}')">
                    ${opt.name}
                </button>
            `).join('');
        }
    },

    renderReverseMode(country, flagDisplay, answerOptions) {
        // Show country name
        if (flagDisplay) {
            flagDisplay.innerHTML = `
                <div class="country-name-display">
                    <h3>${country.name}</h3>
                    <p>Which flag belongs to this country?</p>
                </div>
            `;
        }
        
        // Get 3 flag options including correct one
        const options = [country, ...Data.getRandomCountries(2, 'mixed', [country.id])];
        options.sort(() => 0.5 - Math.random());
        
        // Render flag buttons
        if (answerOptions) {
            answerOptions.className = 'flag-options';
            answerOptions.innerHTML = options.map(opt => `
                <button class="flag-option" data-country="${opt.id}" onclick="Game.handleAnswer('${opt.id}', '${country.id}')">
                    <span class="fi fi-${opt.id}"></span>
                </button>
            `).join('');
        }
    },

    updateMascotMessage() {
        const mascotText = document.getElementById('mascot-text');
        if (!mascotText) return;
        
        const messages = {
            [this.MODES.CLASSIC]: ["Which country is this?", "Can you guess this flag?", "Where is this flag from?"],
            [this.MODES.STREAK]: ["Keep the streak going!", "You're on fire! 🔥", "Don't stop now!"],
            [this.MODES.LEARN]: ["Take your time!", "Learning is fun! 📚", "No rush, explore!"],
            [this.MODES.REVERSE]: ["Find the right flag!", "Which flag matches?", "Pick the correct flag!"],
            [this.MODES.DAILY]: ["Today's special challenge!", "Can you guess today's flag?", "Daily challenge time!"]
        };
        
        const modeMessages = messages[this.mode] || messages[this.MODES.CLASSIC];
        mascotText.textContent = modeMessages[Math.floor(Math.random() * modeMessages.length)];
    },

    // Timer
    startTimer() {
        if (this.mode === this.MODES.LEARN) return; // No timer in learn mode

        this.stopTimer();

        this.timer = setInterval(() => {
            if (this.isPaused) return;

            this.timeLeft--;
            this.updateTimerDisplay();

            if (this.timeLeft <= 5 && this.timeLeft > 0) {
                if (typeof Audio.playUrgentTick === 'function') {
                    Audio.playUrgentTick();
                } else {
                    Audio.playTick();
                }
            }

            if (this.timeLeft <= 0) {
                this.handleTimeout();
            }
        }, 1000);
    },

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        if (typeof document !== 'undefined') {
            document.body.classList.remove('time-danger-overlay');
        }
    },

    updateTimerDisplay() {
        const timerEl = document.getElementById('timer');
        const timeDisplay = document.getElementById('time-display');

        if (timeDisplay) {
            timeDisplay.textContent = this.timeLeft;
        }

        if (timerEl) {
            timerEl.classList.remove('warning', 'danger');
            if (typeof document !== 'undefined') {
                document.body.classList.remove('time-danger-overlay');
            }

            if (this.timeLeft <= 5) {
                timerEl.classList.add('danger');
                if (typeof document !== 'undefined') {
                    document.body.classList.add('time-danger-overlay');
                }
            } else if (this.timeLeft <= 10) {
                timerEl.classList.add('warning');
            }
        }
    },
    handleTimeout() {
        this.stopTimer();
        
        const country = this.questions[this.currentQuestion];
        this.answers.push({
            country: country,
            correct: false,
            timeTaken: this.timePerQuestion
        });
        
        // Show wrong answer feedback
        const feedback = document.getElementById('game-feedback');
        if (feedback) {
            feedback.textContent = `Time's up! It was ${country.name}`;
            feedback.className = 'game-feedback wrong';
        }
        
        // Speak the country name
        if (typeof App !== 'undefined' && App.speakCountry) {
            App.speakCountry(country.name, false);
        }
        
        Audio.playWrong();
        Animations.mascotSad();
        Storage.addWrongGuess();
        
        // In streak mode, game ends
        if (this.mode === this.MODES.STREAK) {
            setTimeout(() => this.endGame(), 1500);
            return;
        }
        
        this.currentStreak = 0;
        
        setTimeout(() => {
            this.currentQuestion++;
            this.loadQuestion();
        }, 2000);
    },

    // Handle answer
    handleAnswer(selectedId, correctId) {
        if (this.isPaused) return;
        
        this.stopTimer();
        this.isPaused = true;
        
        const country = Data.getCountryById(correctId);
        const isCorrect = selectedId === correctId;
        const timeTaken = this.timePerQuestion - this.timeLeft;
        
        // Record answer
        this.answers.push({
            country: country,
            correct: isCorrect,
            timeTaken: timeTaken
        });
        
        // Update UI
        const buttons = document.querySelectorAll('.answer-btn, .flag-option');
        buttons.forEach(btn => {
            const btnCountry = btn.getAttribute('data-country');
            btn.disabled = true;
            
            if (btnCountry === correctId) {
                btn.classList.add('correct');
            } else if (btnCountry === selectedId && !isCorrect) {
                btn.classList.add('wrong');
            }
        });
        
        // Feedback
        const feedback = document.getElementById('game-feedback');
        if (feedback) {
            if (isCorrect) {
                feedback.textContent = 'Correct! 🎉';
                feedback.className = 'game-feedback correct';
            } else {
                feedback.textContent = `Not quite! It was ${country.name}`;
                feedback.className = 'game-feedback wrong';
            }
        }
        
        // Speak the country name
        if (typeof App !== 'undefined' && App.speakCountry) {
            App.speakCountry(country.name, isCorrect);
        }
        
        if (isCorrect) {
            Audio.playCorrect();
            Animations.mascotCelebrate();
            
            const result = Storage.addCorrectGuess(correctId, timeTaken);
            this.score += result.points;
            this.currentStreak++;
            
            if (this.currentStreak > this.maxStreak) {
                this.maxStreak = this.currentStreak;
            }
            
            if (this.currentStreak > 1) {
                Audio.playStreak(this.currentStreak);
                Animations.fireStreak(document.getElementById('streak-count'), this.currentStreak);
            }
        } else {
            Audio.playWrong();
            Animations.mascotSad();
            Storage.addWrongGuess();
            this.currentStreak = 0;
            
            // In streak mode, wrong answer ends game
            if (this.mode === this.MODES.STREAK) {
                setTimeout(() => this.endGame(), 1500);
                return;
            }
        }
        
        // Track learn mode
        if (this.mode === this.MODES.LEARN) {
            Storage.trackLearnMode(correctId);
        }
        
        // Next question
        setTimeout(() => {
            this.isPaused = false;
            this.currentQuestion++;
            this.loadQuestion();
        }, isCorrect ? 1500 : 2500);
    },

    // Show hint
    showHint() {
        if (this.hintShown) return;
        
        const country = this.questions[this.currentQuestion];
        const hintDisplay = document.getElementById('hint-display');
        
        if (hintDisplay) {
            const hints = [
                `Capital: ${country.capital}`,
                `Continent: ${country.continent}`,
                `Population: ${country.population}`
            ];
            
            hintDisplay.textContent = hints[Math.floor(Math.random() * hints.length)];
            hintDisplay.classList.add('show');
        }
        
        this.hintShown = true;
        Audio.playMascot();
    },

    // End game
    endGame() {
        this.stopTimer();
        
        // Check for perfect round
        const correctCount = this.answers.filter(a => a.correct).length;
        if (correctCount === this.totalQuestions && this.mode === this.MODES.CLASSIC) {
            Storage.trackPerfectRound();
        }
        
        // Check for new badges
        const newBadges = Storage.checkNewBadges();
        
        // Complete daily if applicable
        let dailyStreak = null;
        if (this.mode === this.MODES.DAILY) {
            const dailyCorrect = this.answers[0]?.correct || false;
            if (dailyCorrect) {
                dailyStreak = Storage.completeDailyChallenge();
            }
        }
        
        // Show results
        this.showResults(newBadges, dailyStreak);
    },

    showResults(newBadges, dailyStreak) {
        const correctCount = this.answers.filter(a => a.correct).length;
        const accuracy = this.answers.length > 0 ? Math.round((correctCount / this.answers.length) * 100) : 0;
        
        // Update results UI
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('correct-count').textContent = `${correctCount}/${this.answers.length}`;
        document.getElementById('accuracy').textContent = `${accuracy}%`;
        document.getElementById('best-streak').textContent = this.maxStreak;
        
        // Result title
        const titleEl = document.getElementById('result-title');
        let resultMessage = '';
        if (accuracy === 100) {
            titleEl.textContent = 'Perfect Score! 🏆';
            resultMessage = `Perfect score! You got ${correctCount} out of ${this.answers.length} correct!`;
            Audio.playCelebration();
            Animations.launchConfetti();
        } else if (accuracy >= 80) {
            titleEl.textContent = 'Amazing Job! 🌟';
            resultMessage = `Amazing job! You got ${correctCount} out of ${this.answers.length} correct!`;
            Audio.playCelebration();
            Animations.miniBurst();
        } else if (accuracy >= 60) {
            titleEl.textContent = 'Great Work! 👏';
            resultMessage = `Great work! You got ${correctCount} out of ${this.answers.length} correct!`;
            Audio.playCorrect();
        } else {
            titleEl.textContent = 'Good Try! 💪';
            resultMessage = `Good try! You got ${correctCount} out of ${this.answers.length} correct!`;
            Audio.playGameOver();
        }
        
        // Speak results
        if (typeof App !== 'undefined' && App.speak) {
            setTimeout(() => App.speak(resultMessage), 500);
        }
        
        // Show new badges
        const rewardsEl = document.getElementById('new-rewards');
        if (newBadges.length > 0 && rewardsEl) {
            rewardsEl.innerHTML = `
                <h3>New Badges Earned! 🏅</h3>
                <div class="new-badges">
                    ${newBadges.map(b => `
                        <div class="badge-earned">
                            <span class="badge-icon-large">${b.icon}</span>
                            <span class="badge-name">${b.name}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            Audio.playBadge();
            
            // Mini confetti for each badge
            newBadges.forEach((_, i) => {
                setTimeout(() => Animations.miniBurst(), i * 300);
            });
        } else if (rewardsEl) {
            rewardsEl.innerHTML = '';
        }
        
        // Show facts learned
        const factsList = document.getElementById('facts-list');
        if (factsList) {
            factsList.innerHTML = this.answers.slice(0, 5).map(a => `
                <div class="fact-item">
                    <span class="fi fi-${a.country.id} fact-flag"></span>
                    <div class="fact-content">
                        <h4>${a.country.name}</h4>
                        <p>${a.country.funFact}</p>
                    </div>
                </div>
            `).join('');
        }
        
        // Daily streak message
        if (dailyStreak && dailyStreak > 1) {
            const rewardsEl = document.getElementById('new-rewards');
            if (rewardsEl) {
                rewardsEl.innerHTML += `
                    <div class="daily-streak-message">
                        🔥 ${dailyStreak} day streak! Keep it up!
                    </div>
                `;
            }
        }
        
        // Switch to results screen
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById('results-screen').classList.add('active');
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    window.Game = Game;
}
