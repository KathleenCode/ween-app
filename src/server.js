import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(express.static(join(__dirname, '../public')));
app.use(express.json());

// API endpoint to draw a tarot card using COBOL
app.get('/api/draw-card', async (req, res) => {
  try {
    console.log('🎴 Summoning the ancient COBOL spirits...');
    
    // Try to execute the COBOL program
    let result;
    try {
      const cobolPath = join(__dirname, '../bin/tarot');
      result = await execAsync(cobolPath);
    } catch (cobolError) {
      // Fallback if COBOL isn't compiled - use JavaScript simulation
      console.log('⚠️ COBOL spirits unavailable, using JavaScript necromancy...');
      result = simulateCOBOL();
    }
    
    const reading = parseCOBOLOutput(result.stdout || result);
    
    console.log('✨ Card drawn:', reading.name);
    res.json(reading);
    
  } catch (error) {
    console.error('💀 Error summoning spirits:', error);
    res.status(500).json({ error: 'The spirits are restless...' });
  }
});

// Parse COBOL program output
function parseCOBOLOutput(output) {
  const lines = output.split('\n');
  const reading = {};
  
  lines.forEach(line => {
    if (line.startsWith('CARD:')) {
      reading.cardNumber = parseInt(line.split(':')[1].trim());
    } else if (line.startsWith('NAME:')) {
      reading.name = line.split(':')[1].trim();
    } else if (line.startsWith('GAME:')) {
      reading.game = line.split(':')[1].trim();
    } else if (line.startsWith('FORTUNE:')) {
      reading.fortune = line.split(':')[1].trim();
    }
  });
  
  return reading;
}

// Fallback JavaScript simulation of COBOL logic
function simulateCOBOL() {
  const cards = [
    {
      cardNumber: 1,
      name: 'THE HAUNTED PUMPKIN',
      game: 'PUMPKIN-PANIC',
      fortune: 'The spirits guide you to harvest cursed gourds...'
    },
    {
      cardNumber: 2,
      name: 'THE PHANTOM SPIRIT',
      game: 'GHOST-HUNT',
      fortune: 'Phantoms await your arrival in the haunted realm...'
    },
    {
      cardNumber: 3,
      name: 'THE ZOMBIE HORDE',
      game: 'ZOMBIE-ESCAPE',
      fortune: 'The undead rise and only you can escape their grasp'
    },
    {
      cardNumber: 4,
      name: 'THE CURSED SPIDER',
      game: 'SPIDER-WEB',
      fortune: "A spider's web of fate entangles your destiny..."
    },
    {
      cardNumber: 5,
      name: 'THE SKELETON KING',
      game: 'SKELETON-DANCE',
      fortune: 'The skeleton king demands you dance with death...'
    }
  ];
  
  const selected = cards[Math.floor(Math.random() * cards.length)];
  
  // Format like COBOL output
  return `CARD:${selected.cardNumber}\nNAME:${selected.name}\nGAME:${selected.game}\nFORTUNE:${selected.fortune}`;
}

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🎴 The Cursed Tarot haunts http://localhost:${PORT}`);
  console.log('🕯️ The ancient COBOL spirits have been summoned...');
});
