---
name: <nombre-operacion>
description: <qué hace, en una frase>. Uso: /stellar:<nombre-operacion> <cliente>
argument-hint: "<cliente> [<datos>]"
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__browser, mcp__plugin_stellar_stellar__clientes
---

Cliente y datos: $ARGUMENTS

## Antes de empezar
- Si no viene cliente, llama a `clientes` y pregunta cuál.
- Todas las llamadas a `browser` llevan `client` = el cliente indicado.

## Pasos  (escritos a partir de los videos)
1. `["open", "<URL>"]`. Si no carga, reintenta hasta 3 veces con `["wait", "3000"]` entre intentos.
2. Si aparece el login: `["auth", "login", "<cliente>"]`.
3. `["snapshot", "-i"]` para ubicar los elementos; usa los refs @eN.
4. …

## Verificación (obligatoria)
- Después de la operación, confirma en la página que quedó hecha (<qué debe verse>).
- Si falla: `["screenshot", "<cliente>-<operacion>-error.png"]`, reintenta desde el paso que falló una vez, y si vuelve a fallar detente.

## Reporte final
Una línea: ✓/✗, cliente, qué se hizo, y la ruta de la captura si hubo error.
