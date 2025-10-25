# Script de PowerShell para iniciar Agrovicamp en puerto 3000

Write-Host "🚀 Iniciando Agrovicamp en puerto 3000..." -ForegroundColor Green

# Verificar si el puerto 3000 está en uso
$portInUse = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue

if ($portInUse) {
    Write-Host "⚠️  Puerto 3000 en uso, liberando..." -ForegroundColor Yellow
    
    # Encontrar y terminar procesos en el puerto 3000
    $processes = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess
    
    foreach ($pid in $processes) {
        if ($pid -and $pid -ne 0) {
            try {
                Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
                Write-Host "✅ Proceso $pid terminado" -ForegroundColor Green
            } catch {
                Write-Host "⚠️  No se pudo terminar proceso $pid" -ForegroundColor Yellow
            }
        }
    }
    
    # Esperar un momento
    Start-Sleep -Seconds 2
}

Write-Host "🔄 Iniciando servidor de desarrollo..." -ForegroundColor Blue

# Iniciar el servidor
try {
    npm run dev
} catch {
    Write-Host "❌ Error al iniciar el servidor: $_" -ForegroundColor Red
    Write-Host "💡 Intenta ejecutar: npm run dev" -ForegroundColor Yellow
}
