// Find Me - Game Engine
// Handles scene rendering, navigation, typewriter, and game overlays

class GameEngine {
    constructor(storyData) {
        this.storyData = storyData;
        // Use chapterOrder from storyData, or fall back to global CHAPTER_ORDER
        this.chapterOrder = storyData.chapterOrder || (typeof CHAPTER_ORDER !== 'undefined' ? CHAPTER_ORDER : []);
        this.currentChapterIndex = 0;
        this.currentSceneIndex = 0;
        this.isTyping = false;
        this.typewriterSpeed = 50; // milliseconds per character
        this.typewriterTimeoutId = null;
        this.activeGameOverlay = null;
        this.completedGames = new Set(); // Track completed games
        this.debugMode = false;
        this.debugSelected = null; // 'textbox' or 'game'
        // Cache-bust so resized/updated assets load after refresh (new timestamp per page load)
        this.assetVersion = Date.now();
        
        this.init();
    }
    
    /** Append version query to asset URL so the browser loads fresh images after you resize/update assets. */
    assetUrl(url) {
        if (!url) return url;
        if (url.startsWith('data:')) return url;
        const sep = url.indexOf('?') >= 0 ? '&' : '?';
        return url + sep + 'v=' + this.assetVersion;
    }
    
    init() {
        try {
            // Preload all scene backgrounds
            this.preloadImages();
            
            // Set up game overlay event listeners
            this.setupGameOverlayListeners();
            
            // Set up debug mode
            this.setupDebugMode();
        } catch (error) {
            console.error('Error in engine init:', error);
        }
    }
    
    preloadImages() {
        // Preload all scene backgrounds from all chapters
        if (!this.chapterOrder || !this.storyData || !this.storyData.chapters) {
            console.warn('Cannot preload images: story data not ready');
            return;
        }
        
        try {
            this.chapterOrder.forEach(chapterId => {
                const chapter = this.storyData.chapters[chapterId];
                if (chapter && Array.isArray(chapter)) {
                    chapter.forEach(scene => {
                        if (!scene) return;
                        if (scene.background) {
                            const img = new Image();
                            img.src = this.assetUrl(scene.background);
                        }
                        if (scene.backgroundRightImage) {
                            const img = new Image();
                            img.src = this.assetUrl(scene.backgroundRightImage);
                        }
                    });
                }
            });
        } catch (error) {
            console.error('Error preloading images:', error);
        }
    }
    
    setupGameOverlayListeners() {
        // Listen for game completion events
        window.addEventListener('gameComplete', (e) => {
            const gameId = e.detail?.gameId;
            if (gameId) {
                this.completedGames.add(gameId);
                const currentScene = this.getCurrentScene();
                if (currentScene?.game && currentScene.game.id === gameId) {
                    if (currentScene.game.closeOnComplete) {
                        this.hideGameOverlay();
                    }
                }
            }
        });
    }
    
    setupDebugMode() {
        document.addEventListener('keydown', (e) => {
            // Only handle debug keys when game screen is active
            const gameScreen = document.getElementById('game-screen');
            if (!gameScreen?.classList.contains('active')) return;
            
            // Toggle debug mode with 'D'
            if (e.key === 'd' || e.key === 'D') {
                e.preventDefault();
                this.toggleDebugMode();
                return;
            }
            
            if (!this.debugMode) return;
            
            // Select textbox with 'T'
            if (e.key === 't' || e.key === 'T') {
                e.preventDefault();
                this.debugSelected = 'textbox';
                console.log('Debug: Selected TextBox');
                return;
            }
            
            // Select game overlay with 'G'
            if (e.key === 'g' || e.key === 'G') {
                e.preventDefault();
                this.debugSelected = 'game';
                console.log('Debug: Selected GameOverlay');
                return;
            }
            
            // Arrow keys for nudging
            if (this.debugSelected && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                e.preventDefault();
                const step = e.shiftKey ? 0.05 : 0.01;
                this.nudgePosition(e.key, step);
            }
        });
    }
    
    toggleDebugMode() {
        this.debugMode = !this.debugMode;
        const debugOverlay = document.getElementById('debug-overlay');
        if (debugOverlay) {
            debugOverlay.classList.toggle('hidden', !this.debugMode);
        }
        console.log('Debug mode:', this.debugMode ? 'ON' : 'OFF');
        if (this.debugMode) {
            this.updateDebugInfo();
        }
    }
    
    nudgePosition(key, step) {
        const scene = this.getCurrentScene();
        if (!scene) return;
        
        if (this.debugSelected === 'textbox') {
            if (key === 'ArrowUp') scene.textBoxPosition.y = Math.max(0, scene.textBoxPosition.y - step);
            if (key === 'ArrowDown') scene.textBoxPosition.y = Math.min(1, scene.textBoxPosition.y + step);
            if (key === 'ArrowLeft') scene.textBoxPosition.x = Math.max(0, scene.textBoxPosition.x - step);
            if (key === 'ArrowRight') scene.textBoxPosition.x = Math.min(1, scene.textBoxPosition.x + step);
            this.showScene(this.currentChapterIndex, this.currentSceneIndex);
            this.logSceneConfig();
        } else if (this.debugSelected === 'game' && scene.game) {
            if (key === 'ArrowUp') scene.game.position.y = Math.max(0, scene.game.position.y - step);
            if (key === 'ArrowDown') scene.game.position.y = Math.min(1, scene.game.position.y + step);
            if (key === 'ArrowLeft') scene.game.position.x = Math.max(0, scene.game.position.x - step);
            if (key === 'ArrowRight') scene.game.position.x = Math.min(1, scene.game.position.x + step);
            this.updateGameOverlay();
            this.logSceneConfig();
        }
    }
    
    logSceneConfig() {
        const scene = this.getCurrentScene();
        if (!scene) return;
        
        const config = {
            chapterId: scene.chapterId,
            id: scene.id,
            textBoxPosition: { x: scene.textBoxPosition.x, y: scene.textBoxPosition.y }
        };
        if (scene.game) {
            config.game = { position: { x: scene.game.position.x, y: scene.game.position.y } };
        }
        console.log('Scene config:', JSON.stringify(config, null, 2));
    }
    
