@echo off
echo ============================================================
echo   STARTING WASTE2WEALTH 4.0 ENTERPRISE SYSTEM
echo ============================================================
echo [1/2] Starting FastAPI Backend on port 8000...
start "WASTE2WEALTH 4.0 Backend" cmd /k "python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload"

echo [2/2] Starting React + Vite Frontend on port 5173...
start "WASTE2WEALTH 4.0 Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ============================================================
echo   SERVERS LAUNCHED SUCCESSFULLY!
echo ============================================================
echo   Backend API:   http://127.0.0.1:8000
echo   API Docs:      http://127.0.0.1:8000/docs
echo   Web Platform:  http://localhost:5173
echo ============================================================
echo Opening browser in 3 seconds...
timeout /t 3 >nul
start http://localhost:5173
