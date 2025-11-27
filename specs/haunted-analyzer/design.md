# 🎴 The Cursed Tarot - Design

## Architecture

### System Components - The Frankenstein Stitching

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

This unholy union stitches together technologies separated by 65 years!

## Correctness Properties

### P1: Welcome Stage Manifestation
**Maps to**: AC1
**Property**: Welcome stage SHALL display animated SVG witches and pumpkins with CSS animations
**Verification**: Visual inspection of float, pulse, and shake animations

### P2: COBOL Execution or Fallback
**Maps to**: AC2
**Property**: System SHALL attempt COBOL execution; on failure, JavaScript simulation SHALL provide identical output format
**Verification**: Test both COBOL and fallback paths produce valid card readings

### P3: Five Card Presentation
**Maps to**: AC3
**Property**: Tarot stage SHALL render exactly 5 clickable cards with monster background elements
**Verification**: DOM inspection confirms 5 .tarot-card elements and 4 .monster elements

### P4: Card Reading Format
**Maps to**: AC4
**Property**: Card selection SHALL return: cardNumber, name, game, fortune in consistent format
**Verification**: API response validation against schema

### P5: Game Variety
**Maps to**: AC5
**Property**: System SHALL support 5 distinct games, each with unique mechanics and visual themes
**Verification**: Each game loads with correct title, colors, and interactive elements

### P6: Stage Transition Flow
**Maps to**: AC6
**Property**: Stage transitions SHALL follow: welcome → tarot → game with proper state management
**Verification**: Navigation flow testing and stage visibility toggling

### P7: Technology Resurrection
**Maps to**: AC7
**Property**: COBOL program SHALL use authentic 1959-era syntax (IDENTIFICATION DIVISION, PROCEDURE DIVISION, etc.)
**Verification**: COBOL compiler acceptance and execution

## Technical Design

### COBOL Fortune Telling Algorithm

The ancient spirits use mainframe logic to determine fate:

```cobol
COMPUTE RANDOM-SEED = 
    CT-HOURS * 10000 + CT-MINUTES * 100 + CT-SECONDS
COMPUTE CARD-NUMBER = 
    FUNCTION MOD(RANDOM-SEED, 5) + 1
```

This 1959 randomization ritual uses system time to generate card selections!

### Stage Management (JavaScript)

```javascript
function showStage(stageName) {
    document.querySelectorAll('.stage').forEach(stage => {
        stage.classList.remove('active');
    });
    document.getElementById(`${stageName}-stage`).classList.add('active');
}
```

### API Bridge (Node.js → COBOL)

```javascript
const { exec } = require('child_process');
const result = await execAsync('./bin/tarot');
const reading = parseCOBOLOutput(result.stdout);
```

### Game Mechanics

Each game spawns interactive objects at random positions:

- **Pumpkin Panic**: Click falling pumpkins (800ms spawn rate)
- **Ghost Hunt**: Catch fading spirits (1000ms spawn, opacity fade)
- **Zombie Escape**: Eliminate zombies (1000ms spawn, 3s lifetime)
- **Spider's Web**: Catch spiders (900ms spawn)
- **Skeleton Dance**: Click dancing skeletons (850ms spawn)

## UI/UX Design

### Stage 1: Welcome
- **Background**: Purple-to-black gradient with animation
- **Elements**: 2 witches + 1 pumpkin (SVG)
- **Animations**: Float (3s), pulse (2s), shake (0.5s)
- **Typography**: Nosifer font, red glow

### Stage 2: Tarot
- **Background**: Radial purple gradient
- **Cards**: 5 cards (150x220px) with gold borders
- **Monsters**: 4 floating emoji in background (opacity 0.3)
- **Animations**: Card hover lift, monster float

### Stage 3: Games
- **Background**: Pure black
- **Theme Colors**:
  - Pumpkin: `#ff6600`
  - Ghost: `#9370DB`
  - Zombie: `#228B22`
  - Spider: `#8B4513`
  - Skeleton: `#fff`

### Typography Hierarchy
- **Titles**: Nosifer (cursed horror font)
- **Buttons**: Creepster (playful spooky)
- **Body**: VT323 (retro terminal)

## Integration Points

### Kiro Features
- **Specs**: Full requirements/design/tasks documentation
- **Steering**: Ghost personality for all AI interactions
- **Hooks**: Auto-trigger tarot readings on file changes
- **MCP**: Filesystem access for game assets

### COBOL Compilation
```bash
cobc -x -o bin/tarot src/cobol/TAROT.cob
```

GnuCOBOL compiler resurrects the 1959 code into modern executable!

## The Frankenstein Achievement

This project truly embodies the Frankenstein category by:

1. **Resurrecting Dead Tech**: COBOL from 1959 brought back to life
2. **Stitching Incompatible Parts**: Mainframe language + Modern web stack
3. **Creating New Life**: Ancient logic powers contemporary gaming experience
4. **Proving Viability**: Shows even "obsolete" tech can drive innovation

The spirits of the past and present dance together in unholy harmony! 🎴👻
