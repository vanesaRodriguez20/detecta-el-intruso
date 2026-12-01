@echo off
title Detecta el Intruso - Servidor Local
echo Iniciando Detecta el Intruso en http://localhost:8080 ...
start "" "http://localhost:8080"
python -m http.server 8080 || py -m http.server 8080 || npx --yes serve -l 8080
pause