    updateDebugInfo() {
        const debugOverlay = document.getElementById('debug-overlay');
        if (!debugOverlay) return;
        
        const scene = this.getCurrentScene();
        if (!scene) return;
        
        const info = document.getElementById('debug-info');
        if (info) {
            info.innerHTML = `
                <div>Chapter: ${scene.chapterId}</div>
                <div>Scene Index: ${this.currentSceneIndex}</div>
                <div>Scene ID: ${scene.id}</div>
                <div>TextBox: x=${scene.textBoxPosition.x.toFixed(2)}, y=${scene.textBoxPosition.y.toFixed(2)}</div>
                ${scene.game ? `<div>Game: x=${scene.game.position.x.toFixed(2)}, y=${scene.game.position.y.toFixed(2)}</div>` : ''}
                <div>Selected: ${this.debugSelected || 'none'}</div>
            `;
        }
    }
    
    getCurrentChapter() {
        const chapterId = this.chapterOrder[this.currentChapterIndex];
        return this.storyData.chapters[chapterId] || null;
    }
    
    getCurrentScene() {
        const chapter = this.getCurrentChapter();
        if (!chapter || this.currentSceneIndex >= chapter.length) {
            return null;
        }
        return chapter[this.currentSceneIndex];
    }
    
    startStory() {
        // Start from the beginning (opener chapter, first scene)
        console.log('Starting story from beginning...');
        this.currentChapterIndex = 0;
        this.currentSceneIndex = 0;
        console.log('Chapter index:', this.currentChapterIndex, 'Scene index:', this.currentSceneIndex);
        console.log('Chapter order:', this.chapterOrder);
        console.log('First chapter:', this.chapterOrder[0]);
        const firstChapter = this.storyData.chapters[this.chapterOrder[0]];
        console.log('First chapter scenes:', firstChapter);
        this.showScene(0, 0);
    }
    
    nextScene() {
        const chapter = this.getCurrentChapter();
        if (!chapter) {
            console.log("No more chapters");
            return false;
        }
        
        // Check if blocked by game overlay
        const currentScene = this.getCurrentScene();
        if (currentScene?.game && this.activeGameOverlay && currentScene.game.blockSceneAdvance) {
            console.log("Scene advance blocked by active game");
            return false;
        }
        
        // Move to next scene in current chapter
        this.currentSceneIndex++;
        
        // If we've finished this chapter, move to next chapter
        if (this.currentSceneIndex >= chapter.length) {
            this.currentChapterIndex++;
            this.currentSceneIndex = 0;
            
            // Check if we've finished all chapters – show ending screen
            if (this.currentChapterIndex >= this.chapterOrder.length) {
                console.log("Story complete!");
                window.dispatchEvent(new CustomEvent('storyComplete'));
                return false;
            }
        }
        
        this.showScene(this.currentChapterIndex, this.currentSceneIndex);
        return true;
    }
    
    prevScene() {
        // Move to previous scene
        this.currentSceneIndex--;
        
        // If we've gone before the start of current chapter, go to previous chapter
        if (this.currentSceneIndex < 0) {
            this.currentChapterIndex--;
            if (this.currentChapterIndex < 0) {
                this.currentChapterIndex = 0;
                this.currentSceneIndex = 0;
                return false;
            }
            const prevChapter = this.storyData.chapters[this.chapterOrder[this.currentChapterIndex]];
            this.currentSceneIndex = prevChapter ? prevChapter.length - 1 : 0;
        }
        
        this.showScene(this.currentChapterIndex, this.currentSceneIndex);
        return true;
    }
    
    jumpTo(chapterId, sceneIndex = 0) {
        const chapterIdx = this.chapterOrder.indexOf(chapterId);
        if (chapterIdx === -1) {
            console.error(`Chapter not found: ${chapterId}`);
            return false;
        }
        
        const chapter = this.storyData.chapters[chapterId];
        if (!chapter || sceneIndex >= chapter.length) {
            console.error(`Scene index out of bounds: ${sceneIndex}`);
            return false;
        }
        
        this.currentChapterIndex = chapterIdx;
        this.currentSceneIndex = sceneIndex;
        this.showScene(this.currentChapterIndex, this.currentSceneIndex);
        return true;
    }
    
