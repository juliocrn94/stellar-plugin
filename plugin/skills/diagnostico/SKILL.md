---
name: diagnostico
description: Genera un archivo de diagnóstico (sin contraseñas) para enviarlo a soporte cuando algo falla. Uso: /stellar:diagnostico [días]
argument-hint: "[días, default 14]"
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__diagnostico, mcp__plugin_stellar_stellar__clientes
---

Argumentos: $ARGUMENTS

1. Llama a `diagnostico` (con `dias` si se indicó un número).
2. Dile a la persona la ruta del archivo y que lo envíe a soporte junto con una frase de qué estaba haciendo y qué vio.
   Si quiere, que agregue las capturas `ERROR - *.png` de la carpeta del cliente.
3. Aclara que el archivo no contiene contraseñas, pero sí nombres de clientes y montos capturados: que lo comparta solo con soporte.
