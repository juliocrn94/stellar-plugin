---
name: reporte-mensual
description: Presenta el reporte mensual de un cliente CON operaciones en el PUR de CONDUSEF (IFIT, RECO con cifras, REDECO, REUNE, REUS, SIPRES) y guarda acuses y capturas. Para clientes sin operaciones usa /stellar:ceros. Uso: /stellar:reporte-mensual <cliente> [mes]
argument-hint: "<cliente> [mes, p. ej. noviembre-2026]"
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__browser, mcp__plugin_stellar_stellar__clientes, mcp__plugin_stellar_stellar__carpeta_cliente, mcp__plugin_stellar_stellar__registrar_corrida, Read
---

Argumentos: $ARGUMENTS

## Antes de empezar
1. Cliente: primer argumento (si falta o no aparece en `clientes`, muestra la lista y pregunta).
   Periodo: el indicado o **el mes anterior** al de hoy, como `AAAA-MM`.
2. Lee `registros.md` (en esta carpeta) completo.
3. Pide en **un solo mensaje** lo que no se puede adivinar (si no vino en los argumentos):
   - **RECO**: tipo y subtipo de crédito, moneda, monto de cartera vigente, monto vencido, contratos celebrados en el mes, contratos vigentes.
   - Confirma: ¿sin despachos de cobranza?, ¿sin quejas?, ¿sin información para REUS? (lo normal). Si alguno no lo es,
     ese registro se detiene y lo marcas ⏸ para que lo haga una persona.
4. `carpeta_cliente`: revisa si está el PDF del reporte del SIC del periodo (para SIPRES). Si no, avisa que ese paso quedará ⏸.

## Reglas para presentar
- **Presentar no se puede deshacer.** Antes del primer envío muestra un resumen (cliente, periodo, registros y, en RECO,
  los valores que vas a capturar) y pide **una** confirmación ("¿Presento?"). Con ese sí, recorre todo sin volver a preguntar,
  salvo que algo no coincida (un total de quejas distinto de 0, un periodo distinto, despachos registrados).
- Login: `["open", "https://pur.condusef.gob.mx/home/login.php"]` → `["auth", "login", "<cliente>"]` → `["wait", "3000"]` →
  verifica que entraste ("Estimado apoderado" o el nombre de la institución) y cierra el modal "Avisos".
  Si el login falla por credenciales (`[error: login_fallido]`), **no reintentes**: detente y pide revisar el CIC.
- Recorre `registros.md` del 1 al 8. Por cada uno: primero revisa si **ya estaba presentado** este periodo (si sí, solo toma
  la captura y baja el acuse); luego hazlo, toma `"<AAAA-MM>/<REGISTRO> - resultado.png"` y guarda el acuse.
- Cuando una respuesta traiga `[error: <tipo>]`, sigue la sugerencia que viene con ella. El error y su captura **ya se envían solos a soporte**: no le pidas a la persona correr ningún comando de diagnóstico. Un registro que falle 2 veces se marca ✗,
  y sigues con el siguiente (la captura del error ya se tomó y se envió sola). Si el error es `portal_bloqueo`, **detente del todo**: no sirve seguir y puede bloquear la IP del cliente.
- Si la sesión expira, vuelve a hacer login y retoma donde ibas, verificando antes qué ya quedó.

## Al terminar (obligatorio, también si falló)
1. `carpeta_cliente`: confirma qué PDFs y capturas quedaron del periodo.
2. `registrar_corrida` con `cliente`, `operacion`, `periodo` y un paso por registro (`ok`, `pendiente`, `fallo` u `omitido`,
   con `nota` si no fue `ok`). En `observaciones` anota **todo** lo que no coincidió con `registros.md`: botones con otro
   nombre, pasos o modales extra, mensajes del portal, cuántos reintentos, qué tardó más. Eso sirve para mejorar esta skill.
3. Reporte final: tabla `| Registro | Estado | Acuse | Captura |` con ✓, ⏸ (y por qué) o ✗, y la ruta de la carpeta del periodo.
