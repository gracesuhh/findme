/**
 * Duck Game - Retro 2D pixel mini-game
 * Daniel reaches Ceci while avoiding ducks and poop.
 * Mount into #game-overlay-layer. Exports: startDuckGame(containerEl), stopDuckGame()
 */
(function () {
    'use strict';

    // ─── Config (tweakable) ─────────────────────────────────────────────────
    var CONFIG = {
        duckMoveSpeed: 220,
        duckVerticalWander: 90,
        duckSpawnInterval: 1200,
        winCenterThreshold: 55,
        poopInterval: 5000,
        invincibilityDuration: 800,
        duckCount: 3,
        poopDuration: 10000,
        walkFps: 9,
        playerSpeed: 180,
        playerWidth: 252,
        playerHeight: 252,
        playerHitboxWidth: 100,
        playerMarginLeft: 12,
        playerMarginRight: 12,
        duckWidth: 120,
        duckHeight: 120,
        poopWidth: 72,
        poopHeight: 72,
        ceciWidth: 140,
        ceciHeight: 140,
        ceciTopOffset: 72,
        margin: 24,
        maxDucksInPlay: 5,
        debugHitboxes: false
    };

    // ─── State ─────────────────────────────────────────────────────────────
    var containerEl = null;
    var rootEl = null;
    var worldEl = null;
    var rafId = null;
    var keys = {};
    var assetBase = '';

    var state = {
        player: {
            x: 0, y: 0,
            vx: 0, vy: 0,
            flip: false,
            walkFrame: 0,
            lastWalkTime: 0,
            invincibleUntil: 0,
            blinkUntil: 0
        },
        ducks: [],
        poops: [],
        lives: 3,
        lastTime: 0,
        lastDuckSpawnTime: 0,
        nextDuckId: 0,
        gameOver: false,
        won: false,
        poopTimers: {}
    };

    // ─── Assets ─────────────────────────────────────────────────────────────
    function asset(path) {
        return (assetBase || '') + path;
    }

    // ─── AABB collision ────────────────────────────────────────────────────
    function aabb(x1, y1, w1, h1, x2, y2, w2, h2) {
        return x1 < x2 + w2 && x1 + w1 > x2 && y1 < y2 + h2 && y1 + h1 > y2;
    }

    // ─── Quack stub (no audio yet) ──────────────────────────────────────────
    function quack() {
        // Stub: could play audio or trigger visual later
    }

    // ─── Screen shake ───────────────────────────────────────────────────────
    function screenShake() {
        if (!rootEl) return;
        rootEl.classList.add('dg-shake');
        setTimeout(function () {
            if (rootEl) rootEl.classList.remove('dg-shake');
        }, 400);
    }

    // ─── Create DOM elements ─────────────────────────────────────────────────
    function createImg(src, alt) {
        var img = document.createElement('img');
        img.src = src;
        img.alt = alt || '';
        return img;
    }

    function renderLives() {
        var el = rootEl.querySelector('.dg-lives');
        if (!el) return;
        el.innerHTML = '';
        for (var i = 0; i < 3; i++) {
            var heart = document.createElement('img');
            heart.className = 'dg-heart';
            heart.src = asset(i < state.lives ? 'heart_full.png' : 'heart_empty.png');
            heart.alt = i < state.lives ? 'heart' : 'empty';
            el.appendChild(heart);
        }
    }

    function renderPlayer() {
        var daniel = rootEl.querySelector('.dg-daniel');
        if (!daniel) return;
        var p = state.player;
        daniel.style.left = p.x + 'px';
        daniel.style.top = p.y + 'px';
        daniel.style.transform = p.flip ? 'scaleX(-1)' : 'none';
        var ceciRect = getCeciRect();
        var onTopOfCeci = aabb(p.x, p.y, CONFIG.playerWidth, CONFIG.playerHeight, ceciRect.x, ceciRect.y, ceciRect.w, ceciRect.h);
        daniel.style.zIndex = onTopOfCeci ? '20' : '10';
        if (p.blinkUntil > 0) {
            daniel.classList.add('dg-blink');
        } else {
            daniel.classList.remove('dg-blink');
        }
        var frame = p.vx !== 0 || p.vy !== 0 ? (p.walkFrame ? 'daniel_walk2.png' : 'daniel_walk1.png') : 'daniel_walk1.png';
        var img = daniel.querySelector('img');
        if (img && img.dataset.frame !== frame) {
            img.dataset.frame = frame;
            img.src = asset(frame);
        }
        if (CONFIG.debugHitboxes) {
            var hurtbox = rootEl.querySelector('.dg-debug-hurtbox');
            if (hurtbox) {
                var hw = CONFIG.playerHitboxWidth;
                hurtbox.style.left = (p.x + (CONFIG.playerWidth - hw) / 2) + 'px';
                hurtbox.style.top = (p.y + CONFIG.playerHeight / 2) + 'px';
                hurtbox.style.width = hw + 'px';
                hurtbox.style.height = (CONFIG.playerHeight / 2) + 'px';
                hurtbox.style.display = 'block';
            }
        }
    }

    function renderDucks() {
        var list = rootEl.querySelector('.dg-ducks');
        if (!list) return;
        list.innerHTML = '';
        state.ducks.forEach(function (d) {
            var div = document.createElement('div');
            div.className = 'dg-duck' + (d.vx < 0 ? ' dg-duck-flip' : '');
            div.style.left = d.x + 'px';
            div.style.top = d.y + 'px';
            div.dataset.id = d.id;
            var img = createImg(asset('duck.png'), 'duck');
            div.appendChild(img);
            list.appendChild(div);
        });
    }

    function renderPoops() {
        var list = rootEl.querySelector('.dg-poops');
        if (!list) return;
        list.innerHTML = '';
        state.poops.forEach(function (poop) {
            var div = document.createElement('div');
            div.className = 'dg-poop';
            div.style.left = poop.x + 'px';
            div.style.top = poop.y + 'px';
            var img = createImg(asset('poop.png'), 'poop');
            div.appendChild(img);
            list.appendChild(div);
        });
    }

    function renderCeci() {
        var ceci = rootEl.querySelector('.dg-ceci');
        if (!ceci) return;
        var w = rootEl.offsetWidth;
        var h = rootEl.offsetHeight;
        var rightMargin = CONFIG.margin;
        var topMargin = CONFIG.margin + (CONFIG.ceciTopOffset || 0);
        ceci.style.left = Math.max(rightMargin, w - CONFIG.ceciWidth - rightMargin) + 'px';
        ceci.style.top = topMargin + 'px';
    }

    function getCeciRect() {
        if (!rootEl) return { x: 0, y: 0, w: CONFIG.ceciWidth, h: CONFIG.ceciHeight };
        var w = rootEl.offsetWidth;
        var h = rootEl.offsetHeight;
        var topMargin = CONFIG.margin + (CONFIG.ceciTopOffset || 0);
        return {
            x: w - CONFIG.ceciWidth - CONFIG.margin,
            y: topMargin,
            w: CONFIG.ceciWidth,
            h: CONFIG.ceciHeight
        };
    }

    // ─── Game logic ─────────────────────────────────────────────────────────
    function hurt() {
        if (state.player.invincibleUntil > 0) return;
        state.lives--;
        state.player.invincibleUntil = Date.now() + CONFIG.invincibilityDuration;
        state.player.blinkUntil = Date.now() + CONFIG.invincibilityDuration;
        screenShake();
        quack();
        renderLives();
        if (state.lives <= 0) {
            state.gameOver = true;
            showLoseModal();
        }
    }

    function showLoseModal() {
        var overlay = document.createElement('div');
        overlay.className = 'dg-modal-overlay';
        overlay.innerHTML = '<div class="dg-modal">' +
            '<p class="dg-modal-title">Uh oh, you lost Ceci!!</p>' +
            '<button type="button" class="dg-btn">Try again</button>' +
            '</div>';
        overlay.querySelector('.dg-btn').addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            overlay.remove();
            resetAndStart();
        });
        rootEl.appendChild(overlay);
    }

    function showWinModal() {
        var overlay = document.createElement('div');
        overlay.className = 'dg-modal-overlay';
        overlay.innerHTML = '<div class="dg-modal">' +
            '<p class="dg-modal-title">Great job, you found Ceci!</p>' +
            '<button type="button" class="dg-btn">Let\'s keep going</button>' +
            '</div>';
        overlay.querySelector('.dg-btn').addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            overlay.remove();
            window.dispatchEvent(new CustomEvent('gameComplete', { detail: { gameId: 'duck_game' } }));
            stopDuckGame();
        });
        rootEl.appendChild(overlay);
    }

    function resetAndStart() {
        state.gameOver = false;
        state.won = false;
        state.lives = 3;
        state.poops = [];
        state.poopTimers = {};
        var w = containerEl ? containerEl.offsetWidth : 400;
        var h = containerEl ? containerEl.offsetHeight : 300;
        state.player = {
            x: CONFIG.margin,
            y: h - CONFIG.playerHeight - CONFIG.margin,
            vx: 0, vy: 0,
            flip: false,
            walkFrame: 0,
            lastWalkTime: 0,
            invincibleUntil: 0,
            blinkUntil: 0
        };
        spawnDucks(w, h);
        renderLives();
        renderDucks();
        renderPoops();
        renderPlayer();
        renderCeci();
    }

    function showIntroOverlay(onPlay) {
        var overlay = document.createElement('div');
        overlay.className = 'dg-modal-overlay dg-intro-overlay';
        overlay.innerHTML = '<div class="dg-modal dg-intro-modal">' +
            '<p class="dg-modal-title dg-intro-text">Avoid the ducks (and their poop!) to reach Ceci!</p>' +
            '<button type="button" class="dg-btn dg-play-btn">Play</button>' +
            '</div>';
        overlay.querySelector('.dg-play-btn').addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            overlay.remove();
            if (typeof onPlay === 'function') onPlay();
        });
        rootEl.appendChild(overlay);
    }

    function spawnDucks(w, h) {
        state.ducks = [];
        state.nextDuckId = 0;
        state.lastDuckSpawnTime = Date.now();
        var initialCount = Math.min(2, CONFIG.maxDucksInPlay);
        for (var i = 0; i < initialCount; i++) {
            spawnOneDuck(w, h);
        }
    }

    function spawnOneDuck(w, h) {
        if (state.ducks.length >= CONFIG.maxDucksInPlay) return;
        var id = 'd' + (state.nextDuckId++);
        var spawnRange = h - CONFIG.duckHeight - 2 * CONFIG.margin;
        var duck = {
            id: id,
            x: w + CONFIG.duckWidth,
            y: CONFIG.margin + (spawnRange > 0 ? Math.random() * spawnRange : 0),
            vx: -CONFIG.duckMoveSpeed * (0.85 + Math.random() * 0.3),
            vy: (Math.random() - 0.5) * CONFIG.duckVerticalWander
        };
        duck.y = Math.max(CONFIG.margin, Math.min(duck.y, h - CONFIG.duckHeight - CONFIG.margin));
        state.ducks.push(duck);
        startPoopDropper(duck);
    }

    function startPoopDropper(duck) {
        if (state.poopTimers[duck.id]) return;
        function drop() {
            if (state.gameOver || state.won) return;
            var d = state.ducks.find(function (x) { return x.id === duck.id; });
            if (!d) return;
            state.poops.push({
                x: d.x + (CONFIG.duckWidth - CONFIG.poopWidth) / 2,
                y: d.y + CONFIG.duckHeight - 12,
                createdAt: Date.now()
            });
            quack();
        }
        drop();
        state.poopTimers[duck.id] = setInterval(drop, CONFIG.poopInterval);
    }

    function stopPoopDroppers() {
        Object.keys(state.poopTimers).forEach(function (id) {
            clearInterval(state.poopTimers[id]);
        });
        state.poopTimers = {};
    }

    function update(dt) {
        if (state.gameOver || state.won) return;
        var w = rootEl.offsetWidth;
        var h = rootEl.offsetHeight;
        var p = state.player;
        var now = Date.now();

        // Input
        p.vx = (keys['ArrowRight'] ? 1 : 0) - (keys['ArrowLeft'] ? 1 : 0);
        p.vy = (keys['ArrowDown'] ? 1 : 0) - (keys['ArrowUp'] ? 1 : 0);
        if (p.vx < 0) p.flip = true;
        if (p.vx > 0) p.flip = false;
        var len = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (len > 0) {
            p.vx = (p.vx / len) * CONFIG.playerSpeed;
            p.vy = (p.vy / len) * CONFIG.playerSpeed;
            if (now - p.lastWalkTime >= 1000 / CONFIG.walkFps) {
                p.walkFrame = 1 - p.walkFrame;
                p.lastWalkTime = now;
            }
        } else {
            p.walkFrame = 0;
        }

        p.x += p.vx * dt / 1000;
        p.y += p.vy * dt / 1000;
        p.x = Math.max(CONFIG.playerMarginLeft, Math.min(w - CONFIG.playerMarginRight - CONFIG.playerWidth, p.x));
        // Allow Daniel to go 10% off the top of the screen for more vertical movement
        var topBound = -0.1 * h;
        p.y = Math.max(topBound, Math.min(h - CONFIG.playerHeight - CONFIG.margin, p.y));

        if (now > p.invincibleUntil) p.invincibleUntil = 0;
        if (now > p.blinkUntil) p.blinkUntil = 0;

        // Ducks: enter from right, move left, exit left; vertical wander; spawn new every 2s
        state.ducks.forEach(function (d) {
            d.x += d.vx * dt / 1000;
            d.y += d.vy * dt / 1000;
            if (d.y <= CONFIG.margin || d.y >= h - CONFIG.duckHeight - CONFIG.margin) d.vy *= -1;
            d.y = Math.max(CONFIG.margin, Math.min(h - CONFIG.duckHeight - CONFIG.margin, d.y));
        });
        state.ducks = state.ducks.filter(function (d) {
            if (d.x + CONFIG.duckWidth < 0) {
                if (state.poopTimers[d.id]) {
                    clearInterval(state.poopTimers[d.id]);
                    delete state.poopTimers[d.id];
                }
                return false;
            }
            return true;
        });
        if (now - state.lastDuckSpawnTime >= CONFIG.duckSpawnInterval && state.ducks.length < CONFIG.maxDucksInPlay) {
            state.lastDuckSpawnTime = now;
            spawnOneDuck(w, h);
        }

        // Poop expiry
        state.poops = state.poops.filter(function (poop) {
            return now - poop.createdAt < CONFIG.poopDuration;
        });

        // Win: Daniel's center must reach Ceci's center (within threshold)
        var ceci = getCeciRect();
        var danielCx = p.x + CONFIG.playerWidth / 2;
        var danielCy = p.y + CONFIG.playerHeight / 2;
        var ceciCx = ceci.x + ceci.w / 2;
        var ceciCy = ceci.y + ceci.h / 2;
        var dist = Math.sqrt((danielCx - ceciCx) * (danielCx - ceciCx) + (danielCy - ceciCy) * (danielCy - ceciCy));
        if (dist < CONFIG.winCenterThreshold) {
            state.won = true;
            stopPoopDroppers();
            showWinModal();
            return;
        }

        // Collisions: ducks and poop (hurt) – only Daniel's bottom half, narrow hitbox width
        if (p.invincibleUntil === 0) {
            var hw = CONFIG.playerHitboxWidth;
            var danielHurtX = p.x + (CONFIG.playerWidth - hw) / 2;
            var danielBottomY = p.y + CONFIG.playerHeight / 2;
            var danielBottomH = CONFIG.playerHeight / 2;
            state.ducks.forEach(function (d) {
                if (aabb(danielHurtX, danielBottomY, hw, danielBottomH, d.x, d.y, CONFIG.duckWidth, CONFIG.duckHeight)) {
                    hurt();
                }
            });
            state.poops.forEach(function (poop) {
                if (aabb(danielHurtX, danielBottomY, hw, danielBottomH, poop.x, poop.y, CONFIG.poopWidth, CONFIG.poopHeight)) {
                    hurt();
                }
            });
        }
    }

    function gameLoop(timestamp) {
        rafId = requestAnimationFrame(gameLoop);
        if (!state.lastTime) state.lastTime = timestamp;
        var dt = Math.min(timestamp - state.lastTime, 100);
        state.lastTime = timestamp;
        update(dt);
        renderPlayer();
        renderDucks();
        renderPoops();
        renderCeci();
    }

    // ─── Build DOM ─────────────────────────────────────────────────────────
    function buildDOM() {
        rootEl = document.createElement('div');
        rootEl.className = 'dg-root' + (CONFIG.debugHitboxes ? ' dg-debug' : '');
        rootEl.innerHTML =
            '<div class="dg-lives"></div>' +
            '<div class="dg-world">' +
            '<div class="dg-daniel"><img src="' + asset('daniel_walk1.png') + '" alt="Daniel"></div>' +
            (CONFIG.debugHitboxes ? '<div class="dg-debug-hurtbox" style="display:none;"></div>' : '') +
            '<div class="dg-ducks"></div>' +
            '<div class="dg-poops"></div>' +
            '<div class="dg-ceci"><img src="' + asset('ceci.png') + '" alt="Ceci"></div>' +
            '</div>';
        containerEl.appendChild(rootEl);
        worldEl = rootEl.querySelector('.dg-world');
    }

    function onKeyDown(e) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) !== -1) {
            e.preventDefault();
            keys[e.key] = true;
        }
    }

    function onKeyUp(e) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) !== -1) {
            e.preventDefault();
            keys[e.key] = false;
        }
    }

    // ─── Public API ─────────────────────────────────────────────────────────
    function startDuckGame(container, options) {
        if (!container) return;
        stopDuckGame();
        containerEl = container;
        assetBase = (options && options.assetBase) || '';
        keys = {};
        state.lastTime = 0;
        buildDOM();
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);
        showIntroOverlay(function () {
            resetAndStart();
            rafId = requestAnimationFrame(gameLoop);
        });
    }

    function stopDuckGame() {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        if (rafId != null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        stopPoopDroppers();
        if (rootEl && rootEl.parentNode) {
            rootEl.parentNode.removeChild(rootEl);
        }
        rootEl = null;
        worldEl = null;
        containerEl = null;
    }

    window.startDuckGame = startDuckGame;
    window.stopDuckGame = stopDuckGame;

    /*
     * Usage (e.g. from your game overlay):
     *   startDuckGame(document.getElementById('game-overlay-layer'));
     * With custom asset path (if assets live in duck_game/assets/ relative to your page):
     *   startDuckGame(document.getElementById('game-overlay-layer'), { assetBase: 'duck_game/assets/' });
     * On win, the game dispatches: new CustomEvent('gameComplete', { detail: { gameId: 'duck_game' } })
     */
})();
