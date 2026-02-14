#!/bin/bash

# Find Me Web Game - Local Server
# Automatically finds an available port and starts the server

PORT=8000

# Check if port is available, if not try next port
while lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1 ; do
    echo "Port $PORT is in use, trying $((PORT+1))..."
    PORT=$((PORT+1))
done

echo "🚀 Starting server on http://localhost:$PORT"
echo "📂 Serving from: $(pwd)"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

cd "$(dirname "$0")"
python3 -m http.server $PORT
