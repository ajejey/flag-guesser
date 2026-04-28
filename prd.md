# Product Requirements Document: Flag Guesser App for Kids

## 1. Overview

### 1.1 Product Summary
A client-side web application that makes learning world flags fun and engaging for children aged 6-12. The app combines educational content with gamification elements to create an addictive yet enriching experience.

### 1.2 Target Audience
- **Primary:** Children aged 6-12
- **Secondary:** Parents looking for educational screen time
- **Tertiary:** Teachers for classroom geography activities

### 1.3 Platform
- **Type:** Client-side web application (no server required)
- **Technologies:** HTML, CSS, JavaScript
- **Storage:** localStorage for progress persistence

---

## 2. Core Game Modes

### 2.1 Classic Quiz Mode
- Multiple choice format (4 options per question)
- Timer-based scoring (faster = more points)
- 10 questions per round
- Progressive difficulty (easy → medium → hard flags)

### 2.2 Streak Mode
- Answer as many consecutive questions correctly as possible
- One wrong answer ends the streak
- Difficulty increases with streak length
- Focus on quick recognition

### 2.3 Learn Mode
- No timer, no penalties
- Shows flag with country name and interesting facts
- Visual color/pattern hints
- Tracks learned flags for review

### 2.4 Daily Challenge
- One special flag per day
- Bonus points for completion
- Share results with friends
- Streak tracking for consecutive days played

### 2.5 Reverse Mode
- Shows country name, guess the flag from 3 options
- Different visual recognition skill
- Great for reinforcement learning

---

## 3. Gamification Features

### 3.1 Points System
- Base points: 100 per correct answer
- Time bonus: Up to 50 extra points based on speed
- Streak bonus: +10 points per consecutive correct answer
- Daily challenge: 2x multiplier

### 3.2 Achievement Badges
| Badge | Unlock Condition |
|-------|-----------------|
| 🌍 Explorer | Guess 10 flags correctly |
| 🗺️ Traveler | Guess 50 flags correctly |
| ⭐ Champion | Guess 100 flags correctly |
| 🔥 Streak Master | Achieve a 20-question streak |
| ⚡ Speedster | Answer correctly in under 2 seconds |
| 📚 Professor | Learn 50 flags in Learn Mode |
| 🎯 Perfect Round | Get 10/10 in Classic Mode |
| 📅 Daily Devotee | Play 7 days in a row |
| 🌈 Flag Collector | See all 195 country flags |
| 🏆 Grand Master | Unlock all other badges |

### 3.3 Collectible Stickers
- Earn virtual stickers for countries guessed correctly
- Sticker book to view collection
- Rarity levels: Common, Rare, Epic, Legendary
- Legendary stickers for hard-to-remember flags
- Printable sticker sheet option

### 3.4 Progress Tracking
- Total flags learned counter
- Accuracy percentage
- Personal best streak
- Time spent learning
- Country coverage map visualization

---

## 4. Visual & Audio Design

### 4.1 Visual Style
- **Theme:** Bright, playful, cartoon-inspired
- **Colors:** Vibrant primary colors with flag colors incorporated
- **Characters:** Friendly animal mascot as guide/commentator
- **Animations:** 
  - Bounce effect on correct answers
  - Shake effect on wrong answers
  - Confetti celebration for achievements
  - Smooth flag reveal transitions

### 4.2 Audio Features
- Cheerful background music (toggleable)
- Correct answer: celebratory sound + mascot "Yay!"
- Wrong answer: gentle "try again" sound
- Achievement unlock: special fanfare
- Button clicks: playful pop sounds
- All sounds can be muted

### 4.3 Flag Display
- Large, clear flag images (SVG format for crispness)
- Correct aspect ratios maintained
- Hover/tap to zoom feature
- Alternative names accepted (e.g., "USA" for "United States")

---

## 5. Educational Content

### 5.1 Flag Facts Database
Each flag includes:
- Country name
- Capital city
- Continent
- Population (kid-friendly comparison)
- Fun fact (e.g., "This country invented pizza!" for Italy)
- Flag meaning/colors explained simply

### 5.2 Difficulty Classification
- **Easy:** Major countries (USA, UK, France, Japan, Brazil)
- **Medium:** Recognizable flags (Canada, Australia, Germany, India)
- **Hard:** Similar-looking or lesser-known flags

### 5.3 Hints System
- Color hint: Reveals one dominant color
- Pattern hint: Describes stripes/symbols
- Letter hint: Reveals first letter of country name
- Continent hint: Shows which continent

