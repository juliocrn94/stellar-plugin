---
name: revisar
description: Revisa que Stellar esté listo en esta computadora (Node, navegador, portal, clientes, envío a soporte) y explica cómo arreglar lo que falte. Úsalo cuando algo no funcione.
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__revisar, mcp__plugin_stellar_stellar__perfil
---

1. Llama a `revisar` y muestra el resultado tal cual (es una lista con ✓ y ✗).
2. Si "Tu nombre" sale ✗, pregunta: "¿Cómo te llamas? (y tu correo, si quieres)" y guárdalo con `perfil`.
3. Para cada ✗ restante, di en una frase qué hacer, en este orden de prioridad: Node → navegador → carpeta → portal → clientes.
   Si el arreglo es "/stellar:setup", ofrécelo como siguiente paso.
4. Si todo está ✓: "Todo listo. Para presentar: /stellar:ceros <cliente> o /stellar:reporte-mensual <cliente>".
