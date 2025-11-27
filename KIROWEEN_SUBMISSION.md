# 🎴 The Cursed Tarot - Kiroween Hackathon Submission

## Category: 🧟 FRANKENSTEIN

**"Stitch together a chimera of technologies into one app. Bring together seemingly incompatible elements to build something unexpectedly powerful."**

## The Unholy Creation

**The Cursed Tarot** resurrects COBOL from 1959 and stitches it together with modern web technologies to create a supernatural tarot card game selector. Ancient mainframe logic determines which of five haunted mini-games users will play.

## The Frankenstein Stitching

This project combines technologies separated by **65 years**:

```
┌─────────────────────────────────────────┐
│      Modern Web Frontend (2024)         │
│   HTML5 / CSS3 / JavaScript ES6+        │
│   (3 Stages: Welcome → Tarot → Games)  │
└──────────────┬──────────────────────────┘
               │ HTTP/REST
┌──────────────▼──────────────────────────┐
│       Node.js Bridge Server             │
│        Express.js (2024)                │
└──────────────┬──────────────────────────┘
               │ Child Process
┌──────────────▼──────────────────────────┐
│    RESURRECTED COBOL PROGRAM (1959)     │
│      Ancient Mainframe Logic            │
│    Tarot Card Selection Algorithm       │
└─────────────────────────────────────────┘
```

### The Incompatible Elements

1. **COBOL (1959)**: Mainframe language with IDENTIFICATION DIVISION, PROCEDURE DIVISION syntax
2. **Node.js (2009)**: Modern JavaScript runtime
3. **Express (2010)**: Web framework
4. **ES6+ JavaScript (2015+)**: Modern frontend code
5. **HTML5/CSS3 (2014+)**: Contemporary web standards

## The Experience

### Stage 1: The Witch's Welcome 🧙‍♀️
- Animated SVG witches and pumpkins
- Floating, pulsing, and shaking CSS animations
- Gradient background with color shifting
- Trembling "CLICK NEXT" button

### Stage 2: The Tarot Reading 🎴
- Five mysterious tarot cards
- Floating monster emojis in background
- Click triggers COBOL execution
- Ancient 1959 logic determines fate
- Card reveals name, fortune, and game assignment

### Stage 3: The Haunted Games 🎮
Five fully playable mini-games:
- 🎃 **Pumpkin Panic**: Click falling jack-o'-lanterns
- 👻 **Ghost Hunt**: Catch fading spirits
- 🧟 **Zombie Escape**: Eliminate the undead
- 🕷️ **Spider's Web**: Catch spiders
- 💀 **Skeleton Dance**: Click dancing skeletons

## The COBOL Heart

Authentic 1959-style code powers the tarot selection:

```cobol
IDENTIFICATION DIVISION.
PROGRAM-ID. TAROT-READER.
AUTHOR. THE-SPIRITS-OF-1959.

PROCEDURE DIVISION.
MAIN-PROCEDURE.
    PERFORM GENERATE-RANDOM-CARD
    PERFORM DISPLAY-CARD-READING
    STOP RUN.

GENERATE-RANDOM-CARD.
    ACCEPT CURRENT-TIME FROM TIME
    COMPUTE RANDOM-SEED = 
        CT-HOURS * 10000 + CT-MINUTES * 100 + CT-SECONDS
    COMPUTE CARD-NUMBER = 
        FUNCTION MOD(RANDOM-SEED, 5) + 1.
```

This mainframe-style randomization uses system time to generate card selections!

## Kiro Features Showcase

### 📋 Specs (Full Implementation)
- **requirements.md**: 7 acceptance criteria covering all stages
- **design.md**: Complete architecture with correctness properties
- **tasks.md**: Detailed implementation breakdown (16 task groups)

### 🎭 Steering (Custom AI Personality)
- **ghost-personality.md**: Transforms AI into mystical tarot reader
- Uses supernatural terminology throughout
- Celebrates the Frankenstein achievement

### 🪝 Agent Hooks (Auto-Trigger)
- **auto-haunt.json**: Triggers tarot readings on file save
- Monitors .js, .ts, .cob, .html, .css files
- Provides mystical code review feedback

### 🔌 MCP Integration (Filesystem Access)
- Configured filesystem MCP server
- Auto-approved read permissions
- Enables seamless file operations

## Technical Highlights

### The Bridge Between Worlds
```javascript
// Node.js executes COBOL and parses output
const { exec } = require('child_process');
const result = await execAsync('./bin/tarot');
const reading = parseCOBOLOutput(result.stdout);
```

### Fallback Safety Net
If COBOL isn't compiled, JavaScript simulation provides identical functionality - proving the concept works universally!

### Visual Sorcery
- Custom SVG illustrations (witches, pumpkins)
- 15+ CSS keyframe animations
- Spooky fonts: Nosifer, Creepster, VT323
- Responsive design with mobile support

## Why This Embodies Frankenstein

1. **True Resurrection**: Not just themed - actually uses COBOL from 1959
2. **Incompatible Stitching**: Mainframe language + Modern web stack
3. **Unexpected Power**: Ancient logic drives contemporary gaming
4. **Proves Viability**: Shows "dead" tech can innovate
5. **Seamless Integration**: 65-year gap bridged elegantly

## Installation

```bash
# Install Node.js dependencies
npm install

# Optional: Compile COBOL (requires GnuCOBOL)
npm run compile-cobol

# Start the haunted server
npm run dev

# Open browser
http://localhost:3000
```

**Note**: Works with or without COBOL compiler - JavaScript fallback included!

## Project Structure

```
cursed-tarot/
├── src/
│   ├── cobol/
│   │   └── TAROT.cob          # 1959 COBOL program
│   └── server.js              # Node.js bridge
├── public/
│   ├── index.html             # 3-stage interface
│   ├── style.css              # Spooky animations
│   └── app.js                 # Frontend logic + 5 games
├── specs/
│   └── haunted-analyzer/
│       ├── requirements.md    # 7 acceptance criteria
│       ├── design.md          # Architecture & properties
│       └── tasks.md           # Implementation plan
├── .kiro/
│   ├── steering/
│   │   └── ghost-personality.md  # AI personality
│   ├── hooks/
│   │   └── auto-haunt.json    # File save trigger
│   └── settings/
│       └── mcp.json           # MCP configuration
├── bin/                       # Compiled COBOL binary
├── examples/                  # Demo code files
├── README.md                  # Project overview
├── INSTALLATION.md            # Setup guide
├── DEMO.md                    # Experience walkthrough
└── package.json               # Dependencies
```

## The Achievement

We've successfully:
- ✅ Resurrected COBOL from 1959
- ✅ Stitched it with Node.js/Express from 2024
- ✅ Created 3 distinct visual stages
- ✅ Built 5 fully playable games
- ✅ Implemented all Kiro features (Specs, Steering, Hooks, MCP)
- ✅ Proved dead tech can power modern innovation

## The Frankenstein Spirit

This project proves that even technologies declared "obsolete" can be brought back to life and combined with cutting-edge frameworks to create something unexpectedly powerful and entertaining. The ancient COBOL spirits from 1959 now determine the fate of modern web users in 2024!

**The resurrection is complete. The stitching holds. The monster lives!** 🎴👻💀

---

*"It's alive! ALIVE!"* - Dr. Frankenstein (and us, probably)
