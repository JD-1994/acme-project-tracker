#!/bin/bash

echo "Starting ACME Project Tracker..."

echo "Starting FastAPI backend..."
cd backend
source venv/bin/activate
uvicorn main:app --reload &
BACKEND_PID=$!

cd ..

echo "Starting React frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "Backend running at: http://localhost:8000"
echo "Swagger docs:        http://localhost:8000/docs"
echo "Frontend running at: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers."

trap "kill $BACKEND_PID $FRONTEND_PID" EXIT

wait