#!/usr/bin/env python3
"""
Búsqueda automática de paquetes vacacionales
Destinos: Isla Mujeres, Norte de Cancún, Los Cabos, San José del Cabo
Salida: Durango (DGO) o Torreón (TRC)
Presupuesto: máx 40,000 MXN
"""

import subprocess
import smtplib
import os
import sys
from datetime import datetime
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

# ─── Configuración ────────────────────────────────────────────────────────────
RECIPIENT_EMAIL = "javixfever@gmail.com"
SENDER_EMAIL    = "javixfever@gmail.com"
GMAIL_APP_PASSWORD = os.environ.get("GMAIL_APP_PASSWORD", "")

PROMPT = """Busca paquetes vacacionales con las siguientes características:

**Origen:** Durango (DGO) o Torreón (TRC), México
**Destinos (cualquiera de estos):**
  - Isla Mujeres, Quintana Roo
  - Norte de Cancún (zona hotelera), Quintana Roo
  - Los Cabos, Baja California Sur
  - San José del Cabo, Baja California Sur

**Opciones de fechas (cualquiera):**
  - 29 de junio al 3 de julio de 2026
  - 1 al 5 de julio de 2026
  - 2 al 6 de julio de 2026

**Presupuesto máximo:** 40,000 MXN por persona (o total si es pareja/familia, aclararlo)
**Incluir:** vuelo + hotel (o todo incluido si aplica)
**Aerolíneas desde DGO o TRC:** VivaAerobus, Volaris, Aeromexico, o con escala

Busca en:
- despegar.com
- bestday.com
- viajesfalabella.com.mx
- cheapflights.com.mx
- aeromexico.com, volaris.com, vivaaerobus.com
- booking.com / airbnb para hoteles

Proporciona:
1. Los 5 mejores paquetes encontrados con precio en MXN
2. Para cada opción: aerolínea, fechas exactas, hotel, precio desglosado (vuelo + hotel)
3. URL o dónde reservar cada opción
4. Cuál es la mejor relación calidad-precio
5. Opciones que estén dentro del presupuesto de 40,000 MXN

Fecha de búsqueda: {fecha}
""".format(fecha=datetime.now().strftime("%d/%m/%Y %H:%M"))


def run_claude_search(prompt: str) -> str:
    """Ejecuta búsqueda via claude CLI."""
    try:
        result = subprocess.run(
            ["claude", "-p", prompt],
            capture_output=True,
            text=True,
            timeout=300
        )
        if result.returncode == 0:
            return result.stdout.strip()
        else:
            return f"Error en búsqueda: {result.stderr}"
    except subprocess.TimeoutExpired:
        return "Tiempo de espera agotado al ejecutar la búsqueda."
    except FileNotFoundError:
        return "Error: claude CLI no encontrado. Verifica la instalación."


def send_email(subject: str, body: str) -> bool:
    """Envía el resultado por correo Gmail."""
    if not GMAIL_APP_PASSWORD:
        print("ERROR: Variable GMAIL_APP_PASSWORD no configurada.")
        print("Exporta la variable antes de ejecutar:")
        print('  export GMAIL_APP_PASSWORD="tu_contraseña_de_aplicacion"')
        return False

    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"]    = SENDER_EMAIL
    msg["To"]      = RECIPIENT_EMAIL

    # Versión texto plano
    text_part = MIMEText(body, "plain", "utf-8")

    # Versión HTML básica
    html_body = body.replace("\n", "<br>").replace("**", "<b>").replace("**", "</b>")
    html_part = MIMEText(
        f"<html><body style='font-family:Arial;max-width:800px;margin:auto'>"
        f"<h2>🏖️ Resultados de búsqueda vacacional</h2>"
        f"<p>{html_body}</p>"
        f"<hr><small>Enviado automáticamente el {datetime.now().strftime('%d/%m/%Y %H:%M')}</small>"
        f"</body></html>",
        "html",
        "utf-8"
    )

    msg.attach(text_part)
    msg.attach(html_part)

    try:
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(SENDER_EMAIL, GMAIL_APP_PASSWORD)
            server.sendmail(SENDER_EMAIL, RECIPIENT_EMAIL, msg.as_string())
        print(f"✓ Correo enviado a {RECIPIENT_EMAIL}")
        return True
    except smtplib.SMTPAuthenticationError:
        print("ERROR: Autenticación fallida. Verifica la contraseña de aplicación.")
        return False
    except Exception as e:
        print(f"ERROR al enviar correo: {e}")
        return False


def main():
    print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M')}] Iniciando búsqueda de paquetes vacacionales...")

    results = run_claude_search(PROMPT)

    print("─" * 60)
    print(results)
    print("─" * 60)

    subject = f"🏖️ Paquetes Vacacionales – {datetime.now().strftime('%d/%m/%Y')}"
    sent = send_email(subject, results)

    if not sent:
        # Guardar resultado localmente si el correo falla
        log_file = os.path.join(os.path.dirname(__file__), "resultados.txt")
        with open(log_file, "w", encoding="utf-8") as f:
            f.write(f"Búsqueda: {datetime.now()}\n\n{results}\n")
        print(f"Resultados guardados localmente en: {log_file}")
        sys.exit(1)


if __name__ == "__main__":
    main()