---

## 6. User Interface

### 6.1 Navigation Structure
```
Home Screen
├── Play Now (quick start)
├── Game Modes
│   ├── Classic Quiz
│   ├── Streak Mode
│   ├── Learn Mode
│   └── Daily Challenge
├── My Collection
│   ├── Stickers
│   ├── Badges
│   └── Stats
└── Settings
    ├── Sound
    ├── Difficulty
    └── Reset Progress
```

### 6.2 Screen Requirements
- **Home:** Animated mascot welcome, quick play button, mode selection
- **Game Screen:** Large flag, 4 answer buttons, timer, score, hint button
- **Results Screen:** Score summary, new badges/stickers earned, fun facts learned
- **Collection Screen:** Grid of earned items, progress bars
- **Settings Screen:** Simple toggles, parent-friendly options

### 6.3 Responsive Design
- Mobile-first (phones/tablets primary target)
- Touch-friendly buttons (min 48px)
- Works offline after first load (service worker)

---

## 7. Technical Requirements

### 7.1 Data Structure
```javascript
// Flag data structure
{
  id: "us",
  name: "United States",
  altNames: ["USA", "United States of America", "America"],
  capital: "Washington D.C.",
  continent: "North America",
  difficulty: "easy",
  funFact: "The US has the world's largest economy!",
  flagColors: ["red", "white", "blue"],
  svgPath: "flags/us.svg"
}

// User progress structure
{
  totalScore: 1250,
  flagsLearned: ["us", "fr", "jp"],
  badges: ["explorer", "traveler"],
  stickers: [{ flagId: "us", rarity: "common" }],
  streakRecord: 15,
  dailyStreak: 3,
  lastPlayed: "2024-01-15"
}
```

### 7.2 Local Storage Schema
- `flagGuesser_progress`: User stats and unlocked items
- `flagGuesser_settings`: Sound, difficulty preferences
- `flagGuesser_daily`: Daily challenge state

### 7.3 Performance Requirements
- First contentful paint < 1.5s
- Flag images lazy loaded
- Smooth 60fps animations
- < 2MB total bundle size

### 7.4 Accessibility
- Screen reader compatible
- Keyboard navigation support
- High contrast mode option
- Dyslexia-friendly font option

---

## 8. Features by Priority

### 8.1 MVP (Must Have)
- [ ] Classic Quiz Mode (multiple choice, 4 options)
- [ ] 50 most recognizable flags
- [ ] Basic points system
- [ ] 5 achievement badges
- [ ] Sound effects toggle
- [ ] Progress persistence (localStorage)
- [ ] Mobile-responsive design

### 8.2 Version 1.1 (Should Have)
- [ ] Streak Mode
- [ ] Learn Mode with facts
- [ ] Sticker collection system
- [ ] Daily Challenge
- [ ] 100 total flags
- [ ] Hints system
- [ ] Difficulty levels

### 8.3 Version 1.2 (Nice to Have)
- [ ] Reverse Mode (name → flag)
- [ ] Printable sticker sheets
- [ ] Flag meaning explanations
- [ ] Share results feature
- [ ] 195 flags (full set)
- [ ] All 10 badges
- [ ] Achievement animations

### 8.4 Future Enhancements
- [ ] Multiplayer mode (local)
- [ ] Country map exploration
- [ ] National anthem clips
- [ ] Language localization
- [ ] Parent dashboard

---

## 9. Success Metrics

### 9.1 Engagement
- Average session duration > 5 minutes
- Return rate > 60% within 7 days
- Average 3+ sessions per user

### 9.2 Learning
- 50+ flags learned per active user
- Accuracy improvement over time
- Learn Mode utilization rate

### 9.3 Satisfaction
- Completion rate for daily challenges > 40%
- Badge collection progress
- Manual feedback submissions

---

## 10. Open Questions

1. Should we include dependent territories (e.g., Puerto Rico, Hong Kong)?
2. Do we need COPPA compliance features (under 13 data handling)?
3. Should there be a parent gate for settings changes?
4. Any specific countries to prioritize or exclude?
5. Preferred mascot character type (animal, robot, etc.)?

---

## 11. File Structure

```
flag-guesser/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── game.js
│   ├── data.js (flag database)
│   ├── storage.js
│   ├── audio.js
│   └── animations.js
├── assets/
│   ├── flags/ (SVG files)
│   ├── sounds/
│   └── stickers/
└── prd.md
```

---

**Document Version:** 1.0
**Last Updated:** 2026-04-26
**Status:** Draft for Review
