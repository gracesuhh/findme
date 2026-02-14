// Find Me - Main Game Entry Point
// Preserves start screen functionality and integrates with the scene engine

// Set start chapter from URL path when visiting /opener, /chapter1, etc.
// Skip if the page already set START_CHAPTER (e.g. chapter1/index.html inline script).
(function() {
    if (window.START_CHAPTER != null && window.SKIP_START_SCREEN != null) return;
    var path = window.location.pathname.replace(/\/$/, '').replace(/\/index\.html$/i, '');
    var segments = path.split('/').filter(Boolean);
    var segment = segments[segments.length - 1];
    if (segment === 'opener' || segment === 'epilogue' || segment === 'ending' || /^chapter\d+$/.test(segment)) {
        window.START_CHAPTER = segment;
        window.SKIP_START_SCREEN = true;
    }
})();

class FindMeGame {
    constructor() {
        // Check if story data is available
        if (typeof STORY_CHAPTERS === 'undefined' || typeof CHAPTER_ORDER === 'undefined') {
            console.error('Story data not loaded! Make sure storyData.js loads before game.js');
            return;
        }
        
        // Initialize story data and engine
        this.storyData = {
            chapters: STORY_CHAPTERS,
            chapterOrder: CHAPTER_ORDER
        };
        
        try {
            this.engine = new GameEngine(this.storyData);
            this.init();
        } catch (error) {
            console.error('Error initializing game:', error);
        }
    }
    
    init() {
        // Direct link to a chapter? (e.g. /opener or /chapter1)
        const startChapter = window.START_CHAPTER;
        const skipStartScreen = window.SKIP_START_SCREEN;
        if (skipStartScreen && startChapter) {
            this.startAtChapter(startChapter);
            return;
        }

        // START SCREEN - Preserve exactly as-is
        const startButton = document.getElementById('start-button');
        if (!startButton) {
            console.error('Start button not found!');
            return;
        }
        startButton.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Start button clicked!');
            this.startGame();
        });

        // Game screen click to advance
        const gameScreen = document.getElementById('game-screen');
        gameScreen.addEventListener('click', () => this.engine.advanceScene());

        // Keyboard support: space or enter to advance (only when game screen is active)
        document.addEventListener('keydown', (e) => {
            const gameScreen = document.getElementById('game-screen');
            if (gameScreen?.classList.contains('active')) {
                if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault(); // Prevent page scroll on spacebar
                    this.engine.advanceScene();
                }
            }
        });

        // Story complete (after ending chapter) – return to start screen
        window.addEventListener('storyComplete', () => this.returnToStartScreen());
    }

    /** Hide game screen and show start screen (after ending chapter). */
    returnToStartScreen() {
        const gameScreen = document.getElementById('game-screen');
        const startScreen = document.getElementById('start-screen');
        if (!gameScreen || !startScreen) return;
        gameScreen.classList.remove('active');
        startScreen.classList.add('active');
        this.pauseBGM();
    }

    /** Start background music (call when game screen is shown). */
    startBGM() {
        const bgm = document.getElementById('bgm');
        if (bgm) {
            bgm.volume = 0.7;
            bgm.play().catch(function () { /* autoplay may be blocked */ });
        }
    }

    /** Pause background music (call when returning to start screen). */
    pauseBGM() {
        const bgm = document.getElementById('bgm');
        if (bgm) bgm.pause();
    }

    /** Start directly at a chapter (used by /opener, /chapter1, etc.). */
    startAtChapter(chapterId) {
        const startScreen = document.getElementById('start-screen');
        const gameScreen = document.getElementById('game-screen');
        if (!startScreen || !gameScreen) {
            console.error('Screens not found!');
            return;
        }
        startScreen.classList.remove('active');
        gameScreen.classList.add('active');
        this.startBGM();

        gameScreen.addEventListener('click', () => this.engine.advanceScene());
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('game-screen')?.classList.contains('active') && (e.key === ' ' || e.key === 'Enter')) {
                e.preventDefault();
                this.engine.advanceScene();
            }
        });

        if (!this.engine.jumpTo(chapterId, 0)) {
            console.error('Could not start at chapter:', chapterId);
        }
    }
    
    /** Flow: Start page (bridge) -> click START -> pre_opener (disclaimer) -> opener -> … -> ending -> start. */
    startGame() {
        const startScreen = document.getElementById('start-screen');
        const gameScreen = document.getElementById('game-screen');
        if (!startScreen || !gameScreen) {
            console.error('Screens not found!');
            return;
        }
        startScreen.classList.remove('active');
        gameScreen.classList.add('active');
        this.startBGM();
        setTimeout(() => this.engine.startStory(), 100);  // starts at pre_opener, then opener
    }
    
    // Public API methods for external access
    nextScene() {
        return this.engine.nextScene();
    }
    
    prevScene() {
        return this.engine.prevScene();
    }
    
    jumpTo(chapterId, sceneIndex) {
        return this.engine.jumpTo(chapterId, sceneIndex);
    }
}

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing game...');
    try {
        if (typeof STORY_CHAPTERS === 'undefined') {
            console.error('STORY_CHAPTERS is not defined! Check script loading order.');
            return;
        }
        if (typeof CHAPTER_ORDER === 'undefined') {
            console.error('CHAPTER_ORDER is not defined! Check script loading order.');
            return;
        }
        window.game = new FindMeGame();
        console.log('Game initialized:', window.game);
    } catch (error) {
        console.error('Failed to initialize game:', error);
        console.error('Error stack:', error.stack);
    }
});
