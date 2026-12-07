@echo off
title MAHAL PRIME - Local Development Server
echo ============================================================================
echo   MAHAL PRIME - Student Accommodation Marketplace (Medan, Indonesia)
echo   "Find Your Place. Feel at Home."
echo ============================================================================
echo.
echo [1/2] Menyiapkan Node.js environment...
set "PATH=%PATH%;C:\Users\HP 840 G2\nodejs\node-v20.18.0-win-x64"
cd /d "C:\Users\HP 840 G2\Documents\MAHAL PRIME"

echo [2/2] Menjalankan server lokal di http://localhost:3000 ...
echo       Browser Anda akan terbuka secara otomatis dalam beberapa detik.
echo       Jangan tutup jendela ini selama Anda sedang mencoba website.
echo.
start "" "http://localhost:3000"
call "C:\Users\HP 840 G2\nodejs\node-v20.18.0-win-x64\npm.cmd" run dev
pause
