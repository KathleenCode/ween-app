# 🎴 Quick Start - The Cursed Tarot

## Fastest Path to Playing

### Option 1: Without COBOL (Easiest)

```bash
npm install
npm start
```

Open http://localhost:3000 and play immediately! The JavaScript fallback provides full functionality.

### Option 2: With COBOL (Authentic Experience)

**Install GnuCOBOL:**
- **Windows**: Download from https://sourceforge.net/projects/gnucobol/
- **Mac**: `brew install gnu-cobol`
- **Linux**: `sudo apt-get install gnucobol`

**Then:**
```bash
npm install
npm run compile-cobol
npm start
```

Open http://localhost:3000 and experience authentic 1959 mainframe magic!

## What You'll See

1. **Welcome Screen**: Witches and pumpkins with a scary button
2. **Tarot Cards**: Click any of 5 cards to draw your fate
3. **Your Game**: Play the game assigned by the ancient spirits!

## The Five Games

- 🎃 **Pumpkin Panic**: Click pumpkins before they vanish
- 👻 **Ghost Hunt**: Catch fading spirits
- 🧟 **Zombie Escape**: Eliminate zombies
- 🕷️ **Spider's Web**: Catch spiders
- 💀 **Skeleton Dance**: Click dancing skeletons

## Troubleshooting

**Port 3000 in use?**
Edit `src/server.js` line 18: `const PORT = 3000;` → change to another port

**npm command not working?**
Try: `cmd /c npm install` and `cmd /c npm start`

**Want to see all games?**
Refresh the page and select different cards!

## The Magic Behind It

Your card selection is determined by:
- **With COBOL**: Authentic 1959 mainframe code
- **Without COBOL**: JavaScript simulation (identical results)

Either way, you get the full Frankenstein experience! 🧟

---

**Ready? The spirits await...** 🎴👻💀
