@echo off
echo ╔════════════════════════════════════════╗
echo ║   E-Commerce Platform Quick Start     ║
echo ╚════════════════════════════════════════╝
echo.

:: Backend setup
echo Starting Backend Server...
cd backend

if not exist ".env" (
    echo Creating .env file...
    (
        echo MONGO_URI=mongodb://localhost:27017/ecommerce
        echo JWT_SECRET=your_secret_key_here_change_in_production
        echo PORT=5000
        echo NODE_ENV=development
    ) > .env
    echo ✓ Created .env file
)

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
)

echo ✓ Backend ready
start /B node server.js
cd ..

timeout /t 2 /nobreak > nul

:: Frontend setup
echo Starting Frontend Server...
cd frontend

if not exist ".env" (
    echo Creating frontend .env file...
    echo REACT_APP_API_URL=http://localhost:5000/api > .env
    echo ✓ Created frontend .env file
)

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)

echo ✓ Frontend ready
echo.
echo ╔════════════════════════════════════════╗
echo ║         Servers Starting...            ║
echo ╠════════════════════════════════════════╣
echo ║ Backend:  http://localhost:5000       ║
echo ║ Frontend: http://localhost:3000       ║
echo ╚════════════════════════════════════════╝
echo.
echo Press Ctrl+C to stop servers
echo.

npm start
