# 🎴 The Cursed Tarot - Demo Guide

## The Experience

### Stage 1: The Witch's Welcome 🧙‍♀️

When you first open the application, you're greeted by:
- **Animated witches** floating on either side
- **A pulsing pumpkin** in the center
- **Shaking warning text** that reads "⚠️ WARNING: The spirits are restless tonight ⚠️"
- **A trembling button** that says "CLICK NEXT... IF YOU DARE"

The background shifts between purple and red gradients, setting an ominous mood.

### Stage 2: The Tarot Reading 🎴

After clicking "NEXT", you enter the tarot chamber where:
- **Five mysterious cards** float before you, each showing 🎴
- **Four monsters** (👹🧛🧟👺) drift in the background
- **Hovering over cards** makes them lift and glow
- **Clicking a card** triggers the ancient COBOL program

#### What Happens When You Click:

1. The card flips with a 3D rotation animation
2. The Node.js server executes the COBOL program (or JavaScript fallback)
3. The 1959 mainframe logic determines your fate
4. A reading appears showing:
   - **Card Name**: e.g., "THE HAUNTED PUMPKIN"
   - **Fortune**: A mystical message about your destiny
   - **Assigned Game**: Which of the five games you'll play

### Stage 3: The Haunted Games 🎮

Based on your card, you're transported to one of five games:

#### 🎃 Pumpkin Panic
- **Theme**: Orange glow
- **Objective**: Click falling pumpkins before they curse you
- **Mechanic**: Pumpkins spawn every 800ms at random positions
- **Score**: Track how many you catch

#### 👻 Ghost Hunt
- **Theme**: Purple mystical
- **Objective**: Catch vanishing spirits before they fade
- **Mechanic**: Ghosts spawn and slowly fade out (opacity animation)
- **Score**: Track captured spirits

#### 🧟 Zombie Escape
- **Theme**: Toxic green
- **Objective**: Click zombies to escape them
- **Mechanic**: Zombies spawn and must be eliminated within 3 seconds
- **Score**: Track successful escapes

#### 🕷️ Spider's Web
- **Theme**: Brown/web colors
- **Objective**: Catch spiders in the web
- **Mechanic**: Spiders spawn every 900ms
- **Score**: Track caught spiders

#### 💀 Skeleton Dance
- **Theme**: White/bone
- **Objective**: Click dancing skeletons
- **Mechanic**: Skeletons spawn every 850ms
- **Score**: Track dance partners

## The Technology Behind the Magic

### The COBOL Heart ❤️

```cobol
COMPUTE RANDOM-SEED = 
    CT-HOURS * 10000 + CT-MINUTES * 100 + CT-SECONDS
COMPUTE CARD-NUMBER = 
    FUNCTION MOD(RANDOM-SEED, 5) + 1
```

This authentic 1959 code uses system time to generate random card selections!

### The Node.js Bridge 🌉

```javascript
const { exec } = require('child_process');
const result = await execAsync('./bin/tarot');
const reading = parseCOBOLOutput(result.stdout);
```

Modern JavaScript executes the ancient COBOL binary and parses its output.

### The Fallback Safety Net 🕸️

If COBOL isn't available, JavaScript provides identical functionality:

```javascript
const cards = [
  { cardNumber: 1, name: 'THE HAUNTED PUMPKIN', game: 'PUMPKIN-PANIC', ... },
  // ... 4 more cards
];
const selected = cards[Math.floor(Math.random() * cards.length)];
```

## Kiro Features Showcase

### 📋 Specs
- **requirements.md**: 7 acceptance criteria
- **design.md**: Full architecture with Frankenstein stitching diagram
- **tasks.md**: Complete implementation breakdown

### 🎭 Steering
- **ghost-personality.md**: Custom AI personality for supernatural interactions
- Transforms all AI responses to use mystical tarot language

### 🪝 Agent Hooks
- **auto-haunt.json**: Triggers tarot readings on file save
- Automatically analyzes code changes with spooky feedback

### 🔌 MCP Integration
- **Filesystem server**: Configured for reading project files
- Auto-approved permissions for seamless operation

## Testing the Experience

1. **Start the server**: `npm run dev`
2. **Open browser**: http://localhost:3000
3. **Click through stages**: Welcome → Tarot → Game
4. **Try different cards**: Refresh and select different cards to see all 5 games
5. **Check console**: See if COBOL or fallback is running

## The Frankenstein Achievement 🧟

This project successfully stitches together:

| Technology | Year | Purpose |
|------------|------|---------|
| COBOL | 1959 | Card selection logic |
| Node.js | 2009 | Server bridge |
| Express | 2010 | REST API |
| ES6+ JavaScript | 2015+ | Frontend logic |
| HTML5/CSS3 | 2014+ | Modern UI |
| SVG | 2001 | Vector graphics |

**65 years of technology** working in harmony! 🎴

## Fun Facts

- The COBOL program uses IDENTIFICATION DIVISION, a syntax from 1959
- The random number generation uses mainframe-style time calculations
- The fallback proves the concept works even without COBOL
- All 5 games have unique spawn rates and mechanics
- The witch SVGs are hand-coded, not imported
- The project demonstrates every major Kiro feature

## Share Your Fate

After playing, share which card you drew and which game you played! The ancient spirits are curious about your destiny... 👻🎴💀
