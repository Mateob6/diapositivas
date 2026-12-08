# MOTOR.md: cómo se usa el motor de diapositivas web

El motor es lo que comparten todas las clases: el estilo (`DESIGN-v3.md`), los objetos (`OBJETOS-GAMMA.md`), las animaciones y la navegación. Funciona sin internet, porque GSAP y las fuentes están en la carpeta. Este archivo viaja con cada copia del motor.

El motor central vive en `~/Desktop/Cursos/diapositivas-web/motor/` y sus objetos andando están en `diapositivas-web/muestrario/index.html`.

## Una clase es una carpeta autocontenida

Cada clase vive en la carpeta de su curso y tiene adentro todo lo que necesita. Se arma con la herramienta y no se copia a mano.

```
<curso>/Clase NN - Tema/
├── Clase NN - Tema.docx                 Word base (el docente escribe aquí sus notas)
├── Clase NN - Tema (diapositivas).html  un solo archivo para compartir (Classroom, correo, USB)
├── CLAUDE.md                            decisiones y estado de la clase
├── diapositivas/                        la clase web; se abre index.html y se publica tal cual
│   ├── index.html · clase.js · clase.css  (en el sistema nuevo, index.html se arma con `unir` desde secuencias/)
│   ├── secuencias/                      un archivo por secuencia: NN-nombre.html, .js y .css (desde el 26 nov; SISTEMA.md)
│   ├── datos/ · medios/
│   ├── i18n/en.js                       la traducción al inglés (se llena al terminar, con clase.py traducir)
│   └── motor/                           copia fija del motor (VERSION dice de cuándo); no se edita.
│                                        Lleva tres/ (figuras 3D) solo si index.html enlaza motor/tres/tres.js
├── fuente/                              generador del Word, respaldos y material reciclado
└── revision/                            capturas, hojas e informe de la última revisión
```

- **El motor se copia, no se enlaza.** Cuesta unos 700 KB por clase y deja cada clase estable: si el motor central cambia, las clases ya hechas siguen iguales hasta que se actualicen a propósito.
- **`diapositivas/` nunca lleva datos de estudiantes.** Publicar es copiar esa carpeta.
- **Lo propio de la clase** (una figura, una simulación) va en `clase.js` y `clase.css`. Si sirve para otras clases, se sube al motor central.
- **Los datos de la clase** van en `datos/*.js` (`window.DATOS = …`), porque `fetch` no funciona al abrir el archivo desde el disco.

### La herramienta `clase.py`

```bash
C=~/Desktop/Cursos/diapositivas-web/herramientas/clase.py
uv run $C nueva "<carpeta de la clase>"      # arma la carpeta (o completa una existente)
uv run $C unir "<carpeta>"                   # arma index.html desde diapositivas/secuencias/ (los demás comandos lo hacen solos)
uv run $C revisar "<carpeta>"                # capturas, recorrido de pasos e informe en revision/
uv run $C revisar "<carpeta>" --pasos        # además, una captura por cada paso
uv run $C revisar "<carpeta>" --pasos --solo 28-30   # captura e informa solo ese tramo (la prueba recorre toda la clase); lo usa equipo.py
uv run $C empaquetar "<carpeta>"             # el .html único, con fuentes y GSAP adentro
uv run $C motor "<carpeta>"                  # copia el motor central actual (con tres/ si la clase usa 3D) y vuelve a revisar
uv run $C pdf "<carpeta>"            # el PDF de la clase (una diapositiva por página, estado final)
uv run $C traducir "<carpeta>"       # al terminar: extrae los textos y completa i18n/en.js (la versión en inglés)
uv run $C publicar "<carpeta>"       # al sitio público, en curso/unidad/clase, con su PDF; Materiales se actualiza solo
uv run $C cursos                     # sube cursos.json (los cursos y sus unidades) y reconstruye Materiales
uv run $C estado                             # lista las clases y si su motor está al día (y su 3D, si lo usan)
uv run $C quitar "<carpeta>" 17 --simular    # (3 dic) qué cambiaría al quitar la D17; sin --simular, la quita y renumera
```

- **Clases fuera de `~/Desktop/Cursos`** (un taller, una charla). `nueva` y `revisar` las anotan en `herramientas/clases_fuera.json`, y así las ven `estado` y `portada --todas`. `nueva` no les crea `publicacion.json`: el de la plantilla dice «estadistica», y `portada` pondría ese curso en el antetítulo. Si se publican, ese archivo se escribe a mano (26 nov 2026).

- **`motor` y `estado` comparan los archivos**, no lo que dice `VERSION`. La documentación (`.md`) no cuenta, y `motor/tres/` tiene su propia huella (`huella-3d` en `VERSION`): una clase sin 3D sigue «al día» aunque cambie el 3D.
- **Las clases con figuras 3D se capturan con la GPU.** `revisar`, `pdf` y las miniaturas de `publicar` abren esas clases sin `--disable-gpu`, para que salgan en 3D. En este Mac, Chrome sin ventana no trae WebGL por software (SwiftShader): sin GPU saldría el respaldo SVG. Las demás clases se capturan como siempre.

- **`nueva`** copia la plantilla (`diapositivas-web/plantilla/`) y el motor. Si en la carpeta hay un generador del Word suelto, lo mueve a `fuente/` y lo deja escribiendo el Word en la carpeta de la clase.
- **`revisar` es el paso fijo después de cada cambio.**
  - Abre la clase con `?prueba`, que la recorre entera de ida y vuelta.
  - Anota los errores, lo que se sale del área útil (140 px a los lados y nada por debajo de 1000 px) y las diapositivas con más de 110 palabras (sin contar el texto de las figuras).
  - Captura cada diapositiva en su último paso y arma hojas de seis.
  - Avisa de las **cifras repetidas** (3 dic; `STYLE.md`, «Cantidad de información», regla 6): el mismo número con decimales o con % escrito dos veces o más en el texto visible de una diapositiva, sin el título, las referencias ni las figuras SVG. Es un aviso, no un error: un umbral repetido («< 0,05» y «≥ 0,05») también sale.
  - Todo queda en `revision/informe.md`, `revision/hoja-NN.png` y `revision/capturas/`. Tarda unos 10 segundos con 26 diapositivas.
- **`quitar` (3 dic)** quita la diapositiva N (su número en la clase) y renumera los momentos de su secuencia.
  - **Qué renumera.** Los atributos del escenario (`data-en`, `data-sale-en`, `data-foco-en`, `data-clase-en`, `data-pasos-en`, `data-camara-en`, `data-recuadro-en`, `data-desde` y el `en` del JSON de senderos) y, en el `.js` de la secuencia, las claves `'d.k':` de `momentos` y los `en: "d.k"`. En las capas no toca nada: ahí los números son pasos de la diapositiva.
  - **Qué hace con los momentos de la diapositiva quitada.** Pasan a la entrada de la siguiente (`d.0`) y salen en «Para revisar a mano», igual que dos estados que quedan en el mismo momento. Si era la última de la secuencia, quedan sin cambiar para corregirlos a mano. Los momentos de la secuencia en `clase.js` solo se avisan.
  - **Antes de escribir** guarda una copia en `revision/antes-quitar-<fecha>/` y después corre `unir`. Con `--simular` solo dice lo que haría. El Word no se toca. Una diapositiva fuera de `secuencias/`, o la única de su secuencia, se quita a mano.
  - Después va `revisar`.
- **`unir`** arma el `index.html` de una clase desde `diapositivas/secuencias/NN-*.html`, `.js` y `.css` (contrato en `SISTEMA.md` §1).
  - Solo escribe entre las marcas `<!-- secuencias:css -->`, `<!-- secuencias -->` y `<!-- secuencias:js -->`, cada una con su cierre `<!-- /… -->`.
  - Pone un `<link>` por cada `.css`, el contenido de cada `.html` (con un comentario con su nombre) y un `<script src>` por cada `.js`, en el orden del prefijo numérico. Es idempotente.
  - **No se edita `index.html` entre las marcas**: se edita el archivo de la secuencia.
  - Una clase sin `secuencias/` o sin marcas (las hechas a mano) no se toca. `revisar`, `empaquetar`, `pdf`, `traducir`, `motor` y `publicar` lo corren solos antes de empezar.
  - `nueva` crea `secuencias/` (con `00-portada.html` y `01-ejemplo.html`) solo en clases nuevas, y `portada` escribe en `00-portada.html` cuando la clase usa secuencias.
