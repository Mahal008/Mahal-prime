@echo off
title Mahal Prime - Local Server
cd /d "%~dp0"
set NODE_OPTIONS=--max-old-space-size=1536
echo ========================================================
echo   MAHAL PRIME - Starting Local Server on Port 3000...
echo   Also opening Instant Direct View (index.html)...
echo ========================================================
start "" "%~dp0index.html"
node "node_modules\next\dist\bin\next" dev --turbo -p 3000
pause
