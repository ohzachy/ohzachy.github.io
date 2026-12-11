@echo off
cd /d "%~dp0"
title Portfolyo Sunucusu
echo ============================================
echo   Portfolyo sunucusu baslatiliyor...
echo   Adres: http://localhost:8000
echo   Durdurmak icin: Ctrl + C
echo ============================================
echo.
start "" powershell -NoProfile -Command "Start-Sleep 2; Start-Process 'http://localhost:8000'"
python -m http.server 8000 --bind 127.0.0.1
echo.
echo Sunucu durduruldu.
pause