- **Código de las secuencias (29 nov).** `revisar` busca en `diapositivas/secuencias/*` colores fijos (`#hex`, `rgb(`, `hsl(` en CSS o en atributos de color), `setTimeout` y `setInterval`, valores relativos (`'+='`) y subíndices Unicode, y los lista con archivo y línea en la sección «Código de las secuencias» del informe. Era la pasada de código del Verificador.
- **Alarma de composición.** `revisar` lee `data-composicion` de cada diapositiva y agrega al informe la sección «Composición» con avisos de:
  - una misma composición más de 2 veces seguidas (salvo C3, C4 o C5 dentro de una misma secuencia);
  - una composición en más del 35 %;
  - recuadro al pie (`p.recuadro` último hijo de la capa) en más del 25 %;
  - columna con línea lateral (`.linea-lateral`) en más del 25 %;
  - diapositivas sin `data-composicion`.

  No cuentan la portada, las referencias (`.referencias`), el cierre (`.cierre`) ni lo marcado `data-composicion="fija"`. Las proporciones solo se juzgan con 6 o más diapositivas que cuenten (`MIN_PROPORCION`). Una clase sin ninguna composición declarada (las anteriores al 26 nov) da un solo aviso.
- **`pdf`** imprime la clase con Chrome sin ventana sobre `index.html?imprimir`: todas las diapositivas en su estado final (sin atenuar), una por página de 1920 × 1080, con el texto seleccionable y los enlaces activos. Deja `<Clase> (diapositivas).pdf` en la carpeta de la clase.
- **`traducir`** es el último paso de cada presentación (regla del 22 nov). Recorre la clase con `?prueba`, junta todos los textos (los del HTML y los que arma `clase.js` con `Motor.t`) y deja en `diapositivas/i18n/en.js` las claves nuevas con el texto en español, más la lista de lo que falta en `i18n/pendientes.json`. Claude traduce cada valor al inglés (el HTML interno se conserva: `<b>`, `<sub>`, `<span class="sim">`) y vuelve a correr `traducir` hasta que diga «faltan 0». Después, `revisar` (que revisa también el inglés: «Inglés: N de M» y lo que se sale del área con `?en`). Si el inglés no cabe, se acorta el inglés, no el español.
- **`publicar`** lee `<carpeta>/publicacion.json` (curso, unidad, clase, orden, resumen y resumen_en, rutas_anteriores; la plantilla está en `plantilla/publicacion.json`) y valida curso y unidad contra `herramientas/cursos.json`, el registro de cursos con sus unidades en español e inglés. Si el curso no está, se agrega ahí primero. Después:
  - copia `diapositivas/`, los dos PDF (español y `-en.pdf`) y cuatro miniaturas (`miniatura.webp`, `miniatura-oscura.webp`, `miniatura-en.webp` y `miniatura-en-oscura.webp`, 960 × 540, de la diapositiva que dice `miniatura` en `publicacion.json`; por defecto la 2) a `curso/unidad/clase/` del repositorio público [Mateob6/diapositivas](https://github.com/Mateob6/diapositivas) (copia local en `diapositivas-web/publicacion/`). Cada semestre la clase se reemplaza en la misma dirección;
  - rehace `clases.json` (conserva el `doi` y el `doi_concepto` de la clase, que toma del registro de Zenodo; antes del 8 dic republicar los borraba) y copia `cursos.json`, deja un desvío en cada ruta anterior y en la portada del sitio, que lleva a https://mateob6.github.io/materials;
  - sube los cambios, espera a que GitHub Pages sirva el índice nuevo y pide la reconstrucción del perfil (`gh workflow run deploy.yml -R Mateob6/Mateob6.github.io`). La página Materiales del perfil lee esos dos archivos al construirse.
  La dirección no lleva la universidad ni el semestre. **Ojo:** `publicar` no revisa por código los datos de estudiantes ni las rutas del disco (lo revisa la sesión; `zenodo` sí comprueba rutas y correos en el `.html` único). Lo que se publica es la presentación y su PDF; el `.html` único no se ofrece para descargar.
- **Crédito** (8 dic, `credito` y `metadatos_pdf` en `clase.py`). Lo escriben `portada` (y por ella `publicar`), `pdf` y `empaquetar`, así que todo lo que se sube lo lleva. Una clase sin `publicacion.json` no lo tiene.
  - **En el `<head>` de `index.html`**, entre `<!-- credito -->` y `<!-- /credito -->`: `author`, `citation_author`, `link rel="license"` (CC BY 4.0), `materiales` (el curso), `materiales-tipo` (clase o taller), `citation_title` (el título del registro de Zenodo, `zenodo_admin.titulo_registro`), `citation_publication_date` y, si la presentación ya tiene registro, `citation_doi` (el DOI concepto). De ahí los lee el motor (ver «Marco y crédito»).
  - **En cada PDF** (Info y XMP, con `pypdf`): título (en inglés en el `-en.pdf`), autor, tema («Diapositivas de clase · <curso> · <autor> · CC BY 4.0»), palabras clave de `publicacion.json`, licencia, DOI y página del curso. Chrome solo ponía el título.
- **`zenodo`** (30 nov, `herramientas/zenodo_admin.py`, registro en `herramientas/zenodo.json`). **Un DOI por presentación, más el registro del curso.**
  - **`clase.py zenodo <carpeta>`** arma el borrador (privado) del registro de la presentación, o una versión nueva si ya existe y cambiaron los archivos.
  - **`--simular`** muestra los metadatos y los archivos sin tocar Zenodo.
  - **`--publicar`**, solo con el sí del docente, publica el borrador, anota el DOI y lo escribe en `clases.json` del sitio.
  - **`clase.py zenodo-curso <curso>`** hace lo mismo con la versión del semestre del curso, al cierre. Los talleres no tienen registro de curso.
  - **Archivos:** los dos PDF y el `.html` único (`empaquetar`).
  - **Metadatos:** tipo lesson y CC BY 4.0, con el autor y su ORCID, la descripción en los dos idiomas y `palabras_clave` de `publicacion.json`, y las relaciones `isVariantFormOf` (web), `isPartOf` y `hasPart` (curso ↔ clases).
  - **La versión** es el semestre («2026-2»; «2026-2.1» si se corrige en el mismo semestre).
  - **Antes de enviar** imprime el filtro del perfil para que el docente lo confirme.
  - **El token** es `ZENODO_TOKEN` (`~/.zshrc`), y nunca se imprime.
- **El Word no se pierde al regenerarlo.** Si ya existe, el generador lo copia antes a `fuente/respaldos/` con la fecha, por si tenía notas del docente.

## Archivos del motor

| Archivo | Qué tiene |
|---|---|
| `paleta.css` | **la paleta y las fuentes, en un solo lugar**. El CSS la usa con `var(--nombre)` y el JavaScript la lee con `Motor.color('nombre')`; cambiar la paleta por defecto es cambiar este archivo |
| `apariencia.js` | **el menú «Apariencia» (30 nov)**: idioma, pareja de color y fondo, o colores propios. Calcula en OKLCH los 13 tonos de `paleta.css` para el fondo elegido **respetando la luminosidad natural de cada tono** (el más claro de la pareja queda claro y el otro profundo, así X e Y se distinguen también en gris), corrige el contraste y avisa si X e Y se confunden con daltonismo; los escribe como variables en `<html>`. Va antes de `motor.js` (`clase.py` lo asegura en `index.html`). `paleta.css` guarda los mismos valores de la combinación por defecto |
| `fuentes.css`, `fuentes/` | Source Serif 4, IBM Plex Sans (con itálica) e IBM Plex Mono, en latino, latino extendido y griego (ρ, χ, α, σ) |
| `motor.css` | lo base: lienzo, títulos, texto, portada, pregunta, recuadro, cifra, etiquetas, tabla, columnas, marco y modo celular. Importa los otros tres CSS |
| `objetos.css` | las pieles del bloque y los demás objetos |
| `motor.js` | el núcleo: escenario, navegación, pasos declarativos, utilidades de animación y el modo `?prueba` |
| `objetos.js` | el bloque con sus pieles, la recta numérica, el diagrama, la cita, el temporizador y la tabla por pasos |
| `verbos.js`, `verbos.css` | **los 15 verbos del léxico** (26 nov; ver «Verbos»). `verbos.css` lo importa `motor.css` |
| `vendor/gsap.min.js` | GSAP 3.15.1 (licencia estándar gratuita de GSAP) |
| `tres/tres.js` | **las figuras 3D** (0,8 MB): three.js r187, el escenario `Tres.escena` y la máquina de Galton (`galton3d`). Lo genera `herramientas/tres/` con `npm run build`; no se edita. Solo se copia a las clases que lo enlazan (ver «Figuras 3D») |
| `tres/estudio-hdri.js` | la foto de estudio que ilumina las figuras 3D (Brown Photostudio 02, de Poly Haven, CC0; 2,2 MB). Se carga tarde y nunca en el celular |

El `index.html` de una clase enlaza, en este orden:

```html
<link rel="stylesheet" href="motor/motor.css">
<link rel="stylesheet" href="clase.css">
…
<script src="motor/vendor/gsap.min.js"></script>
<script src="motor/motor.js"></script>
<script src="motor/objetos.js"></script>
<script src="motor/verbos.js"></script>
<script src="motor/tres/tres.js"></script>   <!-- solo si la clase tiene figuras 3D -->
<script src="clase.js"></script>
```

## Navegación

- **Avanzar.** Flecha derecha o abajo, espacio, Enter, Av Pág (clicker), clic o deslizar en pantalla táctil.
- **Retroceder.** Flecha izquierda o arriba, Re Pág o Retroceso. Al volver, el paso queda dibujado sin animar.
- **F** pone pantalla completa; **Inicio** y **Fin** van a la primera y a la última.
- **La dirección guarda diapositiva y paso.** `#7` es la diapositiva 7 y `#7.2`, su paso 2. Recargar deja todo donde estaba.
- `?en` abre la clase en inglés (lo mismo que el botón «English» de la portada, que recarga con o sin `?en` y conserva `#N.P`).
- `?estatico` muestra todo sin animación (para revisar o capturar), `?prueba` es el recorrido automático de `revisar`, y `?movil` fuerza la lectura con desplazamiento, que es la que sale sola en un celular en vertical. En esa lectura cada diapositiva aparece en su último paso y nada queda atenuado.

## Marco y crédito (8 dic)

- **El pie.** A la izquierda, el título de la clase (en la portada, la ayuda de navegación). A la derecha, el **crédito** y el número: «Mateo Belalcazar · CC BY 4.0 · mateob6.github.io/es/materials/<curso>» y «5 / 31». En inglés la página va sin `/es`. Es la variante «B · Junto al número», que eligió el docente en una hoja comparativa frente al crédito centrado (chocaba con títulos largos) y a dos líneas. La portada no lleva crédito: ya tiene el nombre y los títulos.
- **En el PDF y en el celular** cada página lleva su propio pie (`.pie-pagina`, armado en `piesDePagina()`), porque el marco de la pantalla es uno solo y en esos modos se oculta. Antes del 8 dic el PDF salía sin pie, así que una página suelta no decía de quién era.
- **La diapositiva «Cómo citar esta presentación»** (`.cita-final`, `data-composicion="fija"`) la agrega el motor al final (`agregarCita()`, antes de `numerar()`): la referencia APA 7 con el DOI concepto (si aún no hay registro, con la página del curso), la licencia y la página del curso. Es la misma cita que muestra el perfil en cada presentación (`deckCitation`). El título es el corto (el `<title>`, sin el antetítulo de la portada como «Pruebas inferenciales parte 1»), decisión del docente del 8 dic; en inglés va con su traducción, como pide APA 7: «*Correlación y chi cuadrado* [Correlation and chi-square; Lecture slides]». En un taller la última línea dice «del taller». Cuenta en el número, en el PDF y en `revisar` (que la captura), pero no en `diapositivas` de `clases.json` ni en el «(N diapositivas)» de Zenodo.
- **Los datos** salen del `<head>` (ver «Crédito» en la herramienta). Sin ellos no hay crédito, ni cita, ni pie en el PDF y el celular: la clase se ve como antes.
- **Un título largo** en el pie se corta con «…» a los 600 px, para no pisar el crédito.
- **Las miniaturas** salen de la vista web, así que traen el crédito.

## Estructura de una diapositiva

```html
<section class="diapositiva">
  <h2>Título</h2>
  <p class="bajada">Una línea bajo el título (opcional)</p>
  …contenido…
</section>
```

- **El contenido se centra** en el espacio que queda bajo el título, un poco por encima del centro. Con `class="diapositiva arriba"` queda pegado al título.
- **Portada.** `<section class="diapositiva portada">` con `p.antetitulo` (**el curso**, obligatorio), `h1`, `hr.regla`, `p.sub`, `p.pie` (el nombre) y `p.titulos` (**los títulos abreviados**, obligatorio); `h1.largo` para títulos largos y `.motivo` para una figura a la derecha. El curso y los títulos los pone `clase.py portada` desde `publicacion.json`, `cursos.json` y `herramientas/autor.json`; `revisar` avisa si faltan o no coinciden.
- **Pregunta grande.** `<p class="pregunta">`, que entra palabra por palabra. Las variables van en `<span class="subraya x">` o `y`, y el subrayado se dibuja.
- **Composición.** `.columnas` reparte en columnas iguales (`style="--n:3"`) o con medidas propias (`style="--plantilla: 620px 1fr"`). `.pila` apila con separación y `.abajo` empuja un elemento al fondo.

## De la marca del Word al HTML

La marca de cada diapositiva del Word base (skill `contenido-clase`) dice qué escribir.

| Objeto (marca) | HTML |
|---|---|
| pregunta grande | `<p class="pregunta">` |
| texto | `<p>`; las palabras clave en `<b>`, y las variables en `<b class="x">` o `<b class="y">` |
| lista | `<ul class="lista">` con viñetas, con la misma letra del texto (36 px). **Se prefiere a los párrafos**: una idea por línea (decisión del 21 nov). `lista ancho` usa todo el ancho y funciona también dentro de un bloque |
| línea lateral con foco | `<ul class="bloque linea-lateral" data-foco>` |
| cajas sólidas | `<ol class="bloque cajas">` |
| cajas delineadas | `<ol class="bloque cajas delineadas">` |
| cajas con línea lateral | `<ul class="bloque cajas con-linea">` |
| cajas con número | `<ol class="bloque cajas numeradas">` |
| etapas | `<ol class="bloque etapas">` |
| flechas | `<ol class="bloque flechas">` |
| línea de tiempo | `<ol class="bloque linea-tiempo">` con `data-rotulo` en cada `li`; `linea-tiempo vertical` para el eje vertical |
| ciclo | `<ol class="bloque ciclo" data-centro="Texto del centro">` |
| pirámide | `<ol class="bloque piramide">`, de la cúspide a la base |
| embudo | `<ol class="bloque embudo">`, de arriba abajo |
| escalera | `<ol class="bloque escalera">` |
| cifra grande | `<div class="cifra" data-contar>` (`mediana`, `principal`) |
| anillo | `<ul class="bloque anillos">` con `data-valor` en cada `li` |
| barras | `<ul class="bloque barras" data-max="…">` con `data-valor` |
| cuadrícula de puntos | `<ul class="bloque puntos">` con `data-valor` (y `data-total`, 100 por defecto) |
| recta numérica | `<figure class="recta" data-de data-a data-marcas data-activa>`. `data-activa` admite tramos («a b; c d») o **puntos** («0; 0,5; 1»); `data-rotulos="0=Imposible; 1=Seguro"` pone rótulos en posiciones exactas (el más cercano al punto activo va en negrilla) y `data-espera` hace que el primero también espere su paso |
| recta de decisión (esquema de la meta) | `<figure class="decision" data-esquema="DATOS.esquemas.valorp" data-puntos="a=0,035">` (3 dic): cortes, zonas con su veredicto y su segunda línea, tramo partido, puntos y tramos. Ver «Figuras e interacción» |
| marco de hipótesis (esquema de la meta) | `<figure class="hipotesis" data-h0="…" data-h1="…" data-simbolos="…">` (3 dic): H<sub>0</sub> y H<sub>1</sub> y la decisión entre ellas, sin tachar. Ver «Figuras e interacción» |
| fórmula con fracción | `<span class="fraccion"><span>numerador</span><span>denominador</span></span>`, dentro de una cifra o de un texto |
| burbuja explicativa | `<span data-explica="las medias son iguales">=</span>`: al pasar el puntero sale la burbuja (solo CSS). **En SVG (29 nov)**, `data-explica` en cualquier elemento de la figura (una casilla, un nodo): la burbuja la arma `interaccion.js` (encima del elemento, con la letra escalada al lienzo; no sale en `?estatico`, el PDF ni el celular). Solo para información complementaria (`DECISIONES.md`, «Burbujas al pasar el puntero») |
| deslizador | `<div class="control"><span class="rotulo-control">…</span><input type="range" class="deslizador"></div>`; lo conecta el `clase.js` |
| tabla | `<table class="tabla">` (APA, solo líneas horizontales). **Siempre centrada en su espacio** (regla del 1 dic): el motor le pone `margin-inline: auto`, así que una tabla más angosta que su caja queda al centro de la página o de su columna. Una secuencia nunca le pone `margin: 0`; si necesita una nota a la derecha, se angosta la tabla |
| dos columnas | `<div class="columnas">` |
| cita de autor | `<blockquote class="cita"><p>…</p><cite>Autor (año, p. N)</cite></blockquote>` |
| burbujas de diálogo | `<ol class="bloque burbujas">` con `data-quien` en cada `li` |
| menú «Apariencia» (antes, botón de modo oscuro) | no se escribe: el motor lo pone en la `section.portada` (solo ahí). Trae el idioma, **8 parejas** de color (versión 3): terracota y azul (la del sistema), seis vivas sobre la paleta de Tailwind CSS (magenta y azul, naranja y violeta, esmeralda y fucsia, rojo y celeste, índigo y ámbar, frambuesa y turquesa) y **una «Para daltonismo»** (Okabe e Ito, aparte al final). Las vivas conservan tono y saturación (el trazo se oscurece solo lo justo para el contraste; los rellenos, con toda la saturación que cabe); la de siempre y la de daltonismo separan la luminosidad para distinguirse también en gris, **9 fondos** (crema, azul pálido, blanco, marfil, gris cálido y arena; carbón, azul noche y pizarra) y **Personalizar** (X, Y y fondo libres; un fondo propio se lleva a un claro o un oscuro tranquilos). El navegador recuerda la elección para todas las clases (`motor-apariencia`); «Restablecer» vuelve a la del curso. La clase abre con la paleta de su curso: `<html data-paleta="pareja fondo">`, que `clase.py` pone desde `cursos.json` (`paleta`). En la dirección: `?color=…&fondo=…` fuerza una combinación sin guardarla, `?oscuro` el fondo carbón, `?claro` un fondo claro y `?apariencia` abre el menú (para capturarlo). Cambia el color en vivo y avisa con el evento `motor:apariencia`; `data-tema` sigue diciendo si el fondo es oscuro. Si una figura propia mezcla áreas, usa `mix-blend-mode: var(--mezcla)`, y el texto sobre el color principal, `var(--sobre-principal)`. **Una figura nunca nombra un color en el texto** («la línea roja»): con otra pareja mentiría |
| recuadro | `<p class="recuadro">` (`secundario` para el otro tono). Debajo de una fila de cajas, flechas, etapas, anillos o línea de tiempo horizontal **va centrado solo** (regla del 22 nov); en cualquier otro lugar queda alineado a la izquierda |
| subíndices | `H<sub>0</sub>`, `μ<sub>1</sub>`. **Nunca los subíndices Unicode** (₀, ₁): las fuentes no los traen y en los títulos con serif «H₀» sale como «Ho» |
| diagrama geométrico | `<svg class="diagrama" viewBox="0 0 1640 H">` escrito a mano (ver abajo) |
| figura del motor, video, lámina | `<figure class="medio"><img o video o iframe><figcaption>` |
| figura 3D | `<figure class="galton3d" data-…>` (la máquina de Galton) o una figura propia con `Tres.escena`; ver «Figuras 3D» |
| actividad | `<ol class="instrucciones">` (el `.temporizador` existe en el motor, pero por decisión del docente no se usa) |
| etiquetas de variable | `<div class="etiquetas"><span class="etiqueta x" data-letra="X">…</span></div>` |
| referencias | `<ul class="referencias">` (sangría francesa) |

**Cada celda del bloque** es un `<li>` con `<h3>` y `<p>`, o solo texto. `data-columnas` cambia el número de columnas; `class="secundario"` en el bloque o en una celda cambia su tono (por ejemplo, castigo frente a refuerzo); `class="es-foco"` en una celda la deja resaltada sin pasos.

## Pasos: la animación de la marca

| Animación (marca) | Cómo se escribe |
|---|---|
| entrada | nada: todo entra con la diapositiva, en cascada |
| foco por pasos | `data-foco` en el bloque: una celda por paso, la actual resaltada y las anteriores al 60 % (`--atenuado`), que se siguen leyendo |
| (acumular) | `data-foco="acumular"`: una celda por paso, sin atenuar las anteriores (es lo que usan burbujas, anillos, barras y puntos) |
| (Emphasize) | `data-foco="mover"`: todas visibles; cada paso mueve el resaltado |
| trazo que se dibuja | `svg.diagrama`, `hr.regla`, `.subraya`, la recta y los ejes se dibujan solos |
| los puntos cambian | la recta con `data-activa="a b; c d; …"`; un tramo por paso |
| contador | `data-contar` en una cifra; anillos, barras y puntos cuentan solos |
| proceso por clic | grupos `<g data-paso>` en un diagrama, una figura 3D o JavaScript propio |

**Cualquier elemento con `data-paso` entra en el siguiente paso**, en orden de documento. `data-paso="2"` lo pone en el paso 2, junto con lo que ya esté ahí. `data-sale="atenuar"` o `"ocultar"` lo baja en el paso siguiente, y con `data-paso="0"` entra con la diapositiva y sale en el paso 1.

**`.relevo`** pone a sus hijos en el mismo lugar. El que tiene `data-paso` reemplaza al anterior, como los pies de un diagrama que cambian con cada paso.

## Secuencias (26 nov)

Una secuencia son varias diapositivas seguidas que comparten un escenario: los objetos se dibujan una vez y cambian de estado con cada clic (`STYLE.md`, principio 1; contrato en `SISTEMA.md` §2). Página de prueba: `muestrario-secuencias/`.

```html
<section class="secuencia" id="senderos">
  <div class="escenario"><svg class="diagrama" viewBox="0 0 1200 700">…</svg></div>
  <div class="diapositiva" data-composicion="C3"><h2>…</h2></div>
  <div class="diapositiva" data-composicion="C4" data-escenario="izquierda">…</div>
</section>
```

- **Numeración.** `#N.P`, el contador y el PDF cuentan las capas como diapositivas.
- **Al pasar de una capa a la siguiente** el escenario sigue en su estado. La capa cambia con un fundido de 0,3 s y el escenario se mueve en 0,8 s si cambia la composición.
- **Dónde va el escenario:**
  - C3 y C6, a pantalla completa;
  - C4 y C2, a un lado (columna de texto de 620 px);
  - C5, mitad y mitad (780 px);
  - C8 y C7, reducido (1000 px de texto);
  - las demás lo ocultan.
  - `data-escenario` acepta `izquierda`, `oculto` o `x y ancho alto`. Las medidas están en CSS: `--esc-arriba`, `--esc-abajo`, `--esc-hueco`, `--capa-c4`, `--capa-c5` y `--capa-c8`.
- **El escenario se diseña para su caja más chica** (con un `viewBox` que quepa en C4): el SVG se ajusta sin deformarse.
- **Momentos** `d.k` (k = 0 es la entrada de la diapositiva d de la secuencia):
  - `data-en`: el elemento entra en ese momento;
  - `data-sale-en` con `data-sale="atenuar|ocultar"`: sale;
  - `data-foco-en="1.2 3.1"`: toma el principal y lo demás baja al 60 %; lo suelta en el momento siguiente;
  - `data-clase-en="3.0:resalta 4.0:-resalta"`: pone o quita una clase;
  - `data-pasos-en="1.1 1.2 2.1"`: ubica los pasos de un objeto con pasos propios (una recta, la Galton 3D); sin él, van en la primera diapositiva.
  - Lo que no tiene momento entra con la primera diapositiva. **En el escenario no se usa `data-paso`.**
- **El atenuado del escenario va por `filter: opacity()`**, para no chocar con la opacidad de las entradas; `ocultar` sí usa la opacidad. El foco colorea el trazo y el texto del SVG, y el `color` de lo que no es SVG; una forma con relleno propio necesita su regla.
- **Los pasos de cada capa** (`data-paso`, `data-foco`…) se mezclan con los momentos en el mismo clic.
- **JavaScript propio:** `Motor.secuencia('id', { preparar(sec), momentos: {'3.2': (sec, tl, at) => …}, reiniciar(sec), detener(sec) })`. Los momentos usan `fromTo` o `set` con valores absolutos, y `reiniciar` devuelve lo que movieron.
- **Verbos.** Un elemento con `data-paso` (en una capa) o `data-en` (en el escenario) y `data-verbo` llama `Motor.verbos[nombre](nodo, tl, at, op)`. `op` trae los `data-*` del nodo, más `actores` (lo que dice `data-de`, buscado en la capa y en el escenario) y `raiz`. `sostener` no anima. Si el verbo no existe, el elemento entra como siempre y `revisar` avisa «Verbo desconocido».
- **Retroceder o saltar** reconstruye la secuencia desde su primera diapositiva con `progress(1)`, después de `Motor.verbos.reiniciar`. `?prueba` recorre primero y mide después: **marca error si un estado queda distinto al ir que al volver**, y también si un momento está mal escrito, si `data-de` no encuentra actores o si hay `data-paso` en el escenario.
- **En el PDF y el celular** la secuencia se copia una vez por diapositiva, cada copia con su escenario en su estado y sin atenuar.
- **Límites.** En esas copias se repiten los `id`, así que un `url(#id)` del SVG apunta a la primera copia; un escenario 3D abre un contexto WebGL por copia. Las palabras que cuenta `revisar` son las de la capa, no las del escenario. El diagrama de base se dibuja a 0,1 s por hoja: con 20 hojas, la entrada dura unos 2,7 s.

## Verbos (26 nov)

`motor/verbos.js` realiza los 15 verbos del léxico (`STYLE.md` §5; léxico compartido con Modelar). Una diapositiva los declara con `data-paso`, y un escenario con `data-en`, más `data-verbo="nombre"`. Las opciones van en `data-*` y la cabecera de `verbos.js` las explica verbo por verbo. `data-de` señala actores que ya están en pantalla; sin `data-de`, el actor es el propio elemento. Página de prueba: `muestrario-verbos/` (una diapositiva por verbo, con un ejemplo de clase).

| Verbo | Qué hace | Opciones principales | Ejemplo |
|---|---|---|---|
| APARECER | trazos que se dibujan; texto que sube, en cascada | `data-cascada` | `<g data-paso data-verbo="aparecer">` |
| SEÑALAR | el actor toma el principal y lo demás baja al 60 %; nota señalada | `data-nota`, `data-lado`, `data-recinto="circulo"`, `data-atenuar="no"`, `data-como="soltar"` | `<i data-paso data-verbo="señalar" data-de="#c" data-nota="la más alta"></i>` |
| NEGAR | tachado por renglón (texto) o cruz, 6 px, en el principal | `data-como="tachar\|cruz"`, `data-atenuar` | `<i data-paso data-verbo="negar" data-de="#frase"></i>` |
| UNIR | se acercan hasta compartir borde | `data-hacia` (el que no se mueve), `data-eje`, `data-hueco` | `data-de="#a, #b"` |
| SEPARAR | las partes se alejan, con una línea entre ellas | `data-eje`, `data-distancia`, `data-linea="no"` | `data-de="#comun, #unica"` |
| CONVERGER | viajan a un punto y aparece el resultado | `data-hacia` (`#id` o «x y»), `data-resultado`, `data-quedan="si"` | `data-de=".puntaje" data-hacia="#media"` |
| CONECTAR | flecha de borde a borde, con rótulo | `data-desde`, `data-hacia`, `data-rotulo`, `data-curva`, `data-puntas="2"` | `<path data-paso data-verbo="conectar" data-desde="#F" data-hacia="#x1">` |
| CONTENER | recinto alrededor del grupo, con rótulo; si los actores se mueven en el mismo clic, espera a que lleguen y los mide ahí (3 dic) | `data-rotulo`, `data-como="elipse"`, `data-margen` | `data-de=".verbal" data-rotulo="Verbal"` |
| COMPARAR | escala común, guía punteada y la diferencia rotulada | `data-eje`, `data-como="alinear\|superponer\|quietos"` | `data-de="#t, #c"` |
| ESCALAR | cifra que cuenta; largo, radio o factor | `data-a` («320; 0,8», en orden de documento) | `data-de="#tramo" data-a="1120"` |
| ORDENAR | fila por `data-valor`, por el número del texto o por la posición | `data-hacia`, `data-orden="desc"` | `data-de=".ficha" data-hacia="#fila"` |
| TRANSFORMAR | el mismo objeto cambia de forma o de papel | `data-hacia=".molde"`, `data-a="M…"` o «cx=300 r=40», `data-papel` | `data-de=".pt" data-hacia=".molde"` |
| MULTIPLICAR | copias por lotes acumulados; cifra que cuenta | `data-lote`, `data-cifra` | una marca por lote: `data-lote="10"` |
| SOPORTAR | los bloques caen de la base a la cima | `data-como="apilar"` | `data-de="#base, #conf, #val"` |
| SOSTENER | no anima: el paso es para hablar | — | `<i data-paso data-verbo="sostener"></i>` |

- **Lo que entra con un verbo empieza oculto** (los actores de APARECER, MULTIPLICAR y SOPORTAR, y el resultado de CONVERGER); en JavaScript lleva la clase `entra`.
- **Desde JavaScript:** `Motor.verbos.unir(nodo, tl, at, { de, hacia… })`.
- **Canales.** Los verbos atenúan con `filter`, nunca con `opacity`, y el color va por clases de la paleta (sirve en modo oscuro). No se ponen transiciones CSS en `fill` ni `stroke`: chocan con las tweens.
- **Lo que dibujan los verbos** (flechas, cruces, recintos, notas) se crea en el momento, y `Motor.verbos.reiniciar(raiz)` lo borra y devuelve todo a su estado original. En un SVG va en unidades de la figura; sobre HTML, en una capa propia.
- **Las marcas `<i data-paso data-verbo>` vacías** no ocupan lugar en la composición (`motor.css`).
- **Lectura.** En el PDF y en el celular nada queda atenuado.
- **Límites.** MULTIPLICAR necesita una marca por lote (el motor llama una vez por elemento). SEÑALAR y `data-foco-en` en el mismo elemento conviven, pero el foco del verbo no deshace el atenuado del escenario. TRANSFORMAR hacia una caja supone que el objeto no está girado. `filter` en SVG está verificado solo en Chrome.

## Figuras e interacción (27 nov)

Cuatro módulos que salieron de los GAP del taller de AFE. Cada uno documenta todas sus opciones en su cabecera; aquí va lo esencial. Página de prueba: `muestrario-figuras/` (armada con `secuencias/` y `unir`). Todos funcionan en una diapositiva suelta y en el escenario de una secuencia (`data-pasos-en`), son reconstruibles al ir y al volver, usan solo la paleta y quedan en su estado final en el PDF y el celular.

**`datos.js`: figuras de datos.** Cada objeto es un `<figure>` (o un `<svg>` anidado en el `svg.diagrama` de un escenario).
- **Objetos.** `.matriz`, la matriz de correlaciones o de residuos (`data-valores`, `data-nombres`, `data-forma`, `data-orden`, `data-clic`). `.nube`, puntos con recta y *r* (`data-puntos`, `data-x`, `data-y`, `data-enlace="#m"` para seguir a la celda elegida). `.serie`, puntos con línea, como la sedimentación o una curva de adquisición. `.campo`, una marca por persona (`data-n`, `data-grupos`, `data-forma`, `data-semilla`).
- **Los esquemas de la meta (3 dic; `STYLE.md`, principio 12).** Se escriben una vez en `datos/esquemas.js` (`DATOS.esquemas = { valorp: {…}, hipotesis: {…} }`, con las mismas claves de los `data-*` en camelCase) y cada aparición los usa con **`data-esquema="DATOS.esquemas.valorp"`**, poniendo solo lo propio del caso (sus puntos, sus enunciados y sus estados). Así vuelven con el mismo dibujo en cada recorrido. `data-esquema` sirve para cualquier figura de `datos.js`; manda `data-*`, después el JSON del `<script>` y al final el esquema. Los atributos están en la cabecera de `datos.js` (bloques DECISIÓN e HIPÓTESIS), y el ejemplo vivo, en `muestrario-figuras/secuencias/06-esquemas.*` (D36 a D40). Receta: `memoria/recetas/esquemas-meta.md`.
  - **`figure.decision`, la recta de decisión.** Cortes que dividen la recta en zonas, cada una con su nombre y su segunda línea («se rechaza H<sub>0</sub>» y «es significativo»), en un tono (`principal`, `secundario`, `tenue`, `fuerte` o `no`). Tramo partido con `data-partida="0,10 0,5"` (decisión del docente, 3 dic: de 0 a 0,10 ocupa la mitad y la zona de α tiene siempre el mismo ancho). Puntos que entran, viajan y se atenúan, y tramos que crecen desde su punto; la zona del último punto queda entera y en negrilla y las demás bajan al 60 % (`zona=auto`). Sirve también para los criterios sin datos del taller (asimetría, KMO, RMSEA, cargas). Los números que no caben se callan solos; los nombres de zona que chocan suben con una línea guía.
    - **Dos papeles, un dibujo (6 dic; GAP C de la Clase 15).** `data-tonos-puntos="e=principal; c=secundario; lev=tinta"` da a cada punto su color (por ejemplo, el de su grupo) y `data-sin-cifra="e c"` (o `todos`) quita el rótulo de valor de esos puntos, para que la cifra vaya en un solo lugar, el texto. El estado `subzonas=…` cambia la segunda línea con un fundido: la misma recta pasa de supuesto («no se cumple | se cumple») a prueba («es significativo | no es significativo»). Como el «|» separa estados, el valor es una referencia (`subzonas=DATOS.esquemas.subzonasPrueba`) o va con «/» (`subzonas=es significativo / no es significativo`). Necesita `data-subzonas` al construir. Prueba: `muestrario-figuras`, D57 (`09-decision-papeles`).
  - **Punto arrastrable de la recta (6 dic).** Con `data-arrastrar="a"` (y los límites `data-arrastrar-de="0,0005"` y `data-arrastrar-a="0,9"`), el punto `a` se arrastra sobre la misma escala de la recta, tramo partido incluido: la perilla y la recta son una sola línea, con el 0 a la izquierda. Funciona con el ratón, el dedo y las flechas del teclado (con el foco en el punto). Tiene la pista tácita de la perilla: mientras queden estados que lo muevan (`data-estados="a=0,05 | a=0,0009"`) va guiado, y después del último queda libre, con un aro, y late una vez. Lo hecho a mano dura hasta el próximo cambio de paso y la zona de `zona=auto` lo sigue. **El valor se escucha** con `Motor.controlador(fig).escuchar((v, d) => …)` (llama ya y en cada cambio) o con el evento `motor:perilla` en la figura, con el mismo `detail` de la perilla (`valor`, `posicion`, `origen`, `final`). `Motor.perilla.escuchar` y las frases `data-vivo` son solo de las `.perilla`: con el punto arrastrable, la frase la escribe quien escucha. Ejemplo vivo en `08-grupos-arbol.*` (la última diapositiva de la recta).
  - **`figure.hipotesis`, el marco de H<sub>0</sub> y H<sub>1</sub>.** Dos cajas (lado a lado, o `data-forma="pila"` para una columna) con nombre, enunciado y forma simbólica, de la misma altura. `foco=h0|h1`; `decision=rechaza` deja H<sub>0</sub> al 60 % con «se rechaza» y H<sub>1</sub> en el principal con «los datos la respaldan»; `decision=mantiene`, H<sub>0</sub> con «no se rechaza» y H<sub>1</sub> al 60 % con «sin evidencia suficiente». Sin tachar (decisión del docente, 3 dic). Con `h0=…; h1=…` en un estado, el texto cambia con un fundido (otro caso, el mismo dibujo).
- **`figure.grupos` (6 dic; GAP A de la Clase 15).** Una variable cuantitativa por grupo, con una marca por persona: `data-valores` y `data-grupos` (dos vectores), `data-nombres`, `data-eje`, `data-dominio` y `data-clase` (el ancho de clase del histograma). El primer grupo va en el principal, el segundo en el secundario y los demás en tinta.
  - **Vistas** (`vista=`), rehechas el 6 dic con las notas del docente («que parezca lo que es»):
    - `puntos`: una franja por grupo, cada persona en su valor;
    - `cajas`: el diagrama clásico de Tukey. Caja de Q1 a Q3 (cuartiles tipo 7, como JAMOVI), mediana en línea gruesa, bigotes con tapa hasta el último dato dentro de 1,5 RIC y atípicos como puntos, **sin la nube de puntos**. Con `media=si`, la media es un rombo pequeño, sin cifra;
    - `histograma`: barras contiguas con el ancho de `data-clase` y, encima, **la curva de densidad** (KDE gaussiana, ancho de banda de Silverman, escalada a conteos para vivir en la escala de las barras). `data-tope` fija el conteo más alto de la escala;
    - `rangos`: todos en una fila, de menor a mayor, con el color de su grupo (`numeros=si` pone las posiciones 1, 5, 10…).
    - Entre vistas, las marcas viajan a su lugar (a su barra o a su caja) y se funden.
  - **Estados.** `puntos=si|no`, `media=`, `mediana=` y `bandas=` (±1 DE) con `si`, `no` o las claves de los grupos; `tramo=si` (la diferencia de medias con una marca cada error estándar); `desplazar=E 2,5` y `dispersar=C 0,4` (el grupo entero se corre o se ensancha desde su media; la media, la banda, la caja y el tramo lo siguen, y **las barras y la curva del histograma se recalculan** con los valores nuevos); `converger=` (las marcas van a su media; solo en la vista de puntos); `atenuar=`; `cifras=no` (la media sin cifra); `rotulo=Datos simulados`; `ver=`.
  - **Selector de vistas.** Una `.perilla` con `<button data-valor="puntos">`, `cajas` e `histograma`, y la figura con `data-perilla="#id"` y `vista=perilla`; con `data-tutorial="cajas; histograma"` el motor la mueve en dos pasos y después queda libre.
  - **Desde JavaScript** (una perilla local de la clase): `Motor.controlador(fig).desplazar('E', d)` y `.dispersar('C', k)`, al instante, y `.calculo()` con las medias, las DE, la diferencia, el EE, *t* y los gl de lo que se ve (evento `grupos:cambio`).
  - **Partes para los verbos.** `circle.marca.g-<grupo>` (`.alta` o `.baja` según su mitad en el orden de todos), `g.grupo-personas.g-<grupo>`, `g.media`, `rect.banda-de`, `g.tramo-diferencia` y `text.nombre-grupo`.
  - **Bandas y tramo** funcionan sobre las tres vistas; en las cajas, el tramo se une al rombo de cada media con una línea corta. Ejemplo vivo en `muestrario-figuras/secuencias/08-grupos-arbol.*` (D46 a D52).
- **`figure.arbol` (6 dic; GAP B de la Clase 15; esquema de la meta).** Árbol de decisión horizontal que se escribe una vez en `datos/esquemas.js` (`raiz`, `nodos: [{ id, texto, ramas: [{ rotulo, va }], nota }]` (la `nota`, desde el 7 dic, es un texto pequeño bajo la caja para lo que no merece rama, como «Si es ordinal: U de Mann-Whitney»), `hojas: [{ id, texto }]` y `caminos: { student: 'cuanti:Sí normal:Sí homog:Sí' }`) y se usa con `data-esquema`. Las hojas van en la última columna y una hoja puede recibir ramas de varias preguntas. Va en tinta y tenue.
  - **Estados.** `camino=student` (un nombre de `caminos`, una hoja con todos sus caminos, o tramos `nodo:rama`; varios con `+`, como `mw+mwOrdinal`): las ramas se dibujan una tras otra en el principal y a 6 px. Con `atenuar=auto`, lo demás baja al 60 % solo cuando el camino llega a una hoja, así un camino a medias (`camino=cuanti:Sí`) no apaga el resto. `foco=<nodo>` deja esa pregunta y sus ramas y baja lo demás. `ver=si|no`.
  - **Tamaño.** El árbol de tres preguntas de la Clase 15 mide unos 1280 px de ancho con letra de 26 px: va en C3 o a todo el ancho. `data-ancho-nodo` (220) y `data-ancho-hoja` (210) lo ajustan. Un rótulo con paréntesis se parte en dos renglones.
  - **Partes para los verbos.** `g.nodo.n-<id>`, `g.hoja.h-<id>` y `g.rama.r-<nodo>-<k>` (la rama k de ese nodo, desde 1). Ejemplo vivo en `08-grupos-arbol.*` (D53 a D56), con un segundo árbol de otro tema (pruebas de relación).
- **`.titulo-seccion` y `.paso-titulo` con `.paso-n` (6 dic; GAP D de la Clase 15, nacen en la Clase 14).** En `motor.css`. Una `section.diapositiva.titulo-seccion` con solo su `h2` es el título grande que abre un bloque (C1), con una raya del principal encima. `<p class="paso-titulo"><span class="paso-n">Paso 1.</span> Hipótesis</p>` es el paso de un recorrido de la meta, con «Paso N.» resaltado. Prueba: `muestrario`, D27 y D28.
- **`figure.curva` (29 nov).** Una o dos curvas de distribución con áreas que calcula el objeto: el valor *p* como área, la zona de rechazo de una o dos colas, la curva bajo H₁, la potencia y el puntaje *z*. Los atributos y estados están en la cabecera de `datos.js` (bloque «CURVA»), y el ejemplo vivo, en `muestrario-figuras/secuencias/05-curva.*` (D31 a D35). Receta: `memoria/recetas/curva-areas.md`.
- **Valores.** Pueden ser rutas (`DATOS.nueve.residuos.0`).
- **Estados.** `data-estados="a=…; b=… | c=…"` define uno por paso. La matriz tiene `valores`, `orden`, `color`, `cifras` y `elegir`; la nube, `par` y `franja`; el campo, `encender`, `contrastar`, `separar` y `agrupar`.
- **Cifras.** Siempre caben: la celda se mide con Plex Mono y la letra nunca baja de 26 px; si la caja la achica, `?prueba` da error.
- **Partes como actores de los verbos.** `g.celda.con-<clave>`, `circle.punto.p<k>`, `circle.marca.m<k>`.

**`senderos.js`: diagrama de senderos.** `<figure class="senderos" id="sd">` con sus datos (JSON en `data-datos` o `Motor.senderos.datos(id, {…})`): latentes, indicadores, cargas (`valor`, `est`), relaciones (1 o 2 puntas), únicas y perturbaciones.
- **Geometría.** Latentes a la izquierda e indicadores en columna. La cifra de cada carga va sobre su tramo horizontal, en una columna propia, así que nunca choca con una flecha. ε va a la derecha y lo estimado, con contorno.
- **Estados.** Cada estado es un clic (`en: "d.k"`) con operaciones absolutas:
  - qué entra, qué sale y qué toma el foco;
  - `nombres` y `valores` (que cuentan);
  - `unir` y `separar` (un factor ↔ dos);
  - `comunalidad`;
  - `formativo` y `reflectivo`;
  - `puntas`;
  - `generico` (η, Y, λ, ε);
  - `fichas`.
- **Partes.** `#sd-F1`, `#sd-F1-x1`, `.latente`, `.indicador`, `.carga`… sirven de actores para SEÑALAR, NEGAR, CONTENER, COMPARAR y ESCALAR. Lo que mueve la geometría lo hace el objeto, no el verbo UNIR genérico.
- **Escala.** El diagrama se diseña para la caja más chica y avisa si se aprieta: con 10 indicadores en 750 px las cifras pueden tocarse.

**`camara.js`: cámara, pantallas y mapa.**
- **Cámara.** En cualquier `<svg>` con `viewBox`: `data-camara-en="1.2:cola 2.0:#id 2.1:x,y,w,h 3.0:-"` (con `-` vuelve a la vista completa y `a+b` une regiones), `data-regiones`, `data-zoom-max` (2,5 en un svg). Anima el `viewBox`, no rasteriza. Lo que el JS dibuje después va dentro de `svg.m-camara`.
- **Pantalla.** `<figure class="pantalla">` con varias `<img width height data-regiones data-desde="2.0">`: fundido entre capturas alineadas, `data-recuadro-en` y `data-rotulos="región=texto"`. Con **`data-lados="región=derecha"`** (28 nov) la nota va del lado que se pida (arriba, abajo, derecha o izquierda) para no tapar lo que se lee. Con **`data-velo`** (28 nov, GAP J del taller), mientras hay recuadros lo demás de la captura baja al 60 % (la guía de mirada sobre una imagen); sirve también en cualquier svg con cámara y no se pone en el PDF ni en el celular. Las capturas van en PNG a resolución original y la región agrandada se lee en el proyector. Con **`data-recorte="x y ancho alto"`** (3 dic, en píxeles de la captura) la figura muestra solo ese recorte, con su proporción; las regiones siguen en píxeles de la captura y reemplaza el svg anidado a mano de la receta vieja. **La nota del recuadro no baja de 26 px** (3 dic) fuera del escenario: en una figura angosta crece sola (en el escenario no, porque su caja se anima).
- **Mapa de la secuencia.** `<ol class="mapa-pasos" id="afe" hidden>` declarado una vez, y `data-mapa="afe 3"` en cada diapositiva. Al presentar hay un solo mapa arriba a la derecha.
- **En `motor.js`.** `Motor.momentosDe(selector, construir)`, el evento `motor:cambio` en cada cambio de diapositiva o paso (lo usa `interaccion.js`) y `Motor.leyendo` (PDF o celular).

**`interaccion.js`: interacción en vivo** (sin *hover*; la clase sigue avanzando con el clicker).
- **Perilla.** `<div class="perilla" data-de data-a data-salto data-valor data-tutorial="0,5; 0,8">`: deslizador, o selector con `<button data-valor>`. Con el **tutorial tácito** se mueve sola en un paso por valor y después queda libre. La figura la escucha con `Motor.perilla.escuchar(fig, fn)` o con el evento `motor:perilla`.
- **Frase viva.** `<span data-vivo="100 * normal(v)">` o `Motor.vivo('nombre', fn)`.
- **Arrastre.** `.arrastre` con `.ficha` (`data-va="#zona"`; con dos zonas, la ficha es la ambigua) y `.zona`: imán, «Ver propuesta» (o `data-propuesta` como paso) y «Empezar de nuevo». Funciona con ratón y con dedo, y soltar no avanza.
- **Regla de lo hecho a mano.** Lo que el docente mueve dura hasta el próximo cambio de paso. Al avanzar vuelve al estado del paso; al retroceder se reconstruye.

**Hecho (27 nov, segunda tanda).**
- **Fichas sobre senderos.** `<i class="arrastre" data-fichas="#sd" data-propuesta data-pasos-en="k.1">`. Las flechas siguen a la ficha y al soltarla se dibuja su flecha sin cifra. Los destinos van en el estado del diagrama, `fichas: {x1: "F1", x5: "F2 F1"}` (con dos latentes, la ficha es la ambigua), y la propuesta, en `propuesta: true` o `data-propuesta`. Los botones salen en cada `.botones-arrastre` de la secuencia.
- **La base como rejilla de tonos.** Va dentro de la matriz: `data-base="DATOS.nueve.puntajes"`, `data-vista="base"` y el estado `base=si|no`. La base se pliega en la matriz y desde ahí se despliega; con `orden`, también se mueven sus columnas. Conviene la forma completa con `data-diagonal="no"`.
- **El núcleo.** El evento `motor:mostrado` sale cuando terminan la cámara, la entrada y los pasos. `entradaUnidad` llama la entrada de los componentes anidados (`Motor.esComponente`, `Motor.hojasPropias`), y `svg.diagrama` ya no dibuja las hojas de un componente que lleve adentro.
- **Senderos en la lectura.** Probado en el PDF y en el celular.

**Pendientes conocidos.**
- **La base en forma triangular sin diagonal.** Sus 9 columnas no coinciden con los rótulos de las 8 celdas.
- **Arrastre sobre senderos sin paso de propuesta.** En el PDF no muestra la propuesta; hay que escribirla como estado.
- **`motor:mostrado`.** No sale en el PDF ni en el celular.
- **La cámara.** Agranda también trazos y rótulos.

## Diagramas geométricos

Se escriben en SVG con medidas exactas, en un `viewBox` de 1640 de ancho (el ancho útil de la diapositiva). El motor los dibuja trazo a trazo.

```html
<svg class="diagrama" viewBox="0 0 1640 470">
  <rect x="80" y="320" width="480" height="130"/>
  <text x="320" y="385">Variable A</text>
  <g data-paso="0" data-sale="atenuar"><path class="flecha" d="M580 385 L1078 385"/></g>
  <g data-paso> … lo que entra en el paso 1 … </g>
</svg>
```

- `class="flecha"` en un `path` o `line` le pone la punta triangular llena.
- **Clases de color.** `principal`, `secundario` y `tenue`. `grueso` da 6 px, y `relleno` es una superficie de tinte sin borde.
- **Texto.** Va centrado en su punto. `inicio` o `fin` cambian el anclaje, y `nota` es la sans itálica gris de los rótulos de las flechas.

## JavaScript propio de una clase

Para lo que no es declarativo (un gráfico de datos, una actividad interactiva), en `clase.js`, que va después de `objetos.js`:

```html
<script>
Motor.diapositiva('id-de-la-section', {
  preparar(el) { /* una vez, al cargar: construir el SVG */ },
  entrada(el, tl) { /* se suma a la entrada automática */ },
  pasos: [ (el, tl) => { /* paso propio */ } ]   // o { 3: fn } para sumarse al paso 3
});
</script>
```

`detener(el)` se llama al salir de la diapositiva, para parar lo que se repite solo (un carrusel, una simulación); lo que se arranca en la entrada se arranca solo si `!Motor.instantaneo`. `automatico: false` apaga la entrada y los pasos declarativos de esa diapositiva. Las utilidades están en `Motor.anim`:
- **Entradas.** `sube`, `aparece`, `mascara` y `atenuar`.
- **Trazos.** `dibujar` y `ocultarTrazo`.
- **Grupos SVG.** `dibujarGrupo` y `ocultarGrupo`.
- **Cifras.** `contar`.

También están:
- `Motor.svg(tag, attrs, padre)` y `Motor.flecha(path)` para dibujar.
- `Motor.fmt(v, decimales)`, que escribe con coma (punto en inglés) y signo menos tipográfico.
- `Motor.t(texto)`, que traduce **todo texto que arme `clase.js`** (rótulos, títulos de figuras, resultados). En español lo deja igual y lo anota para `traducir`; en inglés lo busca en `i18n/en.js`. Lo que está en el HTML se traduce solo.
- `Motor.color('principal')` para leer la paleta.
- `Motor.componente(selector, construir)`, para registrar un objeto nuevo.

## Figuras 3D

Las figuras 3D usan three.js (r187) y viven en `motor/tres/`, aparte del resto del motor. Pesan unos 3 MB (el paquete y la foto de estudio), así que solo se copian a las clases que las enlazan. Nacieron en el piloto `diapositivas-web/demo-galton-3d/` (25 nov 2026).

- **Cuándo.** Solo cuando el concepto es un objeto físico o un proceso en el espacio (una máquina, un experimento, una superficie), y como guía, un momento 3D por clase.
- **Cuánto realismo.** Hasta la luz de estudio y el desenfoque en los acercamientos. Sin lugares, mesas ni objetos de decorado, que distraen del concepto (decisión del 25 nov, en `DECISIONES.md`).
- **Siempre con respaldo.** Sin WebGL, la figura dibuja su versión SVG con los mismos datos y los mismos pasos.
- **Cómo se enlaza.** `<script src="motor/tres/tres.js"></script>` después de `objetos.js`, y después `clase.py motor <carpeta>`, para que la copia de la clase reciba `motor/tres/`.

### La máquina de Galton (`galton3d`)

```html
<figure class="galton3d" data-semilla="2026" data-marcas="C S" data-rotulo="Número de caras"
        data-unidad="cara caras" aria-label="Máquina de Galton con el histograma de caras"></figure>
```

| Atributo | Qué | Por defecto |
|---|---|---|
| `data-semilla` | la semilla de las 1.000 personas: un número al azar por clavo, y la cuenta va a la derecha si es menor que *p* | 2026 |
| `data-marcas` | la marca de cada clavo, a la derecha y a la izquierda (`C S`, `+1 0`) | `C S` |
| `data-rotulo` | el nombre del eje (se traduce solo) | ninguno |
| `data-unidad` | el resultado en singular y plural (`punto puntos`) | `cara caras` |
| `data-curva` | `normal`, o `binomial` (la exacta, que sigue al deslizador) | `normal` |
| `data-pasos-desde` | el número del primer paso de la figura | 1 |
| `data-pmax` | la proporción de la casilla más llena, que da el alto de los montones | 0,27 con la normal y 0,40 con la binomial |
| `data-deslizador`, `data-cifra` | selectores, dentro de la diapositiva, del deslizador de la probabilidad de acertar y de la cifra que la muestra | ninguno |
| `--ancho` | el ancho de la figura (`style="--ancho: 780px"` o en `clase.css`) | 900px |

- **Pasos con número fijo**, desde `data-pasos-desde`: 1 a 3, una persona cada uno (la cámara se acerca y la sigue, con la marca de cada clavo y su resultado); 4, cien; 5, mil y la curva. El texto de la diapositiva usa esos mismos números (`data-paso="5"`).
- **Resultados.** Los `<b data-resultado="0">` (1 y 2) de la diapositiva reciben el resultado de cada persona («6 caras»), traducido con `Motor.t`.
- **Deslizador.** Si lo hay, el campo de clavos se inclina, cada cuenta salta a su nueva casilla y la curva binomial cambia. La figura lo vuelve a 0,50 al entrar.
- **Interacción.** Al arrastrar, la máquina gira hasta ±25° y vuelve sola. Un clic corto avanza.
- **`?plano`** muestra el respaldo SVG para comparar, y **`?sinfoto`**, la luz de código sin la foto de estudio.

### Lo que el motor hace solo (`Tres.escena`)

Todo lo que no es de la figura lo pone el escenario, así que una figura nueva no lo repite:
- **Lienzo transparente** (la figura flota sobre el fondo de la diapositiva) con tono neutro, sombras suaves y una sombra CSS bajo el lienzo.
- **Luz de estudio.** Un sol rasante desde arriba a la izquierda y un relleno. La foto de estudio reemplaza a la luz de código cuando llega, después de la entrada y en un momento libre. Nunca se carga en el celular, ni en el archivo único de `empaquetar`, que se queda con la luz de código.
- **Modo oscuro y apariencia.** La figura se vuelve a pintar con la paleta cuando cambia `data-tema` o llega el aviso `motor:apariencia` (otra pareja o fondo del menú).
- **Cámara.** Vista general ajustada a la caja de la figura, entrada desde un poco más lejos, paralaje con el puntero y acercamiento que sigue el foco de la figura, con los bordes del lienzo desvanecidos.
- **Rótulos en SVG** encima del lienzo, con las clases CSS de siempre y `Motor.t`, proyectados desde el 3D en cada cuadro y ocultos si salen del cuadro.
- **Desenfoque de cámara**, solo en los acercamientos, enfocado en el foco de la figura.
- **Rendimiento.** Solo dibuja mientras la diapositiva está a la vista y solo si algo cambió. Compila los shaders antes de mostrarse, para que la entrada no dé un tirón. Baja la resolución si los cuadros tardan bastante más que la cadencia del navegador (el tope de 30 Hz del ahorro de energía no cuenta como lentitud). En la lectura (celular, PDF) dibuja un solo cuadro, el final.

### Una figura propia

Se escribe en `clase.js` sin compilar nada: `Tres.THREE` es three.js completo.

```js
Motor.componente('.mi-figura', fig => {
  const est = { gira: 0 };                         // lo que mueven las tweens de los pasos
  if (!Tres.soporta()) return null;                // sin WebGL: aquí iría el respaldo SVG
  const { THREE } = Tres, esc = Tres.escena(fig);
  const cubo = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial());
  cubo.castShadow = true;
  esc.grupo.add(cubo);                             // todo cuelga de esc.grupo, que gira al arrastrar
  esc.rotulo(Motor.t('Un cubo'), 'rot', [0, -1.7, 0], () => 1);
  esc.figura({
    caja: { x: 0, y: 0, ancho: 3, alto: 4 },       // lo que encuadra la vista general
    actualizar() { cubo.rotation.y = est.gira; return false; },   // ¿se mueve algo fuera de las tweens?
    pintar() { cubo.material.color.copy(esc.color('principal')); },
    firma: () => est.gira                          // si no cambia, no se dibuja
  });
  return {
    reset() { est.gira = 0; esc.reiniciar(); },
    entrada(tl, at) { esc.entrada(tl, at); esc.activar(); },
    pasos: () => [{ entrar: esc.paso(tl => tl.to(est, { gira: Math.PI, duration: 1.2 }, 0)) }],
    detener: esc.pausar
  };
});
```

- **La figura necesita un tamaño** en `clase.css` (por ejemplo, `.mi-figura { width: 700px; aspect-ratio: 4 / 3; }`); el lienzo la llena.
- **Lo que se ve es una función de unos números que mueven las tweens** de los pasos. Así, retroceder, `?estatico` y el modo instantáneo (que rehace la diapositiva de una) dejan el estado exacto. `esc.paso(fn)` arma el paso en su propia línea de tiempo y, si el motor está rehaciendo la diapositiva, hace saltar la cámara en vez de viajar.
- **Si algo se mueve fuera de las tweens** (un arrastre, un deslizador), `actualizar` devuelve `true` mientras se mueve, o se llama a `esc.marcar()`.
- **Para el acercamiento**, la figura da `foco: () => ({ mira, nitido })` (dos `Vector3` en coordenadas de `esc.grupo`) y un paso mueve `esc.vista.zoom` de 0 a 1.
- **Colores**, siempre de la paleta con `esc.color('nombre')`, dentro de `pintar(oscuro)`.
- **Al construirse, todo queda visible**, para que se compile de antemano; `actualizar` pone después cada cosa en su estado.
- **Opciones de `Tres.escena(fig, op)`:** `fov` (28), `margen` alrededor de la caja (0,55), `apertura` del desenfoque (0,008), `giro` máximo al arrastrar (0,44 rad) y `foto: false`.

### Presupuesto y medición

- **La máquina de Galton** (Mac M4, 26 nov): 23 llamadas de dibujo, unos 440.000 triángulos por cuadro (cuentas y sombras) y 0,9 ms de CPU. La GPU tarda unos 5 ms por cuadro y 8 ms con desenfoque. Al entrar, ningún cuadro pasa de 18 ms, y con la figura quieta no se dibuja nada.
- **Medir** con `Tres.figuras.<id de la diapositiva>.info()` en la consola, antes y después de cada cambio. La GPU se mide leyendo un píxel (`readPixels`), porque `gl.finish()` no espera en Chrome sobre Metal.
- **Contar antes de optimizar** (skill `threejs-performance`): instancias para lo repetido, pocos segmentos en lo pequeño y piezas fijas con la matriz compuesta una vez.

### Límites

- El archivo único de `empaquetar` lleva el 3D, pero no la foto de estudio.
- `tres.js` es un script clásico, no un módulo ES, porque `empaquetar` solo incorpora `<script src>` y Chrome bloquea los módulos desde `file://`.
- En un computador sin WebGL va el respaldo SVG, y en uno con tarjeta gráfica débil, la resolución baja sola.
- **La fuente** está en `diapositivas-web/herramientas/tres/` (ver su `CLAUDE.md`) y se construye con `npm run build`.

## Lo que el motor ya cumple

- **Movimiento.** La entrada sube 20 px en 0,7 s con `power4.out`, en cascada de 0,12 s. El cambio de diapositiva es un fundido de 0,3 s, lo anterior queda al 60 % (se sigue leyendo) y el texto nunca rebota.
- **Color.** Sale solo de `paleta.css`. X va en el principal y Y en el secundario, y sobre los rellenos solo va tinta.
- **Escritura.** Los números van en español (0,05; −0,59; 99,7 %); en inglés, con punto (0.05).
- **Idioma.** La clase está en español; con `?en` o el botón de la portada, el motor reemplaza antes de preparar las diapositivas cada bloque (títulos, párrafos, viñetas, celdas, rótulos SVG), los textos sueltos, los atributos (`data-explica`, `aria-label`, `alt`, `data-rotulos`…) y el título de la página, con el diccionario `window.TRADUCCION_EN` de `i18n/en.js` (clave: el `innerHTML` en español con los espacios normalizados). Lo que no esté en el diccionario queda en español.
