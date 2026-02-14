/**
 * Jigsaw Puzzle Game
 * Uses SVG piece silhouettes from puzzle-pieces.svg
 */

// ============================================================================
// TUNING CONSTANTS
// ============================================================================

const BOARD_SIZE = 800; // Max board dimension (responsive)
const SNAP_THRESHOLD = 20; // Pixels - distance to snap
const GUIDE_IMAGE_ALPHA = 0.1; // Guide image opacity (more translucent)
const GUIDE_OUTLINE_ALPHA = 0.3; // Guide outline opacity
const OUTLINE_WIDTH = 2; // Guide outline stroke width
const GLOW_BLUR = 25; // Glow blur radius
const GLOW_ALPHA = 0.4; // Glow opacity


// ============================================================================
// PUZZLE CLASS
// ============================================================================

class JigsawPuzzle {
    constructor() {
        this.image = new Image();
        this.boardElement = document.getElementById('board');
        this.piecesContainer = document.getElementById('piecesContainer');
        
        this.pieces = [];
        this.draggedPiece = null;
        this.dragOffset = { x: 0, y: 0 };
        this.maxZIndex = 1000;
        
        // SVG and coordinate system
        this.svgDoc = null;
        this.svgViewBox = null;
        this.svgPaths = [];
        this.transform = { scale: 1, tx: 0, ty: 0 };
        this.imageRect = null; // Where image is drawn on board
        
        // Cached hit-test context (single allocation)
        this.hitTestCanvas = document.createElement('canvas');
        this.hitTestCanvas.width = 1000;
        this.hitTestCanvas.height = 1000;
        this.hitTestCtx = this.hitTestCanvas.getContext('2d');
        
        // Full image canvas (cached)
        this.fullImageCanvas = null;
        
        this.init();
    }
    
    async init() {
        try {
            // Load SVG first
            await this.loadSVG();
            console.log('SVG loaded, viewBox:', this.svgViewBox);
            
            // Then load image
            this.image.onload = () => {
                console.log('Image loaded:', this.image.width, 'x', this.image.height);
                if (!this.image.width || !this.image.height) {
                    console.error('Image dimensions are invalid');
                    return;
                }
                this.calculateDimensions();
                console.log('Dimensions calculated, transform:', this.transform);
                console.log('Image rect:', this.imageRect);
                this.createPieces();
                console.log('Created', this.pieces.length, 'pieces');
                
                // Sanity check: log piece dimensions
                console.log('Pieces:', this.pieces.map(p => ({
                    id: p.id,
                    w: Math.round(p.bbox.width * this.transform.scale),
                    h: Math.round(p.bbox.height * this.transform.scale),
                    bbox: [p.bbox.x.toFixed(2), p.bbox.y.toFixed(2)]
                })));
                
                this.scatterPieces();
                this.render();
                this.setupEventListeners();
            };
            this.image.onerror = (e) => {
                console.error('Failed to load image:', e);
                alert('Failed to load park2.png. Please make sure the file exists in the same directory.');
            };
            this.image.src = 'park2.png';
        } catch (error) {
            console.error('Initialization error:', error);
            alert('Failed to initialize puzzle: ' + error.message);
        }
    }
    
