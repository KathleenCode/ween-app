// Stage management
let currentStage = 'welcome';
let selectedReading = null;

// Stage transitions
function showStage(stageName) {
    document.querySelectorAll('.stage').forEach(stage => {
        stage.classList.remove('active');
    });
    document.getElementById(`${stageName}-stage`).classList.add('active');
    currentStage = stageName;
}

// Welcome Stage
document.getElementById('enter-btn').addEventListener('click', () => {
    showStage('tarot');
});

// Tarot Stage - Card Selection
document.querySelectorAll('.tarot-card').forEach(card => {
    card.addEventListener('click', async function() {
        if (this.classList.contains('selected')) return;
        
        // Disable all cards
        document.querySelectorAll('.tarot-card').forEach(c => {
            c.style.pointerEvents = 'none';
        });
        
        // Mark as selected
        this.classList.add('selected');
        
        // Call COBOL backend to draw card
        try {
            const response = await fetch('/api/draw-card');
            const reading = await response.json();
            
            selectedReading = reading;
            
            // Show the reading after animation
            setTimeout(() => {
                displayReading(reading);
            }, 1000);
            
        } catch (error) {
            console.error('Error drawing card:', error);
            alert('The spirits are unresponsive... Try again.');
            location.reload();
        }
    });
});

function displayReading(reading) {
    const resultDiv = document.getElementById('reading-result');
    resultDiv.querySelector('.card-name').textContent = reading.name;
    resultDiv.querySelector('.fortune-text').textContent = reading.fortune;
    resultDiv.classList.remove('hidden');
}

// Play Game Button
document.getElementById('play-game-btn').addEventListener('click', () => {
    if (selectedReading) {
        showStage('game');
        loadGame(selectedReading.game);
    }
});

// Back to Tarot
document.getElementById('back-to-tarot').addEventListener('click', () => {
    location.reload(); // Reset everything
});

// Game Loading
function loadGame(gameName) {
    const gameContent = document.getElementById('game-content');
    
    switch(gameName.trim()) {
        case 'PUMPKIN-PANIC':
            gameContent.innerHTML = createPumpkinPanic();
            initPumpkinPanic();
            break;
        case 'GHOST-HUNT':
            gameContent.innerHTML = createGhostHunt();
            initGhostHunt();
            break;
        case 'ZOMBIE-ESCAPE':
            gameContent.innerHTML = createZombieEscape();
            initZombieEscape();
            break;
        case 'SPIDER-WEB':
            gameContent.innerHTML = createSpiderWeb();
            initSpiderWeb();
            break;
        case 'SKELETON-DANCE':
            gameContent.innerHTML = createSkeletonDance();
            initSkeletonDance();
            break;
        default:
            gameContent.innerHTML = '<h2>Game coming soon...</h2>';
    }
}

// ===== GAME 1: PUMPKIN PANIC =====
function createPumpkinPanic() {
    return `
        <div class="game-frame pumpkin-game">
            <h2 class="game-title">🎃 PUMPKIN PANIC 🎃</h2>
            <div class="game-score">Score: <span id="pumpkin-score">0</span></div>
            <div class="game-instructions">Click the pumpkins before they curse you!</div>
            <div class="game-area" id="pumpkin-area"></div>
        </div>
    `;
}

function initPumpkinPanic() {
    let score = 0;
    const area = document.getElementById('pumpkin-area');
    
    function spawnPumpkin() {
        const pumpkin = document.createElement('div');
        pumpkin.className = 'game-object';
        pumpkin.textContent = '🎃';
        pumpkin.style.position = 'absolute';
        pumpkin.style.left = Math.random() * 80 + '%';
        pumpkin.style.top = Math.random() * 80 + '%';
        
        pumpkin.addEventListener('click', () => {
            score++;
            document.getElementById('pumpkin-score').textContent = score;
            pumpkin.remove();
        });
        
        area.appendChild(pumpkin);
        
        setTimeout(() => {
            if (pumpkin.parentElement) {
                pumpkin.remove();
            }
        }, 2000);
    }
    
    setInterval(spawnPumpkin, 800);
}

// ===== GAME 2: GHOST HUNT =====
function createGhostHunt() {
    return `
        <div class="game-frame ghost-game">
            <h2 class="game-title">👻 GHOST HUNT 👻</h2>
            <div class="game-score">Captured: <span id="ghost-score">0</span></div>
            <div class="game-instructions">Catch the vanishing spirits!</div>
            <div class="game-area" id="ghost-area"></div>
        </div>
    `;
}

