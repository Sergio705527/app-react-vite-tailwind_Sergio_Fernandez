#!/bin/bash

if ($args.Length -eq 0) {
    Write-Host "ERROR: Es necesario etiquetar el commit." -BackgroundColor Red
} else {
    git add .
    git commit -m $args[0]
    git push
    Write-Host "Cambios subidos al repositorio Github de los estilos y tipos de letras." -BackgroundColor Green
}