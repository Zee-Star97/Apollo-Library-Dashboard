#!/bin/bash

# Exit immediately if a command fails
set -e

# Directory path variables
BASE_DIR=$(pwd)
BACKEND_DIR="flask-stuff"
FRONTEND_DIR="my-app"

# Function to clean up running processes on exit
cleanup() {
    echo -e "\n Stopping project services..."
    
    # Kill backend if running
    if [ -n "$BACKEND_PID" ]; then
        kill "$BACKEND_PID" 2>/dev/null || true
    fi
    
    # Kill frontend if running
    if [ -n "$FRONTEND_PID" ]; then
        kill "$FRONTEND_PID" 2>/dev/null || true
    fi
    
    deactivate

    echo "Project services stopped safely."
}

# Listening for a trap signal to trigger cleanup
trap cleanup SIGINT SIGTERM

# Connecting to venv
echo "Connecting to virtual environment"
python3 -m venv venv
source venv/bin/activate

# Installing Python dependencies
if [ -f "requirements.txt" ]; then
    pip install -qq -r requirements.txt
fi

# Installing React dependencies
echo "Installing necessary packages..."
cd "$BASE_DIR/$FRONTEND_DIR"
if [ -f "package.json" ]; then
    npm install --no-audit --no-fund --quiet
fi

# Starting Python-Flask backend
echo "Starting Python backend..."
cd "$BASE_DIR/$BACKEND_DIR"
python3 app.py &
BACKEND_PID=$!

# Adding a delay to ensure proper startup
sleep 2

# Starting React front-end 
echo "Starting Front-end..."
cd "$BASE_DIR/$FRONTEND_DIR"
BROWSER=none CI=true npm start &
FRONTEND_PID=$!

# Notifying when services are ready
sleep 1
echo "Application running. Press Ctrl+C to stop."

# Keeping script alive
wait