function initGhostHunt() {
    let score = 0;
    const area = document.getElementById('ghost-area');
    
    function spawnGhost() {
        const ghost = document.createElement('div');
        ghost.className = 'game-object';
        ghost.textContent = '👻';
        ghost.style.position = 'absolute';
        ghost.style.left = Math.random() * 80 + '%';
        ghost.style.top = Math.random() * 80 + '%';
        ghost.style.opacity = '1';
        
        ghost.addEventListener('click', () => {
            score++;
            document.getElementById('ghost-score').textContent = score;
            ghost.remove();
        });
        
        area.appendChild(ghost);
        
        // Fade out
        let opacity = 1;
        const fadeInterval = setInterval(() => {
            opacity -= 0.05;
            ghost.style.opacity = opacity;
            if (opacity <= 0) {
                clearInterval(fadeInterval);
                ghost.remove();
            }
        }, 100);
    }
    
    setInterval(spawnGhost, 1000);
}

// ===== GAME 3: ZOMBIE ESCAPE =====
function createZombieEscape() {
    return `
        <div class="game-frame zombie-game">
            <h2 class="game-title">🧟 ZOMBIE ESCAPE 🧟</h2>
            <div class="game-score">Escaped: <span id="zombie-score">0</span></div>
            <div class="game-instructions">Click zombies to escape them!</div>
            <div class="game-area" id="zombie-area"></div>
        </div>
    `;
}

function initZombieEscape() {
    let score = 0;
    const area = document.getElementById('zombie-area');
    
    function spawnZombie() {
        const zombie = document.createElement('div');
        zombie.className = 'game-object';
        zombie.textContent = '🧟';
        zombie.style.position = 'absolute';
        zombie.style.left = Math.random() * 80 + '%';
        zombie.style.top = Math.random() * 80 + '%';
        
        zombie.addEventListener('click', () => {
            score++;
            document.getElementById('zombie-score').textContent = score;
            zombie.textContent = '💨';
            setTimeout(() => zombie.remove(), 300);
        });
        
        area.appendChild(zombie);
        
        setTimeout(() => {
            if (zombie.parentElement) {
                zombie.remove();
            }
        }, 3000);
    }
    
    setInterval(spawnZombie, 1000);
}

// ===== GAME 4: SPIDER WEB =====
function createSpiderWeb() {
    return `
        <div class="game-frame spider-game">
            <h2 class="game-title">🕷️ SPIDER'S WEB 🕷️</h2>
            <div class="game-score">Caught: <span id="spider-score">0</span></div>
            <div class="game-instructions">Click the spiders in the web!</div>
            <div class="game-area" id="spider-area"></div>
        </div>
    `;
}

function initSpiderWeb() {
    let score = 0;
    const area = document.getElementById('spider-area');
    
    function spawnSpider() {
        const spider = document.createElement('div');
        spider.className = 'game-object';
        spider.textContent = '🕷️';
        spider.style.position = 'absolute';
        spider.style.left = Math.random() * 80 + '%';
        spider.style.top = Math.random() * 80 + '%';
        
        spider.addEventListener('click', () => {
            score++;
            document.getElementById('spider-score').textContent = score;
            spider.textContent = '🕸️';
            setTimeout(() => spider.remove(), 500);
        });
        
        area.appendChild(spider);
        
        setTimeout(() => {
            if (spider.parentElement) {
                spider.remove();
            }
        }, 2500);
    }
    
    setInterval(spawnSpider, 900);
}

// ===== GAME 5: SKELETON DANCE =====
function createSkeletonDance() {
    return `
        <div class="game-frame skeleton-game">
            <h2 class="game-title">💀 SKELETON DANCE 💀</h2>
            <div class="game-score">Dances: <span id="skeleton-score">0</span></div>
            <div class="game-instructions">Click the dancing skeletons!</div>
            <div class="game-area" id="skeleton-area"></div>
        </div>
    `;
}

function initSkeletonDance() {
    let score = 0;
    const area = document.getElementById('skeleton-area');
    
    function spawnSkeleton() {
        const skeleton = document.createElement('div');
        skeleton.className = 'game-object';
        skeleton.textContent = '💀';
        skeleton.style.position = 'absolute';
        skeleton.style.left = Math.random() * 80 + '%';
        skeleton.style.top = Math.random() * 80 + '%';
        
        skeleton.addEventListener('click', () => {
            score++;
            document.getElementById('skeleton-score').textContent = score;
            skeleton.textContent = '🦴';
            setTimeout(() => skeleton.remove(), 400);
        });
        
        area.appendChild(skeleton);
        
        setTimeout(() => {
            if (skeleton.parentElement) {
                skeleton.remove();
            }
        }, 2200);
    }
    
    setInterval(spawnSkeleton, 850);
}
