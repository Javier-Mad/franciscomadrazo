#!/usr/bin/env bash
# Wrapper para cron – carga credenciales y ejecuta la búsqueda vacacional
# Cron cada 3 días a las 9:00am:
#   0 9 */3 * * /home/user/franciscomadrazo/vacation-search/run_busqueda.sh

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
CREDS_FILE="$SCRIPT_DIR/.env_creds"
LOG_FILE="$SCRIPT_DIR/cron.log"

# Cargar credenciales si existe el archivo
if [ -f "$CREDS_FILE" ]; then
    source "$CREDS_FILE"
else
    echo "[$(date)] ERROR: Archivo de credenciales no encontrado: $CREDS_FILE" >> "$LOG_FILE"
    exit 1
fi

echo "[$(date)] Ejecutando búsqueda..." >> "$LOG_FILE"
python3 "$SCRIPT_DIR/busqueda_vacaciones.py" >> "$LOG_FILE" 2>&1
echo "[$(date)] Búsqueda finalizada (exit: $?)" >> "$LOG_FILE"