    showScene(chapterIndex, sceneIndex) {
        if (!this.chapterOrder || !this.storyData || !this.storyData.chapters) {
            console.error('Story data not initialized');
            return;
        }
        
        const chapterId = this.chapterOrder[chapterIndex];
        const chapter = this.storyData.chapters[chapterId];
        
        if (!chapter || sceneIndex >= chapter.length) {
            console.error(`Scene not found: chapter ${chapterId}, scene ${sceneIndex}`);
            return;
        }
        
        const scene = chapter[sceneIndex];
        if (!scene) {
            console.error(`Scene is null or undefined: chapter ${chapterId}, scene ${sceneIndex}`);
            return;
        }
        
        console.log(`Showing scene: ${scene.id} (${chapterId})`);
        console.log('Scene data:', scene);
        
        // Get DOM elements
        const backgroundImg = document.getElementById('scene-background');
        const speechBubble = document.getElementById('speech-bubble');
        const narrationBox = document.getElementById('narration-box');
        const notificationWindow = document.getElementById('notification-window');
        const tapIndicator = document.getElementById('tap-indicator');
        
        console.log('DOM elements:', {
            backgroundImg: !!backgroundImg,
            speechBubble: !!speechBubble,
            narrationBox: !!narrationBox,
            notificationWindow: !!notificationWindow,
            tapIndicator: !!tapIndicator
        });
        
        if (!backgroundImg || !speechBubble || !narrationBox) {
            console.error('Scene elements not found!', {
                backgroundImg: !!backgroundImg,
                speechBubble: !!speechBubble,
                narrationBox: !!narrationBox
            });
            return;
        }
        
        // Reset typewriter state so the next scene's text animates correctly (e.g. after closing fullscreen overlay)
        if (this.typewriterTimeoutId) {
            clearTimeout(this.typewriterTimeoutId);
            this.typewriterTimeoutId = null;
        }
        this.isTyping = false;
        
        // Set background: solid color, split (gradient + right image), or single image
        const sceneContainer = document.querySelector('.scene-container');
        const existingSplit = sceneContainer ? sceneContainer.querySelector('.scene-bg-split') : null;
        if (existingSplit) existingSplit.remove();
        if (sceneContainer) sceneContainer.style.backgroundColor = '';
        if (scene.backgroundColor) {
            if (sceneContainer) sceneContainer.style.backgroundColor = scene.backgroundColor;
            backgroundImg.style.display = 'none';
            backgroundImg.src = '';
        } else if (scene.backgroundGradient && scene.backgroundRightImage) {
            backgroundImg.style.display = 'none';
            backgroundImg.src = '';
            const split = document.createElement('div');
            split.className = 'scene-bg-split';
            split.dataset.sceneId = scene.id || '';
            split.style.cssText = 'position:absolute;inset:0;z-index:0;display:flex;flex-direction:row;';
            const left = document.createElement('div');
            left.style.cssText = 'flex:1;background:' + scene.backgroundGradient + ';';
            const right = document.createElement('div');
            right.style.cssText = 'flex:0 0 auto;height:100%;display:flex;align-items:stretch;';
            const rightImg = document.createElement('img');
            rightImg.src = this.assetUrl(scene.backgroundRightImage);
            rightImg.alt = '';
            rightImg.style.cssText = 'height:100%;width:auto;object-fit:contain;object-position:right center;display:block;';
            const engine = this;
            rightImg.onload = function () {
                if (engine.getCurrentScene()?.id === split.dataset.sceneId) {
                    engine.centerNotificationInGradient();
                    engine.centerChapterTitleInGradient();
                }
            };
            right.appendChild(rightImg);
            split.appendChild(left);
            split.appendChild(right);
            sceneContainer.insertBefore(split, sceneContainer.firstChild);
        } else {
            backgroundImg.style.display = '';
            console.log('Setting background image:', scene.background);
            backgroundImg.src = this.assetUrl(scene.background || '');
            backgroundImg.style.imageRendering = 'pixelated';
            backgroundImg.style.imageRendering = 'crisp-edges';
            backgroundImg.onload = () => console.log('Background image loaded:', scene.background);
            backgroundImg.onerror = () => console.error('Background image failed to load:', scene.background);
        }
        
        // Hide all overlays first
        speechBubble.classList.add('hidden');
        narrationBox.classList.add('hidden');
        if (notificationWindow) {
            notificationWindow.classList.add('hidden');
            // When transitioning to a non-quiz scene, rebuild notification now so quiz buttons never show
            if (!scene.choices || scene.choices.length === 0) {
                notificationWindow.innerHTML = '<div class="notification-content"><div class="notification-text" id="notification-text"></div></div>';
            }
        }
        tapIndicator.classList.add('hidden');
        
        // Hide chapter title, characters, interactive items, fullscreen overlay
        const chapterTitle = document.getElementById('chapter-title');
        const charactersLayer = document.getElementById('characters-layer');
        const interactiveItemsLayer = document.getElementById('interactive-items-layer');
        const sceneTextBoxesLayer = document.getElementById('scene-text-boxes-layer');
        const fullscreenOverlay = document.getElementById('fullscreen-overlay');
        const sceneStartButton = document.getElementById('scene-start-button');
        
        if (chapterTitle) chapterTitle.classList.add('hidden');
        if (charactersLayer) charactersLayer.innerHTML = '';
        if (interactiveItemsLayer) interactiveItemsLayer.innerHTML = '';
        if (sceneTextBoxesLayer) {
            sceneTextBoxesLayer.innerHTML = '';
            sceneTextBoxesLayer.classList.add('hidden');
        }
        if (fullscreenOverlay) fullscreenOverlay.classList.add('hidden');
        if (sceneStartButton) sceneStartButton.classList.add('hidden');
        const itemTooltip = interactiveItemsLayer?.parentElement?.querySelector('.item-tooltip');
        if (itemTooltip) itemTooltip.style.display = 'none';
        
        // Hide game overlay if present
        this.hideGameOverlay();
        
        // Handle chapter title screen
        if (scene.isChapterTitle && scene.chapterTitle) {
            this.showChapterTitle(scene.chapterTitle, scene.id);
            if (scene.backgroundGradient && scene.backgroundRightImage) {
                const engine = this;
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () { engine.centerChapterTitleInGradient(); });
                });
            }
            if (scene.characters && scene.characters.length > 0) {
                this.renderCharacters(scene.characters);
            }
            if (scene.interactiveItems && scene.interactiveItems.length > 0) {
                this.renderInteractiveItems(scene.interactiveItems, scene);
            }
            tapIndicator.classList.remove('hidden');
            if (this.debugMode) this.updateDebugInfo();
            return;
        }
        
        // Render character sprites
        if (scene.characters && scene.characters.length > 0) {
            this.renderCharacters(scene.characters);
            if (charactersLayer) {
                charactersLayer.style.display = '';
                charactersLayer.style.visibility = '';
                charactersLayer.classList.remove('hidden');
                // Put characters in a high z-index wrapper so they paint on top of the notification (quiz → 14)
                const sceneContainer = document.querySelector('.scene-container');
                if (sceneContainer) {
                    const layer = document.getElementById('characters-layer');
                    if (layer) {
                        const existingWrapper = layer.parentElement?.classList?.contains('characters-layer-wrapper')
                            ? layer.parentElement : null;
                        if (existingWrapper) existingWrapper.remove();
                        const wrapper = document.createElement('div');
                        wrapper.className = 'characters-layer-wrapper';
                        wrapper.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;z-index:100;pointer-events:none';
                        wrapper.appendChild(layer);
                        sceneContainer.appendChild(wrapper);
                    }
                }
            }
        } else if (charactersLayer) {
            const wrapper = charactersLayer.parentElement;
            if (wrapper?.classList?.contains('characters-layer-wrapper')) {
                const sceneContainer = document.querySelector('.scene-container');
                if (sceneContainer) {
                    wrapper.remove();
                    sceneContainer.appendChild(charactersLayer);
                }
            }
        }
        
        // Render interactive items
        if (scene.interactiveItems && scene.interactiveItems.length > 0) {
            this.renderInteractiveItems(scene.interactiveItems, scene);
        }
        
        // Handle full-screen overlay
        if (scene.fullScreenOverlay) {
            this.showFullScreenOverlay(scene.fullScreenOverlay, scene);
        }
        
        // Show scene start button if needed (e.g. "START" or "Go")
        if (scene.hasStartButton) {
            if (sceneStartButton) {
                sceneStartButton.textContent = scene.startButtonLabel || 'START';
                sceneStartButton.classList.remove('hidden');
                const engine = this;
                sceneStartButton.onclick = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    sceneStartButton.classList.add('hidden');
                    sceneStartButton.onclick = null;
                    // Use nextScene() so Close/Go still advances when scene has blockAdvance
                    engine.nextScene();
                };
            }
        }
        
        // Multiple positioned text boxes – with or without typewriter
        if (scene.textBoxes && scene.textBoxes.length > 0) {
            const emptyForTypewriter = !!scene.typewriterTextBoxes;
            this.renderSceneTextBoxes(scene, emptyForTypewriter);
            if (sceneTextBoxesLayer) {
                sceneTextBoxesLayer.classList.remove('hidden');
                sceneTextBoxesLayer.style.display = 'block';
            }
            if (scene.typewriterTextBoxes && scene.textBoxes.length > 0) {
                const boxDivs = sceneTextBoxesLayer.querySelectorAll('.scene-text-box');
                const boxes = scene.textBoxes;
                const engine = this;
                let boxIndex = 0;
                const runNext = () => {
                    if (boxIndex >= boxDivs.length) {
                        if (!scene.blockAdvance) tapIndicator.classList.remove('hidden');
                        return;
                    }
                    const div = boxDivs[boxIndex];
                    const text = boxes[boxIndex]?.text || '';
                    boxIndex++;
                    const onDone = () => {
                        requestAnimationFrame(() => runNext());
                    };
                    if (!text || !text.trim()) {
                        onDone();
                    } else {
                        requestAnimationFrame(() => {
                            engine.typewriter(div, text, onDone);
                        });
                    }
                };
                requestAnimationFrame(() => requestAnimationFrame(runNext));
            } else {
                if (!scene.blockAdvance) tapIndicator.classList.remove('hidden');
            }
        } else if (scene.text && scene.text.trim() !== '') {
            const nw = document.getElementById('notification-window');
            const isQuiz = scene.choices && scene.choices.length > 0;
            // Rebuild notification so we never show stale text/buttons from another scene
            if (nw) {
                nw.innerHTML = '<div class="notification-content"><div class="notification-text" id="notification-text"></div></div>';
                if (isQuiz) {
                    const textEl = nw.querySelector('.notification-text');
                    if (textEl) textEl.textContent = scene.text;
                }
            }
            console.log('Rendering text box, type:', scene.textBoxType);
            const textBox = this.renderTextBox(scene, speechBubble, narrationBox, notificationWindow);
            console.log('Text box element:', textBox);
            
            if (textBox) {
                const textElement = textBox.querySelector('.speech-text, .narration-text, .notification-text');
                console.log('Text element found:', textElement);
                if (textElement) {
                    if (isQuiz) {
                        // Quiz: question already set above; just add choice buttons (no typewriter)
                        textElement.textContent = scene.text;
                        this.renderChoiceButtons(scene, textBox);
                    } else {
                        // Start typewriter animation (defer by one frame so scene is painted first)
                        const sceneForCallback = scene;
                        const startTypewriter = () => {
                            console.log('Starting typewriter with text:', sceneForCallback.text);
                            this.typewriter(textElement, sceneForCallback.text, () => {
                                console.log('Typewriter complete, showing tap indicator');
                                if (!sceneForCallback.blockAdvance) {
                                    tapIndicator.classList.remove('hidden');
                                }
                            });
                        };
                        requestAnimationFrame(() => requestAnimationFrame(startTypewriter));
                    }
                } else {
                    console.error('Text element not found in text box!');
                }
            } else {
                console.error('Text box not rendered!');
            }
        } else {
            // Empty scene - show tap indicator immediately (unless blocked)
            console.log('Empty scene');
            if (!scene.blockAdvance) {
                tapIndicator.classList.remove('hidden');
            }
        }
        
        // Handle game overlay if present
        if (scene.game) {
            if (scene.game.startOnSceneEnter) {
                this.showGameOverlay(scene);
            }
        }
        
        // Update debug info if debug mode is on
        if (this.debugMode) {
            this.updateDebugInfo();
        }
    }
    
    // Helper function for consistent positioning (reusable across text box types)
    positionElement(element, position, ratio) {
        if (!element || !position) {
            console.error('positionElement: missing element or position', { element, position });
            return;
        }
        
        if (ratio) {
            element.style.setProperty('width', `${ratio * 100}%`, 'important');
        }
        element.style.setProperty('left', `${position.x * 100}%`, 'important');
        element.style.setProperty('top', `${position.y * 100}%`, 'important');
        element.style.setProperty('transform', 'translate(-50%, -50%)', 'important');
        
        console.log('positionElement applied:', {
            left: `${position.x * 100}%`,
            top: `${position.y * 100}%`,
            width: ratio ? `${ratio * 100}%` : 'not set'
        });
    }
    
    renderTextBox(scene, speechBubble, narrationBox, notificationWindow) {
        const { textBoxType, textBoxPosition, widthRatio = 0.6, side } = scene;
        
        // For speech bubbles, always position at top center (don't cover characters)
        if (textBoxType === 'speech' || textBoxType === 'thought') {
            speechBubble.classList.remove('hidden');
            // Fixed position at top center
            speechBubble.style.left = '50%';
            speechBubble.style.top = '10%';
            speechBubble.style.transform = 'translate(-50%, 0)';
            speechBubble.style.width = `${widthRatio * 100}%`;
            speechBubble.style.maxWidth = '80%';
            
            // Hide the tail since it's at the top
            speechBubble.querySelector('.speech-tail')?.style.setProperty('display', 'none');
            
            if (textBoxType === 'speech') {
                speechBubble.setAttribute('data-side', side || 'left');
                speechBubble.setAttribute('data-style', 'speech');
            } else {
                speechBubble.setAttribute('data-style', 'thought');
            }
            
            return speechBubble;
        } else if (textBoxType === 'notification') {
            // Fully data-driven positioning using textBoxPosition
            // Use notification window if it exists, otherwise fall back to narration box
            if (notificationWindow) {
                console.log('Using notification window');
                const pos = textBoxPosition || { x: 0.5, y: 0.15 };
                const ratio = widthRatio ?? 0.6;
                const leftPercent = pos.x * 100;
                const topPercent = pos.y * 100;
                const widthPercent = ratio * 100;
                // When textBoxAnchor === 'top', position is top-center of box so it grows downward and stays on screen
                const anchorTop = scene.textBoxAnchor === 'top';
                const transform = anchorTop ? 'translate(-50%, 0)' : 'translate(-50%, -50%)';

                notificationWindow.classList.remove('hidden');
                notificationWindow.removeAttribute('data-position'); // avoid CSS position overrides
                notificationWindow.dataset.sceneId = scene.id || '';  // for scene-specific styling (e.g. quiz 3_13)
                notificationWindow.dataset.theme = scene.notificationTheme || '';

                // Use setProperty with 'important' so nothing can override (e.g. other scripts or cached styles)
                notificationWindow.style.setProperty('left', `${leftPercent}%`, 'important');
                notificationWindow.style.setProperty('top', `${topPercent}%`, 'important');
                notificationWindow.style.setProperty('width', `${widthPercent}%`, 'important');
                notificationWindow.style.setProperty('max-width', 'none', 'important');
                notificationWindow.style.setProperty('transform', transform, 'important');
                // When scene has characters, put notification below characters layer (z 15) so they stay visible
                const notifZ = scene.textBoxOnTop ? '110' : (scene.characters?.length ? '12' : '20');
                notificationWindow.style.setProperty('z-index', notifZ, 'important');
                // When scene has split background (e.g. ending), center the text box in the gradient area after layout
                if (scene.backgroundGradient && scene.backgroundRightImage) {
                    const engine = this;
                    requestAnimationFrame(function () { requestAnimationFrame(function () { engine.centerNotificationInGradient(); }); });
                }

                return notificationWindow;
            } else {
                console.log('Notification window not found, using narration box');
                const pos = textBoxPosition || { x: 0.5, y: 0.15 };
                const ratio = widthRatio ?? 0.6;
                const anchorTop = scene.textBoxAnchor === 'top';
                const transform = anchorTop ? 'translate(-50%, 0)' : 'translate(-50%, -50%)';
                narrationBox.classList.remove('hidden');
                narrationBox.removeAttribute('data-position');
                narrationBox.style.setProperty('left', `${pos.x * 100}%`, 'important');
                narrationBox.style.setProperty('top', `${pos.y * 100}%`, 'important');
                narrationBox.style.setProperty('width', `${ratio * 100}%`, 'important');
                narrationBox.style.setProperty('max-width', 'none', 'important');
                narrationBox.style.setProperty('transform', transform, 'important');
                return narrationBox;
            }
        }
        
        return null;
    }

    /** Center the notification box in the green gradient area (left side of split background). */
    centerNotificationInGradient() {
        const sceneContainer = document.querySelector('.scene-container');
        const split = sceneContainer?.querySelector('.scene-bg-split');
        const notif = document.getElementById('notification-window');
        if (!split || !notif || notif.classList.contains('hidden')) return;
        const current = this.getCurrentScene();
        if (!current || current.id !== split.dataset.sceneId) return;
        const leftDiv = split.firstElementChild;
        if (!leftDiv) return;
        const leftWidth = leftDiv.offsetWidth;
        const totalWidth = sceneContainer.offsetWidth;
        if (totalWidth <= 0) return;
        const centerXPercent = (leftWidth / 2 / totalWidth) * 100;
        notif.style.setProperty('left', centerXPercent + '%', 'important');
    }

    /** Center the chapter title (e.g. THE END) in the gradient area when scene has split background. */
    centerChapterTitleInGradient() {
        const sceneContainer = document.querySelector('.scene-container');
        const split = sceneContainer?.querySelector('.scene-bg-split');
        const titleEl = document.getElementById('chapter-title');
        if (!split || !titleEl || titleEl.classList.contains('hidden')) return;
        const current = this.getCurrentScene();
        if (!current || !current.isChapterTitle || current.id !== split.dataset.sceneId) return;
        const leftDiv = split.firstElementChild;
        if (!leftDiv) return;
        const leftWidth = leftDiv.offsetWidth;
        const totalWidth = sceneContainer.offsetWidth;
        if (totalWidth <= 0) return;
        const centerXPercent = (leftWidth / 2 / totalWidth) * 100;
        titleEl.style.left = centerXPercent + '%';
    }
    
    showGameOverlay(scene) {
        if (!scene.game) return;
        
        const gameOverlay = document.getElementById('game-overlay-layer');
        const gameDim = document.getElementById('game-dim');
        
        if (!gameOverlay) {
            console.error('Game overlay layer not found!');
            return;
        }
        
        this.activeGameOverlay = scene.game;
        
        // Show dim if modal mode
        if (scene.game.overlayMode === 'modal' && gameDim) {
            gameDim.classList.remove('hidden');
        }
        
        // Position and size the overlay
        const { position, size } = scene.game;
        gameOverlay.style.left = `${position.x * 100}%`;
        gameOverlay.style.top = `${position.y * 100}%`;
        gameOverlay.style.transform = 'translate(-50%, -50%)';
        gameOverlay.style.width = `${size.w * 100}%`;
        gameOverlay.style.height = `${size.h * 100}%`;
        
        // Show content: embed puzzle (ch4), duck game (ch5), or placeholder
        gameOverlay.classList.remove('hidden');
        const embedUrl = scene.game.embedUrl || (scene.game.id === 'ch4_puzzle' ? 'puzzle_game/index.html' : null);
        if (scene.game.id === 'ch5_game' && typeof window.startDuckGame === 'function') {
            gameOverlay.innerHTML = '';
            const engine = this;
            window.startDuckGame(gameOverlay, { assetBase: 'duck_game/assets/' });
            const onComplete = (e) => {
                if (e.detail && e.detail.gameId === 'duck_game') {
                    window.removeEventListener('gameComplete', onComplete);
                    window.dispatchEvent(new CustomEvent(scene.game.completeEventName, { detail: { gameId: scene.game.id } }));
                }
            };
            window.addEventListener('gameComplete', onComplete);
        } else if (embedUrl) {
            gameOverlay.innerHTML = `
                <iframe src="${embedUrl}" class="game-overlay-iframe" title="Puzzle"></iframe>
            `;
            // Listen for completion from iframe (postMessage) – show "You did it!" popup, advance on Close
            const engine = this;
            const messageHandler = (e) => {
                if (e.data?.type === 'ch4_puzzle_complete' || (e.data?.gameId === scene.game.id && e.data?.complete)) {
                    window.removeEventListener('message', messageHandler);
                    const popup = document.createElement('div');
                    popup.className = 'puzzle-complete-popup';
                    popup.innerHTML = `
                        <div class="puzzle-complete-popup-box">
                            <p class="puzzle-complete-message">You did it!</p>
                            <button type="button" class="puzzle-complete-close-btn">Close</button>
                        </div>
                    `;
                    gameOverlay.appendChild(popup);
                    const closeBtn = popup.querySelector('.puzzle-complete-close-btn');
                    closeBtn.addEventListener('click', (ev) => {
                        ev.preventDefault();
                        ev.stopPropagation();
                        popup.remove();
                        window.dispatchEvent(new CustomEvent(scene.game.completeEventName, {
                            detail: { gameId: scene.game.id }
                        }));
                    });
                }
            };
            window.addEventListener('message', messageHandler);
        } else {
            gameOverlay.innerHTML = `
                <div class="game-overlay-content">
                    <div class="game-overlay-title">Mini-game: ${scene.game.type}</div>
                    <div class="game-overlay-placeholder">
                        <p>Game ID: ${scene.game.id}</p>
                        <p>This is a placeholder for the ${scene.game.type} game.</p>
                        <button class="game-complete-btn">Complete Game (Debug)</button>
                    </div>
                </div>
            `;
            const completeBtn = gameOverlay.querySelector('.game-complete-btn');
            if (completeBtn) {
                completeBtn.addEventListener('click', (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    window.dispatchEvent(new CustomEvent(scene.game.completeEventName, {
                        detail: { gameId: scene.game.id }
                    }));
                });
            }
        }
        
        // When game completes (e.g. puzzle), hide overlay and advance scene
        const eventName = scene.game.completeEventName;
        if (eventName) {
            const handler = () => {
                window.removeEventListener(eventName, handler);
                this.hideGameOverlay();
                this.nextScene();
            };
            window.addEventListener(eventName, handler);
        }
    }
    
    hideGameOverlay() {
        const gameOverlay = document.getElementById('game-overlay-layer');
        const gameDim = document.getElementById('game-dim');
        
        if (typeof window.stopDuckGame === 'function') {
            window.stopDuckGame();
        }
        if (gameOverlay) {
            gameOverlay.classList.add('hidden');
        }
        if (gameDim) {
            gameDim.classList.add('hidden');
        }
        
        this.activeGameOverlay = null;
    }
    
    updateGameOverlay() {
        const scene = this.getCurrentScene();
        if (scene?.game && this.activeGameOverlay) {
            this.showGameOverlay(scene);
        }
    }
    
    typewriter(element, text, onComplete) {
        // Cancel any existing typewriter animation
        if (this.typewriterTimeoutId) {
            clearTimeout(this.typewriterTimeoutId);
            this.typewriterTimeoutId = null;
        }
        
        // If text is empty, skip typewriter
        if (!text || text.trim() === '') {
            if (onComplete) onComplete();
            return;
        }
        
        this.isTyping = true;
        element.innerHTML = '';
        let index = 0;
        let insideTag = false;
        let currentTag = '';
        
        const type = () => {
            if (index < text.length && this.isTyping) {
                const char = text[index];
                const nextChar = index + 1 < text.length ? text[index + 1] : '';
                
                // Only treat as HTML tag if < is followed by letter or / (avoid stray < in dialogue)
                if (char === '<' && /[a-zA-Z\/]/.test(nextChar)) {
                    insideTag = true;
                    currentTag = '';
                } else if (char === '>') {
                    insideTag = false;
                    element.innerHTML += '<' + currentTag + '>';
                    currentTag = '';
                } else if (insideTag) {
                    currentTag += char;
                } else {
                    if (char === '\n') {
                        element.innerHTML += '<br>';
                    } else {
                        // Escape HTML so dialogue with < or & doesn't break (e.g. scene 15)
                        const safe = char === '<' ? '&lt;' : char === '>' ? '&gt;' : char === '&' ? '&amp;' : char;
                        element.innerHTML += safe;
                    }
                }
                
                index++;
                this.typewriterTimeoutId = setTimeout(type, this.typewriterSpeed);
            } else {
                this.isTyping = false;
                this.typewriterTimeoutId = null;
                if (onComplete) onComplete();
            }
        };
        
        type();
    }
    
    completeTypewriter() {
        // Cancel the typewriter animation and show full text
        if (this.typewriterTimeoutId) {
            clearTimeout(this.typewriterTimeoutId);
            this.typewriterTimeoutId = null;
        }
        
        if (this.isTyping) {
            const scene = this.getCurrentScene();
            if (!scene) return;
            
            const tapIndicator = document.getElementById('tap-indicator');
            if (scene.typewriterTextBoxes && scene.textBoxes?.length) {
                const layer = document.getElementById('scene-text-boxes-layer');
                if (layer) {
                    const boxDivs = layer.querySelectorAll('.scene-text-box');
                    scene.textBoxes.forEach((box, i) => {
                        if (boxDivs[i]) boxDivs[i].textContent = box.text;
                    });
                }
            } else {
                const speechBubble = document.getElementById('speech-bubble');
                const narrationBox = document.getElementById('narration-box');
                const notificationWindow = document.getElementById('notification-window');
                let textElement = null;
                if (scene.textBoxType === 'speech' || scene.textBoxType === 'thought') {
                    textElement = speechBubble?.querySelector('.speech-text');
                } else if (scene.textBoxType === 'notification') {
                    textElement = notificationWindow?.querySelector('.notification-text') ||
                                 narrationBox?.querySelector('.narration-text');
                }
                if (textElement) {
                    textElement.innerHTML = scene.text;
                }
            }
            this.isTyping = false;
            if (tapIndicator) tapIndicator.classList.remove('hidden');
        }
    }
    
    showChapterTitle(chapterTitle, sceneId) {
        const titleEl = document.getElementById('chapter-title');
        if (!titleEl) return;
        
        const line1 = titleEl.querySelector('.chapter-title-line1');
        const line2 = titleEl.querySelector('.chapter-title-line2');
        
        if (line1 && line2) {
            line1.textContent = chapterTitle.line1 || '';
            line2.textContent = chapterTitle.line2 || '';
            titleEl.style.removeProperty('left');
            titleEl.dataset.titleVariant = sceneId === 'end_02' ? 'ending' : '';
            titleEl.classList.remove('hidden');
        }
    }
    
    renderCharacters(characters) {
        const layer = document.getElementById('characters-layer');
        if (!layer) return;
        
        layer.innerHTML = '';
        
        characters.forEach((char, index) => {
            const charDiv = document.createElement('div');
            charDiv.className = 'character-sprite';
            charDiv.style.position = 'absolute';
            charDiv.style.left = `${char.position.x * 100}%`;
            charDiv.style.top = `${char.position.y * 100}%`;
            charDiv.style.transform = char.flipX ? 'translate(-50%, -50%) scaleX(-1)' : 'translate(-50%, -50%)';
            charDiv.style.zIndex = char.zIndex != null ? String(char.zIndex) : String(15 + index);
            charDiv.style.imageRendering = 'pixelated';
            charDiv.style.imageRendering = 'crisp-edges';
            
            const img = document.createElement('img');
            img.src = this.assetUrl(char.image);
            img.alt = `Character ${index + 1}`;
            img.style.width = `${(char.scale || 1.0) * 100}%`;
            img.style.height = 'auto';
            img.style.imageRendering = 'pixelated';
            img.style.imageRendering = 'crisp-edges';
            
            charDiv.appendChild(img);
            layer.appendChild(charDiv);
        });
    }
    
    renderSceneTextBoxes(scene, emptyForTypewriter) {
        const layer = document.getElementById('scene-text-boxes-layer');
        if (!layer || !scene.textBoxes || scene.textBoxes.length === 0) return;
        
        layer.innerHTML = '';
        scene.textBoxes.forEach((box) => {
            const div = document.createElement('div');
            div.className = 'scene-text-box';
            div.style.left = `${(box.position.x * 100)}%`;
            div.style.top = `${(box.position.y * 100)}%`;
            const widthPercent = (box.widthRatio != null ? box.widthRatio : 0.22) * 100;
            div.style.width = `${widthPercent}%`;
            div.style.minWidth = '80px';
            div.style.maxWidth = '28%';
            div.textContent = emptyForTypewriter ? '' : box.text;
            layer.appendChild(div);
        });
    }
    
    renderInteractiveItems(items, scene) {
        const layer = document.getElementById('interactive-items-layer');
        if (!layer) return;
        
        const sceneContainer = layer.parentElement;
        if (!sceneContainer) return;
        
        // Remove previous delegated tooltip listeners so we don't accumulate (e.g. on scene change)
        if (layer._tooltipMoveHandler) {
            sceneContainer.removeEventListener('mousemove', layer._tooltipMoveHandler, true);
            layer._tooltipMoveHandler = null;
        }
        if (layer._tooltipLeaveHandler) {
            sceneContainer.removeEventListener('mouseleave', layer._tooltipLeaveHandler, true);
            layer._tooltipLeaveHandler = null;
        }
        
        layer.innerHTML = '';
        
        // Single shared tooltip: must have pointer-events: none so it never blocks elementsFromPoint
        let tooltipEl = sceneContainer.querySelector('.item-tooltip');
        if (!tooltipEl) {
            tooltipEl = document.createElement('div');
            tooltipEl.className = 'item-tooltip';
            tooltipEl.setAttribute('aria-hidden', 'true');
            sceneContainer.appendChild(tooltipEl);
        }
        tooltipEl.style.display = 'none';
        tooltipEl.textContent = '';
        
        // Map itemId -> item for tooltip lookup (no per-item listeners)
        const itemById = new Map(items.map((i) => [i.id, i]));
        
        items.forEach((item) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'interactive-item';
            itemDiv.dataset.itemId = item.id;
            itemDiv.style.position = 'absolute';
            itemDiv.style.left = `${item.position.x * 100}%`;
            itemDiv.style.top = `${item.position.y * 100}%`;
            itemDiv.style.transform = 'translate(-50%, -50%)';
            itemDiv.style.zIndex = item.zIndex != null ? String(item.zIndex) : '25';
            itemDiv.style.cursor = item.clickable ? 'pointer' : 'default';
            
            if (item.glow) {
                itemDiv.style.filter = 'drop-shadow(0 0 10px rgba(255, 140, 0, 0.8))';
            }
            
            const img = document.createElement('img');
            img.src = this.assetUrl(item.image);
            img.alt = item.id;
            img.style.width = `${(item.scale || 1.0) * 100}%`;
            img.style.height = 'auto';
            img.style.imageRendering = 'pixelated';
            img.style.imageRendering = 'crisp-edges';
            
            if (item.clickable) {
                itemDiv.addEventListener('click', () => {
                    this.handleItemClick(item, scene);
                });
            }
            
            itemDiv.appendChild(img);
            layer.appendChild(itemDiv);
        });
        
        // Event delegation: one mousemove on container; elementsFromPoint returns top-to-bottom, so first match is topmost.
        // TODO: Optional transparent-pixel hit test: if cursor is over transparent pixels of the topmost image, skip tooltip
        // (e.g. use canvas getImageData at (e.offsetX, e.offsetY) or manual alpha check; can be heavy).
        let hoveredItemId = null;
        const onTooltipMove = (e) => {
            const elements = document.elementsFromPoint(e.clientX, e.clientY);
            let itemDiv = null;
            for (const el of elements) {
                const candidate = el.closest ? el.closest('.interactive-item') : null;
                if (candidate && layer.contains(candidate)) {
                    itemDiv = candidate;
                    break;
                }
            }
            const id = itemDiv ? itemDiv.dataset.itemId : null;
            const item = id ? itemById.get(id) : null;
            const tooltipText = item && item.tooltip ? item.tooltip : null;
            
            if (id === hoveredItemId && tooltipEl.style.display === 'block') {
                if (!tooltipText) {
                    tooltipEl.style.display = 'none';
                    hoveredItemId = null;
                }
                return;
            }
            hoveredItemId = id;
            
            if (!tooltipText || !itemDiv) {
                tooltipEl.style.display = 'none';
                return;
            }
            const rect = itemDiv.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const topY = rect.top;
            tooltipEl.textContent = tooltipText;
            tooltipEl.style.position = 'fixed';
            tooltipEl.style.left = `${centerX}px`;
            tooltipEl.style.top = `${topY}px`;
            tooltipEl.style.transform = 'translate(-50%, -100%)';
            tooltipEl.style.display = 'block';
        };
        
        sceneContainer.addEventListener('mousemove', onTooltipMove, true);
        layer._tooltipMoveHandler = onTooltipMove;
        
        // Hide tooltip when pointer leaves the layer area (no item under cursor)
        const onTooltipLeave = () => {
            tooltipEl.style.display = 'none';
            hoveredItemId = null;
        };
        sceneContainer.addEventListener('mouseleave', onTooltipLeave, true);
        layer._tooltipLeaveHandler = onTooltipLeave;
        
        // Keep tooltip on top in scene container
        if (tooltipEl.parentNode) {
            tooltipEl.parentNode.appendChild(tooltipEl);
        }
    }
    
    renderChoiceButtons(scene, textBox) {
        const content = textBox.querySelector('.notification-content') || textBox;
        let choicesEl = content.querySelector('.notification-choices');
        if (choicesEl) choicesEl.remove();
        choicesEl = document.createElement('div');
        choicesEl.className = 'notification-choices';
        const chapterId = this.chapterOrder[this.currentChapterIndex];
        const engine = this;
        scene.choices.forEach((choice) => {
            const btn = document.createElement('button');
            btn.className = 'choice-button pixel-button';
            btn.textContent = choice.label;
            btn.type = 'button';
            const goToIndex = choice.goToSceneIndex;
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                engine.jumpTo(chapterId, goToIndex);
            };
            choicesEl.appendChild(btn);
        });
        content.appendChild(choicesEl);
    }
    
    handleItemClick(item, scene) {
        console.log('Item clicked:', item.id);
        
        if (item.clickAction === 'showNote') {
            // Advance to next scene (which should show the opened note)
            const currentScene = this.getCurrentScene();
            if (currentScene && currentScene.blockAdvance) {
                // Unblock advance and move to next scene
                this.nextScene();
            }
        }
    }
    
    showFullScreenOverlay(overlay, scene) {
        const overlayEl = document.getElementById('fullscreen-overlay');
        const overlayImg = document.getElementById('fullscreen-overlay-image');
        const closeBtn = document.getElementById('fullscreen-close-btn');
        
        if (!overlayEl || !overlayImg) return;
        
        overlayImg.src = this.assetUrl(overlay.image);
        overlayEl.classList.remove('hidden');
        
        // Optional text blocks on top of the overlay image (e.g. iPhone calendar entries)
        let contentWrap = overlayEl.querySelector('.fullscreen-overlay-content');
        if (contentWrap) contentWrap.innerHTML = '';
        if (overlay.textBlocks && overlay.textBlocks.length > 0) {
            if (!contentWrap) {
                contentWrap = document.createElement('div');
                contentWrap.className = 'fullscreen-overlay-content';
                overlayEl.appendChild(contentWrap);
            }
            overlay.textBlocks.forEach((block) => {
                const div = document.createElement('div');
                div.className = 'fullscreen-overlay-textblock';
                div.textContent = block.text;
                div.style.left = `${(block.position.x || 0.5) * 100}%`;
                div.style.top = `${(block.position.y || 0.5) * 100}%`;
                div.style.transform = 'translate(-50%, -50%)';
                contentWrap.appendChild(div);
            });
        }
        
        if (overlay.hasCloseButton && closeBtn) {
            closeBtn.classList.remove('hidden');
            closeBtn.style.left = `${overlay.closeButtonPosition.x * 100}%`;
            closeBtn.style.top = `${overlay.closeButtonPosition.y * 100}%`;
            
            closeBtn.onclick = () => {
                overlayEl.classList.add('hidden');
                closeBtn.classList.add('hidden');
                if (contentWrap) contentWrap.innerHTML = '';
                // Advance to next scene after closing
                this.nextScene();
            };
        }
    }
    
    advanceScene() {
        // If typing, complete the typewriter animation first
        if (this.isTyping) {
            this.completeTypewriter();
            return;
        }
        
        // Check if blocked by game overlay
        const scene = this.getCurrentScene();
        if (scene?.game && this.activeGameOverlay && scene.game.blockSceneAdvance) {
            console.log("Cannot advance: game overlay is blocking");
            return;
        }
        
        // Check if scene blocks advance (e.g., waiting for item click or fullscreen close)
        if (scene?.blockAdvance) {
            // Check if fullscreen overlay is open - if so, don't block (close button handles it)
            const fullscreenOverlay = document.getElementById('fullscreen-overlay');
            if (fullscreenOverlay && !fullscreenOverlay.classList.contains('hidden')) {
                // Fullscreen is open, let close button handle advance
                return;
            }
            console.log("Cannot advance: scene blocks advance");
            return;
        }
        
        // If this scene advances to a specific scene (e.g. back to quiz after wrong answer)
        if (scene?.advanceGoToSceneIndex != null) {
            this.currentSceneIndex = scene.advanceGoToSceneIndex;
            this.showScene(this.currentChapterIndex, this.currentSceneIndex);
            return;
        }
        
        // Advance to next scene
        this.nextScene();
    }
}
