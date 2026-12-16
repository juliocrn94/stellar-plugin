# Registros del PUR (CONDUSEF): pasos observados en los videos

Lo usan `/stellar:ceros` (cliente sin operaciones: todo en ceros / "sin información") y `/stellar:reporte-mensual`
(cliente con operaciones: pide los datos de RECO). Los dos recorren los 8 registros en este orden.

Portal: https://pur.condusef.gob.mx/home/login.php (correo + CIC).
Tras el login aparece el modal "Avisos" (Banco de México y CONDUSEF): ciérralo con "Cerrar".
En la página principal hay una tabla de registros; cada uno tiene un enlace **"Ir al sistema"** que abre el
sistema en una **pestaña nueva** (usa `["tab", "list"]` y `["tab", "<n>"]` para cambiar). Al terminar con un
registro, cierra su pestaña y vuelve a la del PUR.

Convenciones para todos los registros:
- Tras cada clic que cambia la página: `["wait", "2000"]` y luego `["snapshot", "-i"]` (los refs @eN cambian).
- Las confirmaciones "¿Está seguro…?" son diálogos del navegador: `["dialog", "accept"]`.
- Antes de enviar algo, verifica en el snapshot que el periodo mostrado sea el que se pidió.
- **Evidencia de cada registro (obligatoria):** al terminar cada registro, en la pantalla que confirma el resultado
  ("Se guardó…", "Su actualización fue enviada…", la tabla con estado "Correcto", etc.) toma
  `["screenshot", "<AAAA-MM>/<REGISTRO> - resultado.png"]`, y guarda el acuse PDF. Los dos se respaldan solos en soporte.
- Acuses: guárdalos como `<AAAA-MM>/<REGISTRO> - <documento>.pdf` dentro de la carpeta del cliente.
  - Si el acuse se muestra como página (o en una pestaña nueva): cámbiate a esa pestaña y `["pdf", "<ruta>"]`.
  - Si hay un botón o ícono de descarga del PDF: `["download", "@eN", "<ruta>"]`.
- Si un registro falla dos veces: `["screenshot", "<AAAA-MM>/ERROR - <REGISTRO>.png"]`, anótalo y sigue con el siguiente.
  **Nunca repitas un envío** que pudo haberse hecho: primero verifica si ya quedó registrado.

---

## 1. IFIT — Programa de Educación Financiera
1. En el PUR, fila **IFIT** → "Ir al sistema" (pestaña nueva, ifit.condusef.gob.mx).
2. Pestaña del menú **"Programas de Educación Financiera"**.
3. Marca la casilla **"No aplica — Actualmente la institución no ofrece programa de Educación Financiera"** (si ya está marcada, déjala).
4. **Guardar** → diálogo de confirmación → `dialog accept`.
5. Aparece "La información se ha guardado como: No Aplica Programa de Educación Financiera" → **"Generar Acuse del Programa"**.
6. Guarda el acuse: `IFIT - Programa de educacion.pdf`.

## 2. IFIT — Validación de fichas técnicas (productos)
1. En IFIT, menú **"Administración de productos y servicios"** → validación de fichas.
2. Se listan las fichas (p. ej. CRÉDITO SIMPLE con su número RECA). Confirma la validación.
3. **"Acuse de Validación de Todas las Fichas Técnicas"** → guarda: `IFIT - Validacion fichas tecnicas.pdf`.

## 3. RECO — Cartera de crédito y número de contratos (requiere datos; en ceros, todo en 0)
1. En el PUR, fila **RECO** → "Ir al sistema" (registros.condusef.gob.mx/reco). Cierra el modal de bienvenida.
2. Menú **"Cartera de Crédito" → "Nueva cartera"**.
3. Llena: **Periodo a reportar**, **Tipo de crédito**, **Subtipo**, **Moneda**, **Monto de cartera vigente**,
   **Monto de cartera vencida**, **Número de contratos celebrados en el periodo**, **Número de contratos vigentes**.
   Ejemplo del video: Noviembre · Crédito Simple · Empresarial · Pesos · 12000000 · 0 · 0 · 1.
   **Cliente sin operaciones (ceros):** si el formulario ofrece una opción tipo "sin cartera / sin operaciones", úsala;
   si no, montos y contratos en 0, con el tipo, subtipo y moneda que ya tenga registrados el cliente (o los del mes anterior
   en el Comprobante). Anota en observaciones cuál de las dos formas usaste.
