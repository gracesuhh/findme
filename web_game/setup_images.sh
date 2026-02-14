#!/bin/bash

# Setup script to link images from parent directories into web_game/assets

echo "🔗 Setting up image links..."

cd "$(dirname "$0")"

# Create asset directories
mkdir -p assets/start_screen assets/0_opener

# Link start screen images if they exist
if [ -f "../start_screen/bridge.png" ]; then
    ln -sf ../start_screen/bridge.png assets/start_screen/bridge.png
    echo "✅ Linked bridge.png"
else
    echo "⚠️  ../start_screen/bridge.png not found"
fi

if [ -f "../start_screen/start_couple.png" ]; then
    ln -sf ../start_screen/start_couple.png assets/start_screen/start_couple.png
    echo "✅ Linked start_couple.png"
else
    echo "⚠️  ../start_screen/start_couple.png not found"
fi

# Link opener images if they exist
OPENER_DIR="../0_opener"
if [ ! -d "$OPENER_DIR" ]; then
    # Try alternative locations
    OPENER_DIR="../Assets/0_opener"
fi

if [ -d "$OPENER_DIR" ]; then
    for i in {1..11}; do
        num=$(printf "%02d" $i)
        if [ -f "$OPENER_DIR/0_$num.png" ]; then
            ln -sf "$OPENER_DIR/0_$num.png" "assets/0_opener/0_$num.png"
            echo "✅ Linked 0_$num.png"
        fi
    done
else
    echo "⚠️  Opener directory not found. Looking for:"
    echo "   - ../0_opener/"
    echo "   - ../Assets/0_opener/"
fi

echo ""
echo "📝 To add images manually:"
echo "   1. Copy bridge.png and start_couple.png to assets/start_screen/"
echo "   2. Copy 0_01.png through 0_11.png to assets/0_opener/"
echo ""
