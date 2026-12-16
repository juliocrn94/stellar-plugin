---
name: ayuda
description: Muestra qué puede hacer Stellar y cuál es tu siguiente paso según cómo está tu computadora.
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__clientes
---

1. Intenta llamar a `clientes`.
   - Si la herramienta no existe o falla: el siguiente paso es `/stellar:setup`.
   - Si no hay clientes: el siguiente paso es `/stellar:agregar-cliente <cliente> <correo>` o `/stellar:importar-clientes`.
   - Si hay clientes: el siguiente paso es presentar.
2. Muestra esta guía corta (en este formato) y marca con 👉 el siguiente paso:

| Para… | Escribe |
|---|---|
| Configuración guiada completa (primera vez) | `/stellar:bienvenida` |
| Preparar la computadora | `/stellar:setup` |
| Revisar que todo funcione | `/stellar:revisar` |
| Agregar un cliente | `/stellar:agregar-cliente <cliente> <correo>` |
| Agregar varios clientes con Excel | `/stellar:importar-clientes` |
| Ver clientes cargados | `/stellar:clientes` |
| Reporte de un cliente **sin operaciones** | `/stellar:ceros <cliente> [mes]` |
| Reporte de un cliente **con operaciones** | `/stellar:reporte-mensual <cliente> [mes]` |
| Guardar un archivo de diagnóstico (los errores ya se envían solos) | `/stellar:diagnostico` |

3. Recuerda: el CIC nunca se escribe en el chat; se pide en una ventana aparte.
