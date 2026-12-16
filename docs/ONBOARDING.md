# Stellar: guía para el equipo

Stellar presenta en el **Portal Único de Registros (PUR) de CONDUSEF** el reporte mensual de cada cliente: entra al
portal, llena IFIT, RECO, REDECO, REUNE, REUS y SIPRES, guarda cada acuse en PDF con una captura del resultado y te
dice qué quedó y qué no. Trabaja dentro de **Claude Code** con tu propia cuenta de Claude. El navegador corre
**oculto**: no vas a ver ventanas abriéndose.

> **¿Te perdiste?** Escribe `/stellar:ayuda` en Claude Code y te dice tu siguiente paso.

---

## Empieza aquí: 4 pasos (unos 15 minutos, una sola vez)

### Paso 1 · Instala lo necesario

| | Windows 10/11 | Mac |
|---|---|---|
| **Claude Code** | Descárgalo de https://claude.com/claude-code e inicia sesión con tu cuenta de Claude (Pro, Max o Team) | igual |
| **Node.js** | https://nodejs.org → botón verde **LTS** → abre el `.msi` → *Siguiente* en todo | https://nodejs.org → **LTS** → abre el `.pkg` → *Continuar* en todo |

Después de instalar Node, **cierra Claude Code por completo y vuelve a abrirlo**.

### Paso 2 · Instala Stellar