    /**
     * Load and parse SVG
     */
    async loadSVG() {
        try {
            // Try fetch first (works with http/https or local server)
            let svgText;
            try {
                const response = await fetch('puzzle-pieces.svg');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                svgText = await response.text();
            } catch (fetchError) {
                // If fetch fails (e.g., CORS with file://), try loading via XMLHttpRequest
                console.warn('Fetch failed, trying XMLHttpRequest:', fetchError);
                svgText = await this.loadSVGWithXHR('puzzle-pieces.svg');
            }
            
            const parser = new DOMParser();
            this.svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
            
            // Check for parsing errors
            const parserError = this.svgDoc.querySelector('parsererror');
            if (parserError) {
                throw new Error('SVG parsing error: ' + parserError.textContent);
            }
            
            // Get viewBox
            const svgElement = this.svgDoc.documentElement;
            const viewBox = svgElement.getAttribute('viewBox');
            if (viewBox) {
                const parts = viewBox.split(/\s+/).map(Number);
                this.svgViewBox = { x: parts[0], y: parts[1], w: parts[2], h: parts[3] };
            } else {
                const width = parseFloat(svgElement.getAttribute('width')) || 300;
                const height = parseFloat(svgElement.getAttribute('height')) || 200;
                this.svgViewBox = { x: 0, y: 0, w: width, h: height };
            }
            
            // Prefer direct children paths in the main group (this SVG has exactly the 12 pieces there)
            const piecePaths = Array.from(this.svgDoc.querySelectorAll('#g3 > path'));
            
            if (piecePaths.length !== 12) {
                console.warn(`Expected 12 piece paths in #g3, found ${piecePaths.length}. Falling back to all paths.`);
            }
            
            const paths = piecePaths.length ? piecePaths : Array.from(this.svgDoc.querySelectorAll('path'));
            
            this.svgPaths = paths.map((pathEl, idx) => {
                const d = pathEl.getAttribute('d');
                if (!d) throw new Error(`Path at index ${idx} is missing a 'd' attribute.`);
                const bbox = this.getPathBBox(d); // uses viewBox + temp SVG
                return {
                    path2D: new Path2D(d),
                    pathString: d,
                    bbox
                };
            });
            
            console.log(`Loaded ${this.svgPaths.length} piece paths from SVG`);
        } catch (error) {
            console.error('Error loading SVG:', error);
            throw new Error('Failed to load SVG: ' + error.message);
        }
    }
    
