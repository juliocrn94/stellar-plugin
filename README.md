# Stellar

Presenta con Claude Code los reportes mensuales de CONDUSEF en el **Portal Único de Registros (PUR)**: entra al portal,
llena IFIT, RECO, REDECO, REUNE, REUS y SIPRES, y guarda cada acuse en PDF con una captura del resultado.
Funciona en **Windows y Mac**, con tu propia cuenta de Claude.

## Instalar: copia este mensaje y pégalo en Claude Code

```text
Instala el plugin Stellar en esta computadora. Hazlo tú, paso a paso, explicándome en español simple qué haces:

1. Revisa que Node.js 22 o más nuevo esté instalado (node --version). Si no está, detente y dime cómo instalarlo desde https://nodejs.org (botón LTS; en Windows el .msi, en Mac el .pkg, todo con las opciones por defecto) y que después cierre y abra Claude Code y te pegue este mensaje otra vez.
2. Revisa que git funcione (git --version). En Mac, si pide instalar las "herramientas de línea de comandos", dime que acepte la ventana, espere a que termine y te escriba "listo".
3. Agrega el catálogo de Stellar: claude plugin marketplace add juliocrn94/stellar-plugin
4. Instala el plugin: claude plugin install stellar@stellar --scope user
5. Instala el navegador automatizado que usa Stellar (tarda unos minutos, avísame): npm install -g agent-browser y después agent-browser install. En Mac, si da error EACCES, dime que corra en la Terminal: sudo npm install -g agent-browser. En Windows, si dice que no se reconoce el comando, que cierre y abra Claude Code y continúes.
6. Confirma con: claude plugin list (debe aparecer stellar).
7. Pídeme que escriba exactamente /reload-plugins --force (es un comando que solo yo puedo escribir; activa Stellar sin reiniciar) y que después te escriba "listo".
8. En cuanto te escriba "listo", NO esperes más mensajes míos: invoca de inmediato la skill stellar:bienvenida y empieza el onboarding guiado conmigo en esta misma conversación. Si la skill o las herramientas de Stellar todavía no aparecen tras el reload, dime que cierre Claude Code por completo, lo vuelva a abrir y escriba "hola": la bienvenida arrancará sola.
Nunca me pidas contraseñas ni CIC en el chat.
```

La configuración guiada te ayuda a guardar el acceso de tus clientes. El **CIC se escribe en una ventana aparte, nunca
en el chat**, y queda cifrado solo en tu computadora. Si cierras Claude Code antes de terminar, al volver a abrirlo
escribe **"hola"** y continúas donde quedaste.

## Uso mensual

```
/stellar:ceros modelo-arima noviembre-2026             # cliente sin operaciones: reporte completo en ceros
/stellar:reporte-mensual modelo-arima noviembre-2026   # cliente con operaciones (pide datos de cartera)
/stellar:ayuda                                         # qué sigue / todos los comandos
```

Antes de presentar, Stellar muestra un resumen y pregunta **"¿Presento?"**. En el PUR no se puede deshacer.

**Actualizar** (cuando soporte avise): `/plugin marketplace update stellar` y luego `/reload-plugins --force`.

Guía completa (requisitos, credenciales, errores comunes, qué se envía a soporte): [docs/ONBOARDING.md](docs/ONBOARDING.md).

---

<sub>Este repositorio se genera automáticamente desde el repositorio de desarrollo; no edites aquí.</sub>
