---
name: setup
description: Prepara esta computadora (Windows o Mac) para usar Stellar. Instala lo que falte, registra tu nombre y revisa que todo funcione. Usar la primera vez o si algo falla.
disable-model-invocation: true
allowed-tools: Bash(node --version), Bash(npm --version), Bash(npm install -g agent-browser), Bash(npm install -g agent-browser@latest), Bash(agent-browser install), Bash(agent-browser doctor), Bash(agent-browser doctor --fix), Bash(agent-browser --version), mcp__plugin_stellar_stellar__revisar, mcp__plugin_stellar_stellar__perfil, mcp__plugin_stellar_stellar__clientes
---

Guía a la persona con calma: habla simple, un paso a la vez, y di qué está pasando mientras algo tarda.
Empieza con: "Voy a preparar tu computadora para Stellar. Toma unos 5 minutos."

1. **Node.js**: `node --version`. Si no existe o es menor a 22, detente y explica:
   - Windows: entrar a https://nodejs.org, botón **LTS**, abrir el `.msi` y dar Siguiente en todo.
   - Mac: entrar a https://nodejs.org, botón **LTS**, abrir el `.pkg` y dar Continuar en todo.
   - Después: **cerrar y volver a abrir Claude Code** y correr `/stellar:setup` de nuevo.
2. **Navegador automatizado**: `agent-browser --version`. Si no existe, avisa "Instalando el navegador automatizado (2–5 minutos)…"
   y corre `npm install -g agent-browser`, luego `agent-browser install`.
   - Error `EACCES` en Mac: pide correr en Terminal `sudo npm install -g agent-browser` (pedirá la contraseña de la Mac) y volver.
   - Windows, "no se reconoce": cerrar y abrir Claude Code y correr `/stellar:setup` otra vez.
3. Si `agent-browser doctor` muestra fallas, corre `agent-browser doctor --fix` una vez.
4. **Tu nombre**: pregunta "¿Cómo te llamas? (y tu correo de trabajo, opcional)" y guárdalo con `perfil`.
   Explica: "Así soporte sabe quién corrió cada reporte si hay que revisar algo."
5. Llama a `revisar` y muestra la lista. Si la herramienta no existe, el plugin no cargó: pide reiniciar Claude Code y
   volver a correr `/stellar:setup`.
6. Cierra según el resultado:
   - Sin clientes: "Siguiente: /stellar:agregar-cliente <cliente> <correo> (o /stellar:importar-clientes para varios)."
   - Con clientes: "Listo. Para presentar: /stellar:ceros <cliente> o /stellar:reporte-mensual <cliente>."
   - Agrega siempre: "Si te pierdes, escribe /stellar:ayuda."
