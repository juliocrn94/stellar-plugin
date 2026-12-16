---
name: importar-clientes
description: Carga varios clientes a la vez desde una plantilla CSV (cliente, correo, CIC). Uso: /stellar:importar-clientes
disable-model-invocation: true
allowed-tools: mcp__plugin_stellar_stellar__importar_clientes, mcp__plugin_stellar_stellar__clientes
---

1. Llama a `importar_clientes`.
   - Si responde que **creó la plantilla**: dile a la persona que se abrió (o que la abra en Excel desde la ruta indicada),
     que llene una fila por cliente, la **guarde como CSV** con el mismo nombre y vuelva a correr `/stellar:importar-clientes`.
     Termina ahí.
   - Si **importó**: muestra quiénes quedaron guardados y cuáles tuvieron problemas, con el motivo.
2. Nunca leas, abras ni muestres `clientes.csv`: tiene contraseñas. No uses ninguna otra herramienta sobre ese archivo.
3. Si la columna `cic` quedó vacía, se abrirá una ventana por cliente para escribirlo: avisa a la persona antes.
4. Al final llama a `clientes` y muestra la lista.
