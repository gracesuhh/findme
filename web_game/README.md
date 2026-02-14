# Find Me - Web Interactive Story Game

A pixel-art style interactive story game built with HTML, CSS, and JavaScript.

## Features

- **Pixel-art retro SNES RPG style** - Crisp pixel graphics with chunky borders
- **Typewriter animation** - Text appears character by character
- **Interactive scenes** - Click/tap to advance through the story
- **Speech bubbles and narration boxes** - Dynamic text overlays
- **Responsive design** - Works on desktop and mobile

## File Structure

```
web_game/
├── index.html          # Main HTML structure
├── styles.css          # Pixel-art styling
├── game.js             # Game logic and scene management
├── assets/             # Image assets
│   ├── start_screen/
│   │   ├── bridge.png
│   │   └── start_couple.png
│   └── 0_opener/
│       ├── 0_01.png
│       ├── 0_02.png
│       ├── ... (through 0_11.png)
└── README.md
```

## Setup

1. **Add your images** to the `assets/` folder:
   - `assets/start_screen/bridge.png` - Bridge background for start screen
   - `assets/start_screen/start_couple.png` - Couple sprite for start screen
   - `assets/0_opener/0_01.png` through `0_11.png` - Opener scene backgrounds

2. **Update script text** in `game.js`:
   - Edit the `scenes` array to match your script from the PDFs
   - Update dialogue and narration text

3. **Open in browser**:
   - Simply open `index.html` in a web browser
   - Or use a local server: `python3 -m http.server 8000` then visit `http://localhost:8000`

## Customization

### Update Script Text

Edit the `scenes` array in `game.js`:

```javascript
{
    id: "0_01",
    background: "assets/0_opener/0_01.png",
    type: "narration",
    text: "Your narration text here",
    position: "top-left",
    size: { width: "50%", height: "auto" }
}
```

### Adjust Typewriter Speed

Change `this.typewriterSpeed` in `game.js` (milliseconds per character):
- Lower = faster typing
- Higher = slower typing

### Modify Styles

Edit `styles.css` to adjust:
- Colors
- Font sizes
- Bubble positions
- Button styles

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Mobile browsers

## Next Steps

1. Extract script text from PDFs and update `game.js`
2. Add your background images to `assets/`
3. Test and adjust positioning as needed
4. Add Chapter 1 scenes when ready
