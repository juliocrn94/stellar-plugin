---
name: navegador
description: Cambia entre el navegador real de la persona (visible, pasa el firewall del portal) y el navegador oculto. Úsalo para la prueba de qué navegador funciona con el PUR.
argument-hint: "[real | oculto]"
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__navegador, mcp__plugin_stellar_stellar__revisar
---

Argumentos: $ARGUMENTS

1. Si no hay argumento, llama a `navegador` sin `modo` y di en qué modo está.
2. Si el argumento es `real` u `oculto`, llama a `navegador` con ese `modo`.
   - `real`: conduce el Chrome de la persona con ventana visible. Es la Opción A: el portal lo ve como un navegador
     normal, no como robot. Requiere tener Google Chrome instalado.
   - `oculto`: el navegador automatizado de fondo (puede ser bloqueado por el firewall del portal).
3. Avísale que debe **reiniciar Claude Code** (o escribir `/reload-plugins --force`) para que el cambio tome efecto,
   y que luego confirme con `/stellar:revisar` (la línea "Navegador" muestra el modo en uso).
