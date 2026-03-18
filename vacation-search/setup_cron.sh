#!/usr/bin/env bash
# Instala el cron job para busqueda vacacional cada 3 días a las 9am
# Ejecutar UNA VEZ: bash setup_cron.sh

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
CRON_ENTRY="0 9 */3 * * $SCRIPT_DIR/run_busqueda.sh"

echo "=== Setup: Búsqueda Vacacional Automática ==="

# 1. Verificar contraseña de aplicación
if grep -q "REEMPLAZA_CON_TU_APP_PASSWORD" "$SCRIPT_DIR/.env_creds"; then
    echo ""
    echo "⚠  PASO REQUERIDO: Configura tu contraseña de aplicación Gmail"
    echo "   1. Ve a: https://myaccount.google.com/apppasswords"
    echo "   2. Crea una contraseña para 'Búsqueda Vacacional'"
    echo "   3. Edita el archivo: $SCRIPT_DIR/.env_creds"
    echo "   4. Reemplaza REEMPLAZA_CON_TU_APP_PASSWORD con la contraseña generada"
    echo "   5. Vuelve a ejecutar este script"
    echo ""
    exit 1
fi

# 2. Instalar cron job (evitar duplicados)
if crontab -l 2>/dev/null | grep -q "run_busqueda.sh"; then
    echo "✓ Cron job ya instalado."
else
    (crontab -l 2>/dev/null; echo "# Búsqueda paquetes vacacionales cada 3 días a las 9am"; echo "$CRON_ENTRY") | crontab -
    echo "✓ Cron job instalado: cada 3 días a las 9:00am"
fi

# 3. Prueba de ejecución
echo ""
echo "¿Deseas ejecutar una búsqueda ahora? [s/N]"
read -r REPLY
if [[ "$REPLY" =~ ^[Ss]$ ]]; then
    source "$SCRIPT_DIR/.env_creds"
    python3 "$SCRIPT_DIR/busqueda_vacaciones.py"
fi

echo ""
echo "=== Listo ==="
echo "Próxima ejecución automática: cada 3 días a las 9:00am"
echo "Log de ejecuciones: $SCRIPT_DIR/cron.log"