4. **Guardar Datos** → espera a que termine la carga → "Se ingresó correctamente el periodo: <mes>" → **Finalizar**.
5. Menú **"Cartera de Crédito" → "Comprobante"**: año y periodo → **Buscar** → **Imprimir Periodo** → guarda: `RECO - Reporte de cartera.pdf`.

## 4. REDECO — Despachos de cobranza
1. En el PUR, fila **REDECO** → "Ir al sistema" (eduweb.condusef.gob.mx/redeco).
2. Menú **"Despachos de Cobranza" → actualización**: elige **"No tengo Despachos de Cobranza"** (salvo que te digan otra cosa)
   → **"Enviar información a la CONDUSEF"** → `dialog accept` → "Su actualización fue enviada a la CONDUSEF".
3. Guarda el acuse: `REDECO - Despachos de cobranza.pdf`.
4. **Aviso**: menú "Despachos de Cobranza" → **Aviso** → selecciona la opción con el logo → **"Generar aviso sin despachos"** →
   guarda: `REDECO - Aviso cobranza.pdf`.

## 5. REDECO — Informe de quejas
1. Menú **"Informe de Quejas" → "Cierre del Informe de Quejas"**.
2. Revisa la tabla "Información Recibida (API)": si Total = 0, **"Presentar Informe en Ceros"**.
   Si Total > 0, **detente**: eso no es un informe en ceros; repórtalo a la persona.
3. Guarda el acuse: `REDECO - Informe de quejas.pdf`.

## 6. REUNE — Validación mensual de datos de la UNE
1. En el PUR, fila **REUNE** → "Ir al sistema". Pantalla "Avisos importantes" → **"He Leído"**.
2. "Validación mensual datos de UNE, correspondiente a: <MES - AÑO>": verifica el mes → **"ACEPTA VALIDACIÓN"**.
3. Guarda el acuse de recibo: `REUNE - Validacion datos UNE.pdf`.

## 7. REUS — Usuarios que no quieren ser molestados
1. En el PUR, fila **REUS** → "Ir al sistema" (registros.condusef.gob.mx/reus).
2. Para cada reporte del periodo:
   - **Reporte Quincenal de Usuarios que no Quieren ser Molestados (Art. 158)**: marca **"Sin información para reportar"** → **Guardar**.
     Son dos quincenas por mes (p. ej. 2026-11-1 y 2026-11-2): revisa en la tabla cuáles ya están "Correcto".
   - **Reporte Mensual de Medios Publicitarios (Art. 160)**: "Sin información para reportar" → Guardar.
   - **Reporte Mensual de Actividades Publicitarias (Art. 161)**: "Sin información para reportar" → Guardar.
3. En cada tabla, el botón verde de descarga baja el acuse:
   `REUS - Art. 158 quincenal.pdf`, `REUS - Art. 158 mensual.pdf` (si aplica), `REUS - Art. 160.pdf`, `REUS - Art. 161.pdf`.

## 8. SIPRES — Validación mensual de datos (+ reporte del SIC)
1. En el PUR, fila **SIPRES** → "Ir al sistema" (webapps.condusef.gob.mx/SIPRES).
2. Ícono **"Validación mensual de datos"** (barra de íconos arriba a la derecha).
3. Marca las 6 casillas (datos generales, oficios, domicilios, escrituras, funcionarios, logotipo) → guardar →
   `dialog accept` ("¿Está seguro de que los datos son correctos?").
4. Guarda el acuse: `SIPRES - Validacion mensual.pdf`.
5. **SIC**: en "Datos de contrato con SIC" → actualizar; en la fila de la SIC contratada (p. ej. Círculo de Crédito),
   sube el **acuse de reporte del SIC del mes** con `["upload", "@eN", "<AAAA-MM>/<archivo SIC>.pdf"]` → **GUARDAR** →
   "Actualización exitosa". Ese PDF lo debe dejar la persona en la carpeta del cliente (`carpeta_cliente`);
   si no está, **no inventes otro archivo**: marca este paso como pendiente.
