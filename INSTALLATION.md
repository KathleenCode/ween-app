# 🎴 Installation Guide - Summoning the Cursed Tarot

## Prerequisites

Before you can resurrect the ancient COBOL spirits, you'll need:

1. **Node.js** (v14 or higher)
2. **npm** (comes with Node.js)
3. **GnuCOBOL** compiler (optional but recommended for authentic experience)

## Step 1: Install Node.js Dependencies

```bash
npm install
```

This summons the modern JavaScript spirits (Express.js).

## Step 2: Install GnuCOBOL (Optional)

The COBOL compiler allows you to run authentic 1959-era code. If you skip this, the app will use a JavaScript fallback that provides identical functionality.

### Windows

1. Download GnuCOBOL from: https://sourceforge.net/projects/gnucobol/
2. Run the installer
3. Add GnuCOBOL to your PATH environment variable
4. Verify installation: `cobc --version`

### macOS

```bash
brew install gnu-cobol
```

### Linux (Ubuntu/Debian)

```bash
sudo apt-get update
sudo apt-get install gnucobol
```

### Linux (Fedora/RHEL)

```bash
sudo dnf install gnucobol
```

## Step 3: Compile the COBOL Program

If you installed GnuCOBOL, compile the ancient tarot reader:

```bash
npm run compile-cobol
```

This creates the executable at `bin/tarot`.

**Note**: If compilation fails or you skipped GnuCOBOL installation, the app will automatically use the JavaScript fallback. You'll still get the full experience!

## Step 4: Start the Haunted Server

```bash
npm run dev
```

or

```bash
npm start
```

## Step 5: Enter the Cursed Realm

Open your browser and navigate to:

```
http://localhost:3000
```

The witch's welcome awaits you...

## Troubleshooting

### "cobc: command not found"

GnuCOBOL is not installed or not in your PATH. Either:
- Install GnuCOBOL following Step 2
- Or just run the app anyway - the JavaScript fallback will work perfectly!

### "Cannot find module 'express'"

Run `npm install` to summon the dependencies.

### Port 3000 is already in use

Another spirit occupies port 3000. Either:
- Stop the other process
- Or edit `src/server.js` and change `const PORT = 3000;` to another port

### COBOL program doesn't execute on Windows

Make sure:
1. GnuCOBOL is properly installed
2. The `bin/tarot.exe` file exists after compilation
3. You have execution permissions

If issues persist, the JavaScript fallback will activate automatically.

## Verifying the Resurrection

To confirm COBOL is running (not the fallback), check the server console output when you draw a card:

- **COBOL Active**: `🎴 Summoning the ancient COBOL spirits...`
- **Fallback Active**: `⚠️ COBOL spirits unavailable, using JavaScript necromancy...`

Both provide identical functionality - the choice is yours!

## Development Mode

The server runs in development mode by default. Any changes to server files require a restart.

For frontend changes (HTML/CSS/JS), just refresh your browser.

## The Frankenstein Achievement

You've successfully stitched together:
- ✅ COBOL from 1959
- ✅ Node.js from 2024
- ✅ Modern web technologies
- ✅ Five haunted games

The resurrection is complete! 🎴👻💀
