#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   E-Commerce Platform Quick Start     ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}"
echo ""

# Check if MongoDB is running
echo -e "${YELLOW}Checking MongoDB connection...${NC}"
if ! pgrep -x "mongod" > /dev/null; then
    echo -e "${YELLOW}MongoDB is not running. Please start MongoDB first.${NC}"
    echo "  macOS/Linux: sudo systemctl start mongod"
    echo "  Windows: Start MongoDB service"
    exit 1
fi

# Backend setup
echo -e "${GREEN}Starting Backend Server...${NC}"
cd backend

if [ ! -f ".env" ]; then
    echo -e "${YELLOW}Creating .env file...${NC}"
    cat > .env << EOL
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=$(openssl rand -base64 32)
PORT=5000
NODE_ENV=development
EOL
    echo -e "${GREEN}✓ Created .env file${NC}"
fi

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing backend dependencies...${NC}"
    npm install
fi

echo -e "${GREEN}✓ Backend ready${NC}"
node server.js &
BACKEND_PID=$!
cd ..

sleep 2

# Frontend setup
echo -e "${GREEN}Starting Frontend Server...${NC}"
cd frontend

if [ ! -f ".env" ]; then
    echo -e "${YELLOW}Creating frontend .env file...${NC}"
    cat > .env << EOL
REACT_APP_API_URL=http://localhost:5000/api
EOL
    echo -e "${GREEN}✓ Created frontend .env file${NC}"
fi

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing frontend dependencies...${NC}"
    npm install
fi

echo -e "${GREEN}✓ Frontend ready${NC}"
echo ""
echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║         Servers Starting...            ║${NC}"
echo -e "${BLUE}╠════════════════════════════════════════╣${NC}"
echo -e "${GREEN}║ Backend:  http://localhost:5000       ║${NC}"
echo -e "${GREEN}║ Frontend: http://localhost:3000       ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop both servers${NC}"
echo ""

npm start

# Cleanup on exit
kill $BACKEND_PID
