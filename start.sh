#!/bin/bash

GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Car Price Predictor - Starting Up     ${NC}"
echo -e "${BLUE}========================================${NC}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Fix numpy in venv
echo -e "\n${BLUE}Fixing dependencies...${NC}"
source "$SCRIPT_DIR/venv/bin/activate"
pip install "numpy==1.26.4" --break-system-packages -q 2>/dev/null

# Start API server
echo -e "\n${GREEN}[1/2]${NC} Starting API server..."
cd "$SCRIPT_DIR/used-car-api"
python3 -m uvicorn main:app --host 0.0.0.0 --port 8000 &
API_PID=$!
echo -e "${GREEN}✓ API server running on http://localhost:8000${NC}"

# Start Frontend
echo -e "\n${GREEN}[2/2]${NC} Starting Frontend..."
cd "$SCRIPT_DIR/Futuristic_Car_Price_Predictor_v3"
npm run dev &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend running on http://localhost:5173${NC}"

sleep 3

echo -e "\n${GREEN}Opening browser...${NC}"
xdg-open http://localhost:5173 2>/dev/null || echo "Please open http://localhost:5173 manually"

echo -e "\n${BLUE}========================================${NC}"
echo -e "${BLUE}  All servers running!${NC}"
echo -e "${BLUE}  - API: http://localhost:8000${NC}"
echo -e "${BLUE}  - Frontend: http://localhost:5173${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Press Ctrl+C to stop${NC}"

cleanup() {
    echo -e "\n\n${RED}Shutting down...${NC}"
    kill $API_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}
trap cleanup SIGINT SIGTERM

wait