**Lo más fácil:** copia el mensaje de instalación que está hasta arriba del README del repositorio
(https://github.com/juliocrn94/stellar-plugin) y pégalo en Claude Code. Claude lo instala todo y te dice cuándo reiniciar.

O a mano, escribe estas dos líneas en Claude Code, una a la vez:

```
/plugin marketplace add juliocrn94/stellar-plugin
/plugin install stellar@stellar
```

Cierra y vuelve a abrir Claude Code. Verás un mensaje de bienvenida de Stellar: **escribe "hola"** y te guía
por los pasos 3 y 4 (preparar la computadora y cargar tus clientes). También puedes empezarlo con `/stellar:bienvenida`.

<details>
<summary>¿Sin internet hacia GitHub? Instalación con archivo .zip</summary>

1. Pide a soporte el archivo `stellar-plugin.zip` y descomprímelo (por ejemplo en `Documentos\stellar`).
2. En Claude Code: `/plugin marketplace add C:\Users\<tu usuario>\Documents\stellar` (Mac: `/plugin marketplace add ~/Documents/stellar`).
3. `/plugin install stellar@stellar` y reinicia Claude Code.
4. Para actualizar, soporte te manda un zip nuevo: reemplaza la carpeta y corre `/plugin marketplace update stellar`.
</details>

### Paso 3 · Prepara tu computadora

```
/stellar:setup
```
Instala el navegador automatizado, te pregunta tu nombre y revisa que todo funcione. Al final ves una lista con ✓ y ✗,
y cada ✗ trae qué hacer.

### Paso 4 · Carga tus clientes

Cada cliente entra al PUR con su **correo** y su **CIC**. **El CIC nunca se escribe en el chat de Claude.**

**Uno por uno:**
```
/stellar:agregar-cliente modelo-arima contacto@cliente.com
```
Se abre una **ventana del sistema** que pide el CIC: escríbelo ahí y dale *Guardar*. Stellar prueba que el login funcione.

**Varios a la vez, con Excel:**
1. `/stellar:importar-clientes`: crea la plantilla `clientes.csv` y la abre en Excel.
2. Llena una fila por cliente:

   | cliente | correo | cic | url_login |
   |---|---|---|---|
   | modelo-arima | contacto@cliente.com | *(CIC, o vacío para que lo pida en ventana)* | *(vacío)* |

   - `cliente`: nombre corto, en minúsculas, sin espacios ni acentos, con guiones (`momentum-paraciclico`).
   - Borra las líneas que empiezan con `#`.
3. *Guardar como* → **CSV**, mismo nombre. Vuelve a correr `/stellar:importar-clientes`.
4. Los clientes guardados se borran del archivo, y si se guardaron todos el archivo se elimina, para que los CIC no queden sueltos.

¡Listo! Ya puedes presentar.

---

## Uso mensual

| Cliente… | Escribe |
|---|---|
| **sin operaciones** en el mes (todo en ceros) | `/stellar:ceros modelo-arima noviembre-2026` |
| **con operaciones** (pide los datos de cartera para RECO) | `/stellar:reporte-mensual modelo-arima noviembre-2026` |

Si no pones el mes, usa el **mes anterior**.

Qué pasa:
1. Te muestra un resumen (cliente, periodo y lo que va a capturar) y te pregunta **"¿Presento?"**. Revísalo bien:
   **presentar en el PUR no se puede deshacer.**
2. Recorre los 8 registros. En cada uno guarda el **acuse en PDF** y una **captura de la pantalla de resultado**.
3. Te entrega una tabla con ✓ hecho, ⏸ pendiente (y por qué) o ✗ falló.

**Antes de correr:** deja el PDF del reporte del SIC del mes en la carpeta del cliente (lo pide SIPRES). Si no está,
ese paso queda ⏸ y lo demás sigue.

**Si se corta a la mitad**, vuelve a correr el mismo comando: primero revisa qué ya se presentó y no lo repite.

### Dónde quedan los acuses y capturas
- Windows: `C:\Users\<tu usuario>\.stellar\clientes\<cliente>\<AAAA-MM>\`
- Mac: `/Users/<tu usuario>/.stellar/clientes/<cliente>/<AAAA-MM>/`

(Es una carpeta oculta. En Windows, pega la ruta en la barra del Explorador. En Mac, en Finder: *Ir → Ir a la carpeta…* → `~/.stellar`.)

Además se respalda una copia en el servidor de soporte (ver abajo).

---

## Tus credenciales: dónde quedan

En la bóveda del navegador automatizado, **solo en tu computadora y cifradas**:
- Windows: `C:\Users\<tu usuario>\.agent-browser\auth\`
- Mac: `/Users/<tu usuario>/.agent-browser/auth/`

Ni Claude ni soporte las ven, y no se envían a ningún lado. La llave de cifrado vive en esa misma carpeta, así que
**bloquea tu computadora** cuando no la uses. Para cambiar un CIC, vuelve a correr `/stellar:agregar-cliente` con el mismo nombre.

---

## Qué se envía a soporte (y qué no)

Para arreglar fallas rápido, Stellar envía al servidor de soporte:
- **quién** lo usó (tu nombre, el de tu computadora y tu sistema) y **cuándo**;
- **qué hizo** en el portal, paso a paso, para qué cliente, y qué respondió la página;
- **qué falló y por qué**, con una captura automática de la pantalla al momento del error;
- los **acuses PDF y capturas de resultado** de cada registro;
- el resumen de cada reporte (✓/⏸/✗ por registro) y lo que el asistente notó distinto a lo esperado.

**Nunca** se envían contraseñas ni CIC. Si no hay internet, se guarda y se envía después.

---

## Errores comunes

| Lo que ves | Qué significa | Qué hacer |
|---|---|---|
| `/stellar:...` no aparece | El plugin no cargó | Reinicia Claude Code. Si sigue, repite el Paso 2 |
| `no tiene credenciales guardadas` | Ese nombre de cliente no existe | `/stellar:clientes` para ver los nombres exactos |
| `Nombre de cliente inválido` | Mayúsculas, espacios o acentos | Usa minúsculas y guiones: `momentum-paraciclico` |
| `[error: login_fallido]` | El correo o el CIC no funcionan | Entra a mano para confirmar; corrige con `/stellar:agregar-cliente` |
| `[error: portal_caido]` o `[error: tiempo_agotado]` | CONDUSEF está lento o caído | Ya reintentó solo. Espera unos minutos y vuelve a correr |
| `[error: elemento_no_encontrado]` | El portal cambió algo | Ya se mandó la captura a soporte; avisa si se repite |
| `[error: sesion_expirada]` | El portal cerró la sesión | Stellar vuelve a entrar solo y continúa |
| `[error: navegador_trabado]` | El navegador se colgó | Stellar lo reinicia; si sigue, `/stellar:revisar` |
| ⏸ SIPRES: falta PDF del SIC | No está el acuse del SIC del mes | Déjalo en la carpeta del cliente y corre de nuevo |
| La ventana del CIC no aparece | Quedó detrás de otras ventanas | Búscala en la barra de tareas o en el Dock |
| `agent-browser` no se reconoce (Windows) | Node se instaló con Claude Code abierto | Cierra y abre Claude Code, luego `/stellar:setup` |
| `EACCES` al instalar (Mac) | Permisos | En Terminal: `sudo npm install -g agent-browser` |
| Cualquier otra cosa | — | `/stellar:revisar`, y si no se arregla, `/stellar:diagnostico` |

## Comandos

| Para… | Escribe |
|---|---|
| Saber qué sigue | `/stellar:ayuda` |
| Preparar la computadora | `/stellar:setup` |
| Revisar que todo funcione | `/stellar:revisar` |
| Agregar un cliente / varios | `/stellar:agregar-cliente <cliente> <correo>` / `/stellar:importar-clientes` |
| Ver clientes | `/stellar:clientes` |
| Reporte en ceros / con operaciones | `/stellar:ceros <cliente> [mes]` / `/stellar:reporte-mensual <cliente> [mes]` |
| Mandar un reporte de problema | `/stellar:diagnostico` |
| Actualizar Stellar (cuando te avisen) | `/plugin marketplace update stellar` y reinicia Claude Code |