    /**
     * Load SVG using XMLHttpRequest (fallback for file:// protocol)
     */
    loadSVGWithXHR(url) {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('GET', url, true);
            xhr.overrideMimeType('text/xml');
            xhr.onload = () => {
                // Status 0 is OK for file:// protocol
                if (xhr.status === 0 || xhr.status === 200) {
                    resolve(xhr.responseText);
                } else {
                    reject(new Error(`XHR error: status ${xhr.status}`));
                }
            };
            xhr.onerror = () => {
                reject(new Error('XHR network error - try running a local server or embed SVG'));
            };
            xhr.onabort = () => {
                reject(new Error('XHR aborted'));
            };
            try {
                xhr.send(null);
            } catch (e) {
                reject(new Error('XHR send failed: ' + e.message));
            }
        });
    }
    
    
    /**
     * Calculate dimensions and transform
     * Ensures SVG pieces and image use the same coordinate system and size
     */
    calculateDimensions() {
        const boardFrame = this.boardElement.getBoundingClientRect();
        const boardW = boardFrame.width;
        const boardH = boardFrame.height;
        
        // SVG viewBox dimensions
        const svgW = this.svgViewBox.w;  // 301.5
        const svgH = this.svgViewBox.h;  // 201.5
        const svgAspect = svgW / svgH;
        
        // Calculate scale to fit SVG viewBox into board (maintain aspect ratio)
        // This determines how big the puzzle area will be on the board
        const boardAspect = boardW / boardH;
        let scale, puzzleW, puzzleH;
        
        if (svgAspect > boardAspect) {
            // SVG is wider - fit to width
            scale = boardW / svgW;
            puzzleW = boardW;
            puzzleH = svgH * scale;
        } else {
            // SVG is taller - fit to height
            scale = boardH / svgH;
            puzzleW = svgW * scale;
            puzzleH = boardH;
        }
        
        this.transform.scale = scale;
        this.transform.tx = (boardW - puzzleW) / 2;
        this.transform.ty = (boardH - puzzleH) / 2;
        
        // Puzzle area on board (where both SVG pieces and image are drawn)
        // This is the SAME rect for both SVG pieces and the image
        this.imageRect = {
            x: this.transform.tx,
            y: this.transform.ty,
            w: puzzleW,
            h: puzzleH
        };
        
        console.log('Puzzle dimensions:', {
            svgViewBox: `${this.svgViewBox.x},${this.svgViewBox.y} ${svgW}x${svgH}`,
            puzzleArea: `${puzzleW.toFixed(1)}x${puzzleH.toFixed(1)}`,
            scale: scale.toFixed(4),
            boardSize: `${boardW.toFixed(1)}x${boardH.toFixed(1)}`,
            imageSize: `${this.image.width}x${this.image.height}`,
            transform: `translate(${this.transform.tx.toFixed(1)}, ${this.transform.ty.toFixed(1)}) scale(${this.transform.scale.toFixed(4)})`
        });
        
        // Create cached full image canvas (same size as puzzle area)
        this.fullImageCanvas = document.createElement('canvas');
        this.fullImageCanvas.width = puzzleW;
        this.fullImageCanvas.height = puzzleH;
        const imgCtx = this.fullImageCanvas.getContext('2d');
        
        // Scale image to fill the puzzle area (cover mode)
        // The image should fill the entire puzzleW x puzzleH area
        const imgAspect = this.image.width / this.image.height;
        const puzzleAspect = puzzleW / puzzleH;
        
        let imgScale, drawW, drawH, drawX, drawY;
        if (imgAspect > puzzleAspect) {
            // Image is wider - fit to height, crop sides
            imgScale = puzzleH / this.image.height;
            drawH = puzzleH;
            drawW = this.image.width * imgScale;
            drawX = (puzzleW - drawW) / 2;
            drawY = 0;
        } else {
            // Image is taller - fit to width, crop top/bottom
            imgScale = puzzleW / this.image.width;
            drawW = puzzleW;
            drawH = this.image.height * imgScale;
            drawX = 0;
            drawY = (puzzleH - drawH) / 2;
        }
        
        console.log('Image scaling:', {
            imageAspect: imgAspect.toFixed(3),
            puzzleAspect: puzzleAspect.toFixed(3),
            imgScale: imgScale.toFixed(3),
            drawSize: `${drawW.toFixed(1)}x${drawH.toFixed(1)}`,
            drawOffset: `${drawX.toFixed(1)},${drawY.toFixed(1)}`
        });
        
        // Draw image scaled to fill puzzle area
        imgCtx.drawImage(this.image, drawX, drawY, drawW, drawH);
    }
    
    /**
     * Get bounding box of a path in SVG coordinates
     */
    getPathBBox(pathString) {
        // Create temporary SVG element to get bbox
        const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        tempSvg.setAttribute('viewBox', `${this.svgViewBox.x} ${this.svgViewBox.y} ${this.svgViewBox.w} ${this.svgViewBox.h}`);
        tempSvg.style.position = 'absolute';
        tempSvg.style.visibility = 'hidden';
        tempSvg.style.width = '1px';
        tempSvg.style.height = '1px';
        
        const tempPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        tempPath.setAttribute('d', pathString);
        tempSvg.appendChild(tempPath);
        document.body.appendChild(tempSvg);
        
        const bbox = tempPath.getBBox();
        document.body.removeChild(tempSvg);
        
        return bbox;
    }
    
    /**
     * Create all pieces from SVG paths
     */
    createPieces() {
        this.pieces = [];
        
        for (let i = 0; i < this.svgPaths.length; i++) {
            const svgPathData = this.svgPaths[i];
            const svgPath = svgPathData.path2D;
            
            // Use precomputed bbox from loadSVG()
            const bbox = svgPathData.bbox;
            
            // Create local path in PIXEL space (bbox-shifted and scaled)
            const s = this.transform.scale;
            
            // We want: (x - bbox.x) * s  and  (y - bbox.y) * s
            // => x*s + (-bbox.x*s), y*s + (-bbox.y*s)
            // Matrix: [s, 0, 0, s, -bbox.x * s, -bbox.y * s]
            const m = new DOMMatrix([s, 0, 0, s, -bbox.x * s, -bbox.y * s]);
            const localPathPx = new Path2D();
            localPathPx.addPath(svgPath, m);
            
            // Target position in board pixels (bbox top-left mapped to board)
            // This must match exactly how the guide outline is drawn
            const targetX = this.transform.tx + (bbox.x - this.svgViewBox.x) * this.transform.scale;
            const targetY = this.transform.ty + (bbox.y - this.svgViewBox.y) * this.transform.scale;
            
            // Debug first piece
            if (i === 0) {
                const expectedGuideX = this.transform.tx + (bbox.x - this.svgViewBox.x) * this.transform.scale;
                const expectedGuideY = this.transform.ty + (bbox.y - this.svgViewBox.y) * this.transform.scale;
                console.log('First piece details:', {
                    bbox: `(${bbox.x.toFixed(2)}, ${bbox.y.toFixed(2)}) ${bbox.width.toFixed(2)}x${bbox.height.toFixed(2)}`,
                    viewBox: `(${this.svgViewBox.x}, ${this.svgViewBox.y}) ${this.svgViewBox.w}x${this.svgViewBox.h}`,
                    scale: this.transform.scale.toFixed(4),
                    pieceSizePixels: `${(bbox.width * this.transform.scale).toFixed(1)}x${(bbox.height * this.transform.scale).toFixed(1)}`,
                    targetPos: `(${targetX.toFixed(1)}, ${targetY.toFixed(1)})`,
                    expectedGuidePos: `(${expectedGuideX.toFixed(1)}, ${expectedGuideY.toFixed(1)})`,
                    transform: `tx=${this.transform.tx.toFixed(1)}, ty=${this.transform.ty.toFixed(1)}`,
                    puzzleArea: `${this.imageRect.w.toFixed(1)}x${this.imageRect.h.toFixed(1)}`
                });
            }
            
            // Convert to container coordinates
            const boardFrame = this.boardElement.getBoundingClientRect();
            const containerRect = this.piecesContainer.getBoundingClientRect();
            const targetX_container = targetX + (boardFrame.left - containerRect.left);
            const targetY_container = targetY + (boardFrame.top - containerRect.top);
            
            // Piece dimensions in pixels
            const pieceWidth = bbox.width * this.transform.scale;
            const pieceHeight = bbox.height * this.transform.scale;
            
            const piece = {
                id: i,
                svgPath: svgPath,
                localPath: localPathPx,
                bbox: bbox,
                targetX: targetX,
                targetY: targetY,
                targetX_container: targetX_container,
                targetY_container: targetY_container,
                currentX: 0,
                currentY: 0,
                isCorrect: false,
                zIndex: 1,
                element: null,
                canvas: null,
                padding: 0
            };
            
            // Render piece to cached canvas
            this.renderPiece(piece, pieceWidth, pieceHeight);
            
            this.pieces.push(piece);
        }
    }
    
    
    /**
     * Render a piece to canvas (cached at init)
     */
    renderPiece(piece, pieceWidth, pieceHeight) {
        const padding = 10;
        piece.padding = padding;
        
        const canvas = document.createElement('canvas');
        canvas.width = pieceWidth + padding * 2;
        canvas.height = pieceHeight + padding * 2;
        const ctx = canvas.getContext('2d');
        
        // Debug canvas size for first piece
        if (piece.id === 0) {
            console.log('Piece canvas size:', {
                attrWidth: canvas.width,
                attrHeight: canvas.height,
                computedWidth: canvas.getBoundingClientRect().width,
                computedHeight: canvas.getBoundingClientRect().height,
                pieceWidth: pieceWidth,
                pieceHeight: pieceHeight
            });
        }
        
        // Draw glow if correct (behind the piece)
        if (piece.isCorrect) {
            ctx.save();
            ctx.translate(padding, padding);
            ctx.shadowBlur = GLOW_BLUR;
            ctx.shadowColor = `rgba(255, 220, 120, ${GLOW_ALPHA})`;
            ctx.fillStyle = `rgba(255, 220, 120, ${GLOW_ALPHA * 0.4})`;
            ctx.fill(piece.localPath);
            ctx.restore();
        }
        
        // Clip to silhouette
        ctx.save();
        ctx.translate(padding, padding);
        ctx.clip(piece.localPath);
        
        // Draw image portion
        // The piece bbox is in SVG coordinates
        // Map SVG coords to imageRect coords (which equals board pixels)
        // The fullImageCanvas is sized to imageRect (puzzleW x puzzleH)
        // We need to draw the portion of the image that corresponds to this piece's bbox
        // 
        // The piece's bbox in SVG coords: (bbox.x, bbox.y) relative to SVG origin
        // In puzzle canvas coords (after transform): 
        //   x = (bbox.x - viewBox.x) * scale
        //   y = (bbox.y - viewBox.y) * scale
        // Since we're drawing in a canvas that's offset by padding, and the image starts at (0,0) in puzzle canvas,
        // we need: offsetX = -(bbox.x - viewBox.x) * scale
        const svgOffsetX = piece.bbox.x - this.svgViewBox.x;
        const svgOffsetY = piece.bbox.y - this.svgViewBox.y;
        const offsetX = -svgOffsetX * this.transform.scale;
        const offsetY = -svgOffsetY * this.transform.scale;
        
        // Draw the full image canvas (already scaled to imageRect size)
        // The offset positions the image so the piece's bbox region shows the correct crop
        if (this.fullImageCanvas) {
            ctx.drawImage(
                this.fullImageCanvas,
                offsetX,
                offsetY
            );
        } else {
            console.error('fullImageCanvas is null for piece', piece.id);
            // Fallback: draw a colored rectangle to show the piece exists
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(0, 0, pieceWidth, pieceHeight);
        }
        
        ctx.restore();
        
        // Draw outline
        ctx.save();
        ctx.translate(padding, padding);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke(piece.localPath);
        ctx.restore();
        
        piece.canvas = canvas;
    }
    
    /**
     * Render board guide
     */
    renderBoardGuide() {
        const boardFrame = this.boardElement.getBoundingClientRect();
        
        const existing = this.boardElement.querySelector('.board-guide');
        if (existing) existing.remove();
        
        const canvas = document.createElement('canvas');
        canvas.className = 'board-guide';
        canvas.width = boardFrame.width;
        canvas.height = boardFrame.height;
        
        const ctx = canvas.getContext('2d');
        
        // Draw faint image
        if (this.fullImageCanvas) {
            ctx.save();
            ctx.globalAlpha = GUIDE_IMAGE_ALPHA;
            ctx.drawImage(
                this.fullImageCanvas,
                this.imageRect.x,
                this.imageRect.y
            );
            ctx.restore();
        } else {
            console.error('fullImageCanvas is null when rendering guide');
        }
        
        // Draw piece outlines - use EXACT same paths as pieces
        ctx.save();
        ctx.globalAlpha = GUIDE_OUTLINE_ALPHA;
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = OUTLINE_WIDTH;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        
        // Debug: log guide rendering for first piece
        let guideDebugged = false;
        
        for (const piece of this.pieces) {
            // Reuse the same pixel-space path used for the piece
            // This guarantees the guide is literally the same geometry as the piece
            const xPx = this.transform.tx + (piece.bbox.x - this.svgViewBox.x) * this.transform.scale;
            const yPx = this.transform.ty + (piece.bbox.y - this.svgViewBox.y) * this.transform.scale;
            
            // Debug first piece guide rendering
            if (!guideDebugged && piece.id === 0) {
                console.log('Guide outline for first piece:', {
                    bbox: `(${piece.bbox.x.toFixed(2)}, ${piece.bbox.y.toFixed(2)})`,
                    guidePos: `(${xPx.toFixed(1)}, ${yPx.toFixed(1)})`,
                    pieceTargetPos: `(${piece.targetX.toFixed(1)}, ${piece.targetY.toFixed(1)})`,
                    match: Math.abs(xPx - piece.targetX) < 0.1 && Math.abs(yPx - piece.targetY) < 0.1 ? 'YES ✓' : `NO ✗ (diff: ${Math.abs(xPx - piece.targetX).toFixed(1)}, ${Math.abs(yPx - piece.targetY).toFixed(1)})`
                });
                guideDebugged = true;
            }
            
            ctx.save();
            ctx.translate(xPx, yPx);
            ctx.stroke(piece.localPath);  // pixel-space path (already has group transform applied)
            ctx.restore();
        }
        
        ctx.restore();
        
        this.boardElement.appendChild(canvas);
    }
    
    /**
     * Scatter pieces around board (outside the board area, but close to it)
     */
    scatterPieces() {
        const boardFrame = this.boardElement.getBoundingClientRect();
        const containerRect = this.piecesContainer.getBoundingClientRect();
        
        // Board boundaries in container coordinates
        const boardLeft = boardFrame.left - containerRect.left;
        const boardRight = boardFrame.right - containerRect.left;
        const boardTop = boardFrame.top - containerRect.top;
        const boardBottom = boardFrame.bottom - containerRect.top;
        
        const pieceMargin = 20; // Minimum margin from board edge
        const scatterDistance = 150; // Maximum distance from board edge (keep pieces close)
        const placedPieces = [];
        
        // Distribute pieces evenly across all 4 bands (left, right, top, bottom)
        const piecesPerBand = Math.ceil(this.pieces.length / 4);
        let bandIndex = 0;
        let piecesInCurrentBand = 0;
        
        this.pieces.forEach((piece, index) => {
            // Rotate through bands to ensure even distribution
            if (piecesInCurrentBand >= piecesPerBand) {
                bandIndex = (bandIndex + 1) % 4;
                piecesInCurrentBand = 0;
            }
            piecesInCurrentBand++;
            
            const padding = piece.padding || 0;
            const pw = piece.canvas?.width || 100;
            const ph = piece.canvas?.height || 100;
            
            let x, y;
            let attempts = 0;
            const maxAttempts = 500;
            let validPosition = false;
            
            while (!validPosition && attempts < maxAttempts) {
                if (bandIndex === 0) {
                    // Left of board - place in a band close to left edge
                    const leftBandStart = Math.max(0, boardLeft - scatterDistance);
                    const leftBandEnd = boardLeft - pieceMargin;
                    x = leftBandStart + Math.random() * Math.max(0, leftBandEnd - leftBandStart);
                    // Distribute vertically along board height
                    y = boardTop + Math.random() * (boardBottom - boardTop);
                } else if (bandIndex === 1) {
                    // Right of board - place in a band close to right edge
                    const rightBandStart = boardRight + pieceMargin;
                    const rightBandEnd = Math.min(containerRect.width, boardRight + scatterDistance);
                    x = rightBandStart + Math.random() * Math.max(0, rightBandEnd - rightBandStart);
                    // Distribute vertically along board height
                    y = boardTop + Math.random() * (boardBottom - boardTop);
                } else if (bandIndex === 2) {
                    // Top of board - place in a band close to top edge
                    // Distribute horizontally along board width
                    x = boardLeft + Math.random() * (boardRight - boardLeft);
                    const topBandStart = Math.max(0, boardTop - scatterDistance);
                    const topBandEnd = boardTop - pieceMargin;
                    y = topBandStart + Math.random() * Math.max(0, topBandEnd - topBandStart);
                } else {
                    // Bottom of board - place in a band close to bottom edge
                    // Distribute horizontally along board width
                    x = boardLeft + Math.random() * (boardRight - boardLeft);
                    const bottomBandStart = boardBottom + pieceMargin;
                    const bottomBandEnd = Math.min(containerRect.height, boardBottom + scatterDistance);
                    y = bottomBandStart + Math.random() * Math.max(0, bottomBandEnd - bottomBandStart);
                }
                
                // Ensure piece stays within container bounds
                x = Math.max(0, Math.min(x, containerRect.width - pw));
                y = Math.max(0, Math.min(y, containerRect.height - ph));
                
                // Check that piece is outside board area
                const pieceRight = x + pw;
                const pieceBottom = y + ph;
                const isOutsideBoard = pieceRight < boardLeft || 
                                      x > boardRight || 
                                      pieceBottom < boardTop || 
                                      y > boardBottom;
                
                if (!isOutsideBoard) {
                    attempts++;
                    continue;
                }
                
                // Check collision with other pieces
                validPosition = true;
                for (const placed of placedPieces) {
                    const dx = x - placed.x;
                    const dy = y - placed.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 80) {
                        validPosition = false;
                        break;
                    }
                }
                
                if (validPosition) {
                    break;
                }
                
                attempts++;
            }
            
            // Fallback if no valid position found - place in corners near board
            if (!validPosition) {
                const corner = index % 4;
                
                if (corner === 0) {
                    // Top-left corner (close to board)
                    x = Math.max(0, boardLeft - pw - pieceMargin - Math.random() * 50);
                    y = Math.max(0, boardTop - ph - pieceMargin - Math.random() * 50);
                } else if (corner === 1) {
                    // Top-right corner (close to board)
                    x = Math.min(containerRect.width - pw, boardRight + pieceMargin + Math.random() * 50);
                    y = Math.max(0, boardTop - ph - pieceMargin - Math.random() * 50);
                } else if (corner === 2) {
                    // Bottom-left corner (close to board)
                    x = Math.max(0, boardLeft - pw - pieceMargin - Math.random() * 50);
                    y = Math.min(containerRect.height - ph, boardBottom + pieceMargin + Math.random() * 50);
                } else {
                    // Bottom-right corner (close to board)
                    x = Math.min(containerRect.width - pw, boardRight + pieceMargin + Math.random() * 50);
                    y = Math.min(containerRect.height - ph, boardBottom + pieceMargin + Math.random() * 50);
                }
                
                // Final clamp
                x = Math.max(0, Math.min(x, containerRect.width - pw));
                y = Math.max(0, Math.min(y, containerRect.height - ph));
            }
            
            piece.currentX = x + padding;
            piece.currentY = y + padding;
            placedPieces.push({ x, y });
        });
    }
    
    /**
     * Render all pieces
     */
    render() {
        this.piecesContainer.innerHTML = '';
        this.renderBoardGuide();
        
        const sortedPieces = [...this.pieces].sort((a, b) => a.zIndex - b.zIndex);
        
        sortedPieces.forEach(piece => {
            // Re-render piece if isCorrect state changed (for glow)
            const wasCorrect = piece._wasCorrect || false;
            if (!piece.canvas || wasCorrect !== piece.isCorrect) {
                const bbox = piece.bbox;
                const pieceWidth = bbox.width * this.transform.scale;
                const pieceHeight = bbox.height * this.transform.scale;
                this.renderPiece(piece, pieceWidth, pieceHeight);
                piece._wasCorrect = piece.isCorrect;
            }
            
            const div = document.createElement('div');
            div.className = 'puzzle-piece';
            if (piece.isCorrect) {
                div.classList.add('locked');
            }
            // Position piece in container coordinates
            // The canvas has padding, so we position the div at (currentX - padding)
            // This makes the visual content (at padding, padding in canvas) appear at currentX
            const padding = piece.padding || 0;
            const visualX = piece.currentX - padding;
            const visualY = piece.currentY - padding;
            div.style.left = `${visualX}px`;
            div.style.top = `${visualY}px`;
            div.style.zIndex = piece.zIndex;
            div.appendChild(piece.canvas);
            
            // Debug first piece positioning
            if (piece.id === 0) {
                console.log('First piece rendering:', {
                    currentPos: `(${piece.currentX.toFixed(1)}, ${piece.currentY.toFixed(1)})`,
                    visualPos: `(${visualX.toFixed(1)}, ${visualY.toFixed(1)})`,
                    targetPos: `(${piece.targetX_container.toFixed(1)}, ${piece.targetY_container.toFixed(1)})`,
                    canvasSize: `${piece.canvas.width}x${piece.canvas.height}`,
                    padding: padding
                });
            }
            
            piece.element = div;
            this.piecesContainer.appendChild(div);
        });
    }
    
    /**
     * Hit test using cached context
     * piece.localPath is now in pixel space
     */
    isPointInPiece(piece, containerX, containerY) {
        const padding = piece.padding || 0;
        
        // piece.element is positioned at (currentX - padding, currentY - padding)
        const pieceLeft = piece.currentX - padding;
        const pieceTop = piece.currentY - padding;
        
        // local coords inside the canvas
        const localCanvasX = containerX - pieceLeft;
        const localCanvasY = containerY - pieceTop;
        
        // local coords inside the clipped silhouette (we translate by padding before drawing path)
        const localPathX = localCanvasX - padding;
        const localPathY = localCanvasY - padding;
        
        return this.hitTestCtx.isPointInPath(piece.localPath, localPathX, localPathY);
    }
    
    /**
     * Convert pointer event to container coordinates
     */
    getContainerPoint(e) {
        const rect = this.piecesContainer.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }
    
    /**
     * Handle pointer down
     */
    handleStart(e) {
        const p = this.getContainerPoint(e);
        const sortedPieces = [...this.pieces].sort((a, b) => b.zIndex - a.zIndex);
        
        let hitPiece = null;
        for (const piece of sortedPieces) {
            if (piece.isCorrect) continue;
            if (this.isPointInPiece(piece, p.x, p.y)) {
                hitPiece = piece;
                break;
            }
        }
        
        if (!hitPiece) return;
        
        this.draggedPiece = hitPiece;
        const padding = hitPiece.padding || 0;
        const visualX = hitPiece.currentX - padding;
        const visualY = hitPiece.currentY - padding;
        this.dragOffset.x = p.x - visualX;
        this.dragOffset.y = p.y - visualY;
        
        if (hitPiece.element && hitPiece.element.setPointerCapture && e.pointerId !== undefined) {
            hitPiece.element.setPointerCapture(e.pointerId);
        }
        
        this.maxZIndex++;
        hitPiece.zIndex = this.maxZIndex;
        if (hitPiece.element) {
            hitPiece.element.classList.add('dragging');
        }
    }
    
    /**
     * Handle pointer move
     */
    handleMove(e) {
        if (!this.draggedPiece) return;
        
        e.preventDefault();
        const p = this.getContainerPoint(e);
        
        const padding = this.draggedPiece.padding || 0;
        const visualX = p.x - this.dragOffset.x;
        const visualY = p.y - this.dragOffset.y;
        this.draggedPiece.currentX = visualX + padding;
        this.draggedPiece.currentY = visualY + padding;
        
        if (this.draggedPiece.element) {
            this.draggedPiece.element.style.left = `${visualX}px`;
            this.draggedPiece.element.style.top = `${visualY}px`;
        }
    }
    
    /**
     * Handle pointer up
     */
    handleEnd(e) {
        if (!this.draggedPiece) return;
        
        const piece = this.draggedPiece;
        
        if (piece.element && piece.element.releasePointerCapture && e.pointerId !== undefined) {
            piece.element.releasePointerCapture(e.pointerId);
        }
        
        if (piece.element) {
            piece.element.classList.remove('dragging');
        }
        
        this.checkSnap(piece);
        this.render();
        
        this.draggedPiece = null;
    }
    
    /**
     * Handle pointer cancel
     */
    handleCancel(e) {
        if (!this.draggedPiece) return;
        
        const piece = this.draggedPiece;
        
        if (piece.element && piece.element.releasePointerCapture && e.pointerId !== undefined) {
            piece.element.releasePointerCapture(e.pointerId);
        }
        
        if (piece.element) {
            piece.element.classList.remove('dragging');
        }
        
        this.draggedPiece = null;
    }
    
    /**
     * Check snap and lock
     */
    checkSnap(piece) {
        const padding = piece.padding || 0;
        const visualX = piece.currentX - padding;
        const visualY = piece.currentY - padding;
        const targetVisualX = piece.targetX_container - padding;
        const targetVisualY = piece.targetY_container - padding;
        
        const dx = visualX - targetVisualX;
        const dy = visualY - targetVisualY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance <= SNAP_THRESHOLD) {
            // Snap exactly to target position
            piece.currentX = piece.targetX_container;
            piece.currentY = piece.targetY_container;
            
            // Lock
            piece.isCorrect = true;
            this.checkWin();
        } else {
            piece.isCorrect = false;
        }
    }
    
    /**
     * Check if puzzle is complete
     */
    checkWin() {
        const allCorrect = this.pieces.every(p => p.isCorrect);
        if (allCorrect) {
            setTimeout(() => {
                // When embedded in main game iframe, notify parent to advance scene
                if (window.parent !== window) {
                    window.parent.postMessage({ type: 'ch4_puzzle_complete', gameId: 'ch4_puzzle', complete: true }, '*');
                } else {
                    alert('Puzzle complete! 🎉');
                }
            }, 100);
        }
    }
    
    /**
     * Setup event listeners
     */
    setupEventListeners() {
        this.piecesContainer.addEventListener('pointerdown', (e) => {
            this.handleStart(e);
        });
        
        document.addEventListener('pointermove', (e) => {
            this.handleMove(e);
        });
        
        document.addEventListener('pointerup', (e) => {
            this.handleEnd(e);
        });
        
        document.addEventListener('pointercancel', (e) => {
            this.handleCancel(e);
        });
        
        // Window-level handlers as safeguard
        window.addEventListener('pointerup', (e) => {
            this.handleEnd(e);
        });
        
        window.addEventListener('pointercancel', (e) => {
            this.handleCancel(e);
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new JigsawPuzzle();
    });
} else {
    new JigsawPuzzle();
}
