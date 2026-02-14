# Adding Images to the Game

## Quick Setup

Run the setup script to automatically link images from parent directories:

```bash
cd web_game
./setup_images.sh
```

## Manual Setup

### Option 1: Copy Images to assets/ folder

1. **Start Screen Images:**
   ```bash
   cp /path/to/bridge.png web_game/assets/start_screen/
   cp /path/to/start_couple.png web_game/assets/start_screen/
   ```

2. **Opener Scene Images (11 scenes):**
   ```bash
   cp /path/to/0_01.png web_game/assets/0_opener/
   cp /path/to/0_02.png web_game/assets/0_opener/
   # ... repeat for 0_03.png through 0_11.png
   ```

### Option 2: Create Symlinks (keeps images in original location)

If your images are in `../start_screen/`:

```bash
cd web_game
ln -sf ../start_screen/bridge.png assets/start_screen/bridge.png
ln -sf ../start_screen/start_couple.png assets/start_screen/start_couple.png
```

If your opener images are in `../0_opener/` or `../Assets/0_opener/`:

```bash
cd web_game
for i in {1..11}; do
    num=$(printf "%02d" $i)
    ln -sf ../0_opener/0_$num.png assets/0_opener/0_$num.png
done
```

## Required Images

### Start Screen:
- ✅ `assets/start_screen/bridge.png`
- ✅ `assets/start_screen/start_couple.png`

### Opener Scenes (11 scenes):
- ✅ `assets/0_opener/0_01.png`
- ✅ `assets/0_opener/0_02.png`
- ✅ `assets/0_opener/0_03.png`
- ✅ `assets/0_opener/0_04.png`
- ✅ `assets/0_opener/0_05.png`
- ✅ `assets/0_opener/0_06.png`
- ✅ `assets/0_opener/0_07.png`
- ✅ `assets/0_opener/0_08.png`
- ✅ `assets/0_opener/0_09.png`
- ✅ `assets/0_opener/0_10.png`
- ✅ `assets/0_opener/0_11.png`

### Chapter 6 (park3 + together sprites):
- `assets/6_chapter6/park3.png`
- `assets/6_chapter6/together_serious.png`
- `assets/6_chapter6/together_madeup.png`
- `assets/6_chapter6/together_touched.png`
- `assets/6_chapter6/together_happy.png`
- `assets/6_chapter6/together_kiss.png`

### Epilogue (assets/7_epilogue/):
- `assets/7_epilogue/couch.png`
- `assets/7_epilogue/apt1.png`
- `assets/7_epilogue/daniel_ceci.png`
- `assets/7_epilogue/grace_knitting1.png`
- `assets/7_epilogue/grace_knitting2.png`
- `assets/7_epilogue/grace_sleepy.png`
- `assets/7_epilogue/grace_sleepy_smile.png`
- `assets/7_epilogue/daniel_coffee.png`
- `assets/7_epilogue/dance.png`

### Audio (background music):
- `assets/audio/rpg_loop.wav` – plays on loop during the game

## Verify Images Are Loaded

1. Start the server: `./run.sh` or `python3 -m http.server 8001`
2. Open browser console (F12)
3. Check for 404 errors - if you see them, images aren't in the right place
4. Images should load without errors

## Troubleshooting

**404 errors for images?**
- Check that images are in `web_game/assets/start_screen/` and `web_game/assets/0_opener/`
- Verify filenames match exactly (case-sensitive)
- Check browser console for exact paths being requested

**Images not displaying?**
- Check browser console for errors
- Verify image files are valid PNG files
- Try opening images directly: `http://localhost:8001/assets/start_screen/bridge.png`
