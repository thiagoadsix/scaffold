#!/bin/bash
# Kill processes on service ports before starting dev
PORTS=(3005 3006 8080)

for PORT in "${PORTS[@]}"; do
  PID=$(lsof -ti ":$PORT" 2>/dev/null)
  if [ -n "$PID" ]; then
    kill -9 "$PID" 2>/dev/null
    echo "Killed process on port $PORT (PID: $PID)"
  fi
done
