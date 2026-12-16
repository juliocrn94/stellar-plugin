# Navegador: por qué el portal bloquea y las dos opciones

## El problema
El PUR de CONDUSEF tiene un firewall (Barracuda) que, en el **primer acceso**, bloquea al navegador automatizado
porque se anuncia como `HeadlessChrome` (un "navegador robot"). El bloqueo llega incluso desde una IP residencial
mexicana correcta, así que **no es la IP ni el comportamiento: es la huella de navegador oculto**.
Mensaje típico: "Web Page Blocked! … Attack ID …".

## Opción A — Chrome real de la persona (recomendada)
Conduce el Google Chrome normal de la computadora, con ventana visible y un perfil propio por cliente que recuerda la
sesión. No falsea nada: es un navegador real, por eso el firewall no lo trata como robot. Es lo más estable y lo más
legítimo (automatización autorizada de la cuenta del cliente).

Activar:
```
/stellar:navegador real          # y reiniciar Claude Code (o /reload-plugins --force)
/stellar:revisar                 # la línea "Navegador" debe decir: Chrome real de la persona (visible)
```
Equivale a `STELLAR_NAVEGADOR=real` o `~/.stellar/config.json` → `{"navegador":"real"}`.
Si Chrome está en otra ruta: `STELLAR_CHROME_PATH`.

Contras: se ve la ventana trabajando; conviene una máquina dedicada para uso rutinario.

## Opción B — oculto con stealth (en evaluación)
Navegador oculto pero endurecido para no ser detectado, según las mejores prácticas 2026
(Camoufox para headless, nodriver como alternativa). Sirve para operar en segundo plano, sin ventana.
Antes de integrarlo hay que medir cuál pasa el firewall de forma estable: ver [../lab/README.md](../lab/README.md).

## Cómo decidir
1. Corre el lab (`lab/README.md`) en la máquina del empleado: compara `real`, `camoufox` y `nodriver`.
2. Si `real` pasa → usa la Opción A (lo más simple).
3. Si además quieres operar en segundo plano → integramos el motor de la Opción B que haya pasado de forma estable.

## Para uso rutinario en el backend
El navegador debe quedarse en una máquina con **IP residencial mexicana** (la del empleado o una mini-PC en la oficina):
una nube normal sale con IP de datacenter, que el firewall sí bloquea. El backend orquesta (encola "corre cliente X,
periodo Y") y la máquina ejecuta y sube acuses + logs. Así corre solo, de forma rutinaria, sin perder la IP correcta.
