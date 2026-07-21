# Implementation Plan - "Food Detective" (🍔 محقق الطعام) Web App

Development of a modern, interactive single-page web game for Grade 9 students (14–15 years old) in Jordan to practice English **Simple Present tense** and **Food Vocabulary**.

The plan is based on **Idea 1: Food Detective** from [ieda.md](file:///C:/Users/Khaledi7/Desktop/MyApps/simple%20persent%20Game/ieda.md).

---

## User Review Required

> [!NOTE]
> The app will be built using standard web technologies (**HTML5**, **Vanilla CSS**, **JavaScript**) and will be self-contained (works offline without external image/audio server dependencies by utilizing Unicode food emojis, CSS graphic cards, and the Web Audio API for sound effects).

---

## Proposed File Architecture

```
simple persent Game/
├── index.html       # HTML5 structure for Detective Game UI, score card, and quiz board
├── style.css        # Modern, vibrant design system, animations, responsive layouts
└── script.js        # Game engine, 20 questions dataset, scoring, sound effects, state management
```

---

## Proposed Implementation Steps

### 1. Structure (`index.html`)
- Create standard semantic HTML structure.
- Add Detective Header (Title, Level Indicator, Score, Streak, Timer/Progress Bar).
- Add Question Card (Character Avatar / Clue Bubble, Sentence with fill-in-the-blank).
- Add 4 Option Cards (Food item, Emoji/Icon, Interactive click targets).
- Add Feedback Modal / Overlay (Correct ✅ / Try Again ❌, Explanation).
- Add Final Scoreboard & Certificate Modal (Stars, Accuracy %, Retry Button).

### 2. Styling & Design System (`style.css`)
- **Theme**: Detective / Investigation theme with vibrant, engaging colors (sleek dark/indigo theme with gold & neon accents).
- **Typography**: Google Fonts (e.g. *Outfit* or *Poppins*).
- **Animations**: Dynamic hover effects, card flip/bounce animations for choices, pulsing feedback badges.
- **Responsive Layout**: Fluid CSS Grid / Flexbox matching desktops, tablets, and smartphones.

### 3. Logic & Game Engine (`script.js`)
- **Question Dataset**: 20 curated questions covering:
  - Food Vocabulary (Apple, Bread, Cheese, Fish, Rice, Pizza, Burger, Salad, Milk, Juice, etc.).
  - Simple Present Rules (*I/You/We/They eat* vs. *He/She/It eats*, *drink* vs. *drinks*, *like* vs. *likes*).
- **Game Features**:
  - Shuffle & Randomization algorithm so every play order is unique.
  - Instant Feedback with visual indicators and synthetic Web Audio sound effects (success chime / error buzz).
  - Dynamic Score & Streak counter (Bonus multipliers for consecutive correct answers).
  - Final Performance Assessment (Stars ⭐️⭐️⭐️, Feedback tailored for 9th graders).

---

## Verification Plan

### Manual Verification
1. **Gameplay Flow**: Verify question display -> answer selection -> feedback -> next question -> final score summary.
2. **Grammar & Vocabulary Accuracy**: Check all 20 questions for Grade 9 curriculum alignment (Simple Present third-person s/es rule).
3. **Responsiveness**: Verify proper rendering on desktop and mobile viewports.
4. **Offline / Standalone Compatibility**: Ensure no external network calls or missing asset errors occur.
