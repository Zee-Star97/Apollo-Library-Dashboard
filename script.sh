#!/bin/bash

# Exit immediately if a command fails
set -e

# Directory path variables
BACKEND_DIR="/home/csc/work/CCSE/ccse_coursework/flask-stuff/"
FRONTEND_DIR="/home/csc/work/CCSE/ccse_coursework/my-app/"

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
cd "$BACKEND_DIR/../"
source venv/bin/activate


# Starting Python-Flask backend
echo "Starting Python backend..."
cd "$BACKEND_DIR"
python3 app.py &
BACKEND_PID=$!

# Adding a delay to ensure proper startup
sleep 2

# Starting React front-end 
echo "Starting Front-end..."
cd "$FRONTEND_DIR"
npm start &
FRONTEND_PID=$!

# Notifying when services are ready
sleep 1
echo "Application running. Press Ctrl+C to stop."

# Keeping script alive
wait