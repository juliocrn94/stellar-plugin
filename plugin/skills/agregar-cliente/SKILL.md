---
name: agregar-cliente
description: Guarda las credenciales del PUR para un cliente nuevo. La contraseña (CIC) se escribe en una ventana del sistema, nunca en el chat.
argument-hint: "<cliente> <correo>"
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__agregar_cliente, mcp__plugin_stellar_stellar__clientes, mcp__plugin_stellar_stellar__browser
---

Argumentos: $ARGUMENTS (nombre corto del cliente y correo de acceso al PUR).

1. El nombre corto va en minúsculas con guiones (p. ej. "Modelo Arima" → `modelo-arima`). Si no cumple, propón uno y confirma.
2. **Nunca pidas la contraseña o el CIC en el chat.** Si la persona lo pega aquí, dile que no hacía falta y que lo cambie si le preocupa.
3. Avisa: "Se va a abrir una ventana para escribir el CIC". Llama a `agregar_cliente` con `cliente` y `usuario` (el correo).
4. Confirma con `clientes` que aparece.
5. Prueba el acceso: `browser` con `["open", "https://pur.condusef.gob.mx/home/login.php"]`, luego `["auth", "login", "<cliente>"]`,
   `["wait", "3000"]` y `["snapshot"]`. Reporta si entró (se ve "Estimado apoderado" o el nombre de la institución).
