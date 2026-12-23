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
  - Anota los errores, lo que se sale del área útil (140 px a los lados y nada por debajo de 1000 px) y las diapositivas con más de 110 palabras (sin contar el texto de las figuras). Desde el 14 dic, las láminas a sangre (`figure.lamina` con `data-modo="pagina"` o `"panel"`) no cuentan en el área útil, porque se salen a propósito; la franja sí se mide.
  - Captura cada diapositiva en su último paso y arma hojas de seis.
  - **Las descargas de la clase (18 dic).** «Base y código» va como un `.zip` en `diapositivas/descargas/` (el enlace lleva `download="nombre.zip"`; un enlace a la carpeta no sirve en GitHub Pages). `publicar` copia la carpeta, `empaquetar` mete dentro del `.html` lo que enlaza a `descargas/` (hasta 25 MB) y `zenodo` sube el `.zip` con los PDF y el `.html`.
  - Avisa de los **textos que se pisan** (18 dic; `STYLE.md`, regla 10: nada se monta), en cada estado de ida y en cada variante: dos líneas de texto de bloques distintos que se cruzan, o un texto que cruza el borde de una caja que no es suya (entre el 15 y el 85 % de su línea dentro: entero dentro es su rótulo). No cuenta lo transparente, lo recortado por un contenedor (`overflow`), lo que queda bajo un panel opaco que entra encima, los rótulos girados, la puntuación sola, las regiones translúcidas, el relleno dentro de la caja de su rótulo ni lo que va entre dos zonas a propósito (`.m-ambigua` o **`data-cruza`** en el elemento). Las notas de los verbos (`.v-nota`) pueden cruzar cajas y líneas, porque llevan un borde del color del fondo, pero no otro texto. Mide sin transiciones. Encontró tres choques en `muestrario-figuras` (D28, D32 y D106) que se corrigieron en las diapositivas, no en el motor. Nació en la D5 de la Clase 6 de Estadística PUJ 2027-1, donde una nota cruzaba una caja del árbol solo en el paso 4.
  - Avisa del **contenido corrido hacia arriba** (18 dic; `DECISIONES.md`, «Centrado»): en el último paso, el aire entre la cabecera y el contenido contra el que queda hasta 980 px. Centrado por el motor, abajo queda unos 56 px más que arriba; el aviso sale si la diferencia pasa de 150 px y abajo quedan más de 160 (`ALTO_TOLERANCIA` y `ALTO_MINIMO` en `clase.py`). La cabecera es el título, la bajada y lo de una línea pegado al título (un contador de pastillas). No se mide la portada, los títulos de sección, las referencias ni «Cómo citar». En los muestrarios sale mucho, porque cada diapositiva prueba una pieza suelta.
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
| `estilo-lados.css` | **el estilo «a los lados»** (22 dic; ver su sección). Lo importa `motor.css` y solo actúa con `<html data-estilo="lados">` |
| `verbos.js`, `verbos.css` | **los 15 verbos del léxico** (26 nov; ver «Verbos»). `verbos.css` lo importa `motor.css` |
| `vendor/gsap.min.js` | GSAP 3.15.1 (licencia estándar gratuita de GSAP) |
| `tres/tres.js` | **las figuras 3D** (0,8 MB): three.js r187, el escenario `Tres.escena` y la máquina de Galton (`galton3d`). Lo genera `herramientas/tres/` con `npm run build`; no se edita. Solo se copia a las clases que lo enlazan (ver «Figuras 3D») |
| `tres/banco/<nombre>.js` | **los modelos del banco 3D** (17 dic): uno por modelo propio (`banco3d/modelos/<nombre>/modelo.js`, copiado por `npm run build`). La clase enlaza solo los que usa, después de `tres.js` (ver «El banco 3D») |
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

- **El contenido se centra** en el espacio que queda bajo el título, un poco por encima del centro. Con `class="diapositiva arriba"` queda pegado al título. **Desde el 18 dic, `.arriba` va solo con una razón** (`DECISIONES.md`, «Centrado»): una variante con botón que cambia de alto, una figura que crece hacia abajo entre clics o un esquema en franja arriba. Lo que se pone en posiciones fijas (`position: absolute`) también se ubica en el centro óptico, calculado y no con un `top` de memoria. `revisar` avisa cuando el último paso queda corrido hacia arriba.
- **Portada.** `<section class="diapositiva portada">` con `p.antetitulo` (**el curso**, obligatorio), `h1`, `hr.regla`, `p.sub`, `p.pie` (el nombre) y `p.titulos` (**los títulos abreviados**, obligatorio); `h1.largo` para títulos largos y `.motivo` para una figura a la derecha. El curso y los títulos los pone `clase.py portada` desde `publicacion.json`, `cursos.json` y `herramientas/autor.json`; `revisar` avisa si faltan o no coinciden.
- **Pregunta grande.** `<p class="pregunta">`, que entra palabra por palabra. Las variables van en `<span class="subraya x">` o `y`, y el subrayado se dibuja.
- **Composición.** `.columnas` reparte en columnas iguales (`style="--n:3"`) o con medidas propias (`style="--plantilla: 620px 1fr"`). `.pila` apila con separación y `.abajo` empuja un elemento al fondo.
- **La línea que separa las opciones de un contraste (13 dic, regla del docente en `DECISIONES.md`).** `.columnas.separadas` pone una línea vertical en el medio del hueco, del alto de la columna más alta (el hueco va en `--hueco-col`, 72 px; si la clase cambia el hueco, que lo cambie ahí). Para lo suelto o lo del escenario, `<i class="separador" style="--x: 960px; --y: 520px; --alto: 430px"></i>` (acostada, para dos opciones una sobre otra: `class="separador horizontal"` con `--x`, `--y` y `--ancho`), hijo directo de la diapositiva y en sus coordenadas; con `data-paso` entra con lo que separa. Es de 3 px, en un tono de divisor que se ve en el proyector (`--separador` lo cambia) y sigue al modo oscuro. Si algo comparte el medio (un selector común), se parte en dos tramos o va solo donde no cruza. Prueba: `muestrario-figuras`, D92.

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
| figura 3D | `<figure class="galton3d" data-…>` (la máquina de Galton), `<figure class="campo" data-3d>` (el campo de marcas con esferas; ver «Figuras e interacción») o una figura propia con `Tres.escena`; ver «Figuras 3D» |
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
    - `histograma`: barras contiguas con el ancho de `data-clase` y, encima, **la curva de densidad** (KDE gaussiana, ancho de banda de Silverman, escalada a conteos para vivir en la escala de las barras). `data-tope` fija el conteo más alto de la escala. **`data-densidad="no"` (17 dic; Clase 6 de Estadística PUJ 2027-1)** quita la curva, y la escala la ponen solo las barras (el histograma de una clase que todavía no ve densidades; un solo grupo: `data-valores="R=DATOS.…" data-nombres="R=Redes"`; prueba: `muestrario-figuras`, D120);
    - `rangos`: todos en una fila, de menor a mayor, con el color de su grupo (`numeros=si` pone las posiciones 1, 5, 10…).
    - Entre vistas, las marcas viajan a su lugar (a su barra o a su caja) y se funden.
  - **Estados.** `puntos=si|no`, `media=`, `mediana=` y `bandas=` (±1 DE) con `si`, `no` o las claves de los grupos; `tramo=si` (la diferencia de medias con una marca cada error estándar); `desplazar=E 2,5` y `dispersar=C 0,4` (el grupo entero se corre o se ensancha desde su media; la media, la banda, la caja y el tramo lo siguen, y **las barras y la curva del histograma se recalculan** con los valores nuevos); `converger=` (las marcas van a su media; solo en la vista de puntos); `atenuar=`; `cifras=no` (la media sin cifra); `rotulo=Datos simulados`; `ver=`.
  - **Selector de vistas.** Una `.perilla` con `<button data-valor="puntos">`, `cajas` e `histograma`, y la figura con `data-perilla="#id"` y `vista=perilla`; con `data-tutorial="cajas; histograma"` el motor la mueve en dos pasos y después queda libre.
  - **Desde JavaScript** (una perilla local de la clase): `Motor.controlador(fig).desplazar('E', d)` y `.dispersar('C', k)`, al instante, y `.calculo()` con las medias, las DE, la diferencia, el EE, *t* y los gl de lo que se ve (evento `grupos:cambio`).
  - **Partes para los verbos.** `circle.marca.g-<grupo>` (`.alta` o `.baja` según su mitad en el orden de todos), `g.grupo-personas.g-<grupo>`, `g.media`, `rect.banda-de`, `g.tramo-diferencia` y `text.nombre-grupo`.
  - **Bandas y tramo** funcionan sobre las tres vistas; en las cajas, el tramo se une al rombo de cada media con una línea corta. Ejemplo vivo en `muestrario-figuras/secuencias/08-grupos-arbol.*` (D46 a D52).
  - **La recta del centro (22 dic; Clase 7 de Estadística PUJ 2027-1; esquema de la meta).** Los datos en pilas sobre su recta, la mediana como línea que sube, la media como triángulo de apoyo y la moda como marco. Se activa al usar cualquiera de estas opciones (o con `data-centro="si"`); sin ellas, la figura es la de siempre. Todas son estados y también `data-*` del estado inicial, salvo `dominio=`.
    - `mediana=si`: la línea con su cifra arriba («Mdn = 35»). `mitades=si`: además, una llave y la cuenta de datos a cada lado.
    - `apoyo=media`: el triángulo con «M = 3,82» al lado. `apoyo=12` lo pone en un valor y la recta se inclina hacia donde está la media (una idea, no física: dirección correcta y tope de 26 px). Por grupo: `apoyo=violentos`, `apoyo=E:media C:12`. **Un apoyo que aparece en un paso entra lejos, la recta se inclina, y se desliza hasta nivelarse** (2,2 s); `data-apoyo-desde="8"` dice desde dónde y `no` lo quita. En el histograma, `apoyo=media` trae también la línea de la media.
    - `moda=si`: un marco en la pila más alta, con «Mo» (hasta tres si empatan; ninguno si nada se repite).
    - `valor=5:1`: la persona 5 (por su lugar en los datos) viaja a 1 y todo se recalcula en cada cuadro. Es absoluto: `valor=2:3,8` devuelve las demás y `valor=no`, todas.
    - `arrastrar=todas|2 5|no`: esos puntos quedan libres, con un aro (ratón, dedo o flechas), cuando ya no quedan estados con `valor=` para ellos. `data-paso-arrastre` y `data-limites`. Soltar no avanza y lo hecho a mano se deshace al cambiar de paso.
    - `dominio=0 5`: la escala se estira y sus números viajan (vista de puntos). `rotular=si`: el valor de cada dato, a varias alturas si no caben. `resaltar=media|mediana|moda|2 5|no`: los datos que usa esa medida, en su color, y lo demás atenuado.
    - **Color y texto.** `data-colores="DATOS.esquemas.coloresCentro"` (`media`, `mediana`, `moda`, `datos`; por defecto principal, secundario, tinta y tinta). `data-tonos="tenue"` (o `E=tinta | C=tenue`) cambia los datos y las barras. `data-rotulo-media`, `-mediana` y `-moda` (`no` deja solo la cifra); `data-decimales` y `data-decimales-mediana`. `cifras=no` quita las cifras de la media y la mediana.
    - **Nombres.** `data-nombres="no"` los quita y `data-nombres-en="arriba"` los pone sobre cada recta. Un solo vector sin grupo también vale: `data-valores="DATOS.notas.valores"`.
    - **Tamaño del punto.** Sale del alto de la franja: con 14 datos iguales, `data-alto-franja="150"` da puntos de 6 px de radio, y 110, de 4,5.
  - **El histograma con el centro.** Las mismas opciones con `vista=histograma`: la mediana, con su cifra arriba; la media, con su apoyo y su cifra abajo. Si caen en el mismo lugar, las dos líneas van juntas, cada una con su color. `data-clase` acepta una ruta.
  - **Datos en vivo.** `Motor.controlador(fig).valores([…])` (o `{ A: […], B: […] }`; puede cambiar la cantidad) recalcula barras, media y mediana al instante, y dura al volver. Fijar `data-tope`, `data-decimales` y `data-decimales-mediana`. `calculo()` da las cifras (y `modas`) y `.escuchar((c, d) => …)` las entrega en cada cuadro (`d.origen`: `inicio`, `paso`, `mano`, `vuelta` o `valores`). `.medidas()` da la altura de cada recta (`rectaRel`, de 0 a 1), para alinear una tabla.
    - **Con dos deslizadores** (una figura solo sigue a una perilla): en el `.js` de la clase se oye `motor:perilla` de las dos, se mezclan las listas y se llama `valores()`. No se pone `data-perilla` en la figura. Ejemplo con uno: `35-recta-centro.js`.
  - **Partes nuevas.** `path.apoyo.g-<grupo>`, `line.linea-centro.media` y `.mediana`, `text.cifra-centro.media` y `.mediana`, `path.llave-mitad`, `text.cuenta-mitad`, `g.moda`, `text.valor-dato`, `line.viga`. Prueba: `muestrario-figuras`, D135 a D139.
- **`figure.arbol` (6 dic; GAP B de la Clase 15; esquema de la meta).** Árbol de decisión horizontal que se escribe una vez en `datos/esquemas.js` (`raiz`, `nodos: [{ id, texto, ramas: [{ rotulo, va }], nota }]` (la `nota`, desde el 7 dic, es un texto pequeño bajo la caja para lo que no merece rama, como «Si es ordinal: U de Mann-Whitney»), `hojas: [{ id, texto }]` y `caminos: { student: 'cuanti:Sí normal:Sí homog:Sí' }`) y se usa con `data-esquema`. Las hojas van en la última columna y una hoja puede recibir ramas de varias preguntas. Va en tinta y tenue.
  - **Estados.** `camino=student` (un nombre de `caminos`, una hoja con todos sus caminos, o tramos `nodo:rama`; varios con `+`, como `mw+mwOrdinal`): las ramas se dibujan una tras otra en el principal y a 6 px. Con `atenuar=auto`, lo demás baja al 60 % solo cuando el camino llega a una hoja, así un camino a medias (`camino=cuanti:Sí`) no apaga el resto. `foco=<nodo>` deja esa pregunta y sus ramas y baja lo demás. `ver=si|no`.
  - **Tamaño.** El árbol de tres preguntas de la Clase 15 mide unos 1280 px de ancho con letra de 26 px: va en C3 o a todo el ancho. `data-ancho-nodo` (220) y `data-ancho-hoja` (210) lo ajustan. Un rótulo con paréntesis se parte en dos renglones.
  - **Partes para los verbos.** `g.nodo.n-<id>`, `g.hoja.h-<id>` y `g.rama.r-<nodo>-<k>` (la rama k de ese nodo, desde 1). Ejemplo vivo en `08-grupos-arbol.*` (D53 a D56), con un segundo árbol de otro tema (pruebas de relación).
  - **La hoja con su análisis y el atenuado (17 dic; puerta 3 de la Clase 6 de Estadística PUJ 2027-1).** Una hoja con `detalle` (`hojas: [{ id, texto, detalle }]`) lleva una segunda caja a su derecha, unida por un tramo corto: la pregunta en la hoja y el análisis al lado. Vive en el mismo `g.hoja` (`rect.detalle-hoja`, `path.tramo-detalle`, `text.texto-detalle`), así que se enciende y se atenúa con ella; su ancho máximo es `anchoDetalle` (por defecto, el de la hoja). `atenuado` (en el esquema o `data-atenuado`, de 0 a 1) es el nivel de lo que no se prende en esa figura; sin él, el 60 % de siempre, y en la lectura nada se atenúa. Prueba: `muestrario-figuras`, D58 (`#ar-detalle`).
  - **El árbol que crece (`visibles`, 17 dic; ronda 3 de la Clase 6).** `data-visibles="cuali cualiCuali"` (o una referencia a `DATOS`, como `DATOS.esquemas.unidad2.crece.clase6`) deja solo esas hojas y lo que lleva a ellas, sin parte atenuada; una pregunta sin ramas sale. Las ramas conservan su número de siempre, así los caminos por número no cambian. Solo en el árbol horizontal. Prueba: `muestrario-figuras`, D59 (`#ar-visibles`).
  - **La forma final (`forma`, 18 dic; ronda 4 de la Clase 6, decisión del docente: «la forma no cambia, solo lo que se ve»).** Con `data-forma="final"` (o `forma: 'final'` en el esquema) y `data-visibles`, el árbol se arma entero, con la forma de la última clase, y lo que no está en `data-visibles` queda en su lugar pero invisible (`visibility="hidden"` en sus hojas, en las preguntas que solo llevan a ellas y en sus ramas). Sin `data-forma` (o con `data-forma="crece"`, que manda sobre el esquema), el árbol crece como antes. Con cinco filas, las hojas y las cajas del análisis tienen que ser anchas para no pasar de tres renglones, o la letra baja de 26 px (en la Unidad 2: 180, 500 y 290). Prueba: `muestrario-figuras`, D124 (`#ar-forma-final`).
  - **Rótulos de rama en dos renglones** si traen un paréntesis («Sí (p > 0,05)») o, desde el 18 dic, dos puntos («Una: su distribución» → «Una:» y «su distribución»).
  - **El espacio duro no parte el renglón** (18 dic; también en `figure.cadena`): «100\u00a0%» queda junto.
- **`figure.arbol` vertical: la jerarquía que crece, con bandejas (11 dic; GAP B de la Clase 3 de Estadística PUJ 2027-1; esquema de la meta).** Con `orientacion: 'vertical'` en el esquema (o `data-orientacion="vertical"`), el mismo esquema de nodos y hojas se dibuja de arriba abajo: los tipos de variables, cuantitativas en discretas y continuas, refuerzo y castigo, las fuentes de evidencia de validez. El árbol horizontal de la Clase 15 sigue igual.
  ```html
  <figure class="arbol" id="tipos" data-esquema="DATOS.esquemas.tipos" data-ocultos="nominal ordinal"
          data-estados="entra=cuali | entra=cuanti | foco=cuali | foco=no; bandejas=cuali cuanti" data-pasos-en="1.1 1.2 1.3 3.0"></figure>
  ```
  - **Dibujo.** Todas las cajas del mismo ancho (`data-ancho-nodo`, 300 como máximo) y letra de 28 px (`data-letra`). **Cada hoja va a su profundidad**, así una hoja de la segunda fila no se mueve cuando otra rama crece (`hojasEnSuProfundidad: false` las lleva todas a la última fila). Una caja sin hijos a la vista se dibuja como hoja y se vuelve nodo cuando le llegan. Las ramas pueden llevar rótulo, y `raiz` es el título sobre la primera caja. Medidas: `data-hueco` (36, entre columnas) y `data-fila` (64, entre filas).
  - **Crece por estados.** `entra=<cajas>` y `sale=` (también una rama, «nodo:número», o `todo`): la rama crece desde el padre y después aparece la caja. **Lo que entra en algún estado empieza oculto**, y `data-ocultos` suma lo que esta aparición nunca muestra. El lugar de cada caja es fijo: lo oculto guarda su sitio. Siguen `camino=`, `foco=`, `atenuar=` y `ver=`.
  - **Bandejas.** `bandejas=<cajas>|no` (o `data-bandejas`, para que estén desde la entrada) pone una bandeja bajo esas cajas, donde caen las tarjetas (abajo, en `interaccion.js`). Cada bandeja pide `data-ancho-bandeja` (420) a sus columnas y todas llegan al mismo fondo (`data-alto-bandeja`, 360, la más corta). Al ponerlas o quitarlas, las mismas cajas se corren a su lugar y el dibujo crece hacia abajo (TRANSFORMAR, 0,8 s). La bandeja de un nodo sin hijos a la vista cubre todas sus columnas.
  - **Bandejas en renglones (22 dic).** `data-bandejas-en="renglones"` dibuja el árbol vertical como un índice: una caja por renglón, los hijos corridos bajo su padre y la bandeja a la derecha de su caja. Sirve cuando lo que cae es largo. Aquí `data-ancho-bandeja` vale 900, `data-alto-bandeja` 150 y `data-hueco` 18 si no se escriben. Estados, caminos, `recuadro=` y arrastre son los mismos. Prueba: `muestrario-figuras`, D131.
  - **En un escenario** el dibujo va arriba y centrado en su caja y **no crece más allá de su tamaño natural** (la letra queda en 28 px si cabe); `data-escala="libre"` lo deja llenar la caja. Con tres bandejas de 420 mide unos 1350 px de ancho.
  - **Un estado puede ser una ruta a su texto** (vale para todas las figuras de `datos.js`): `data-estados="DATOS.esquemas.tipos.momentos.dosRamas | …"`.
  - **Partes para los verbos.** Las del árbol, más `g.bandeja.b-<id>` con `rect.marco-bandeja` y, en HTML, `div.bandeja-caja.b-<id>` (con `data-bandeja="<id>"`), dentro de `div.arbol-capa`, que va encima del dibujo y a su escala. `Motor.controlador(fig).bandeja(id)` da esa caja y `.medidas()`, el ancho, el alto y las bandejas.
  - **El recuadro sobre una bandeja (`recuadro=<cajas>|no`; 13 dic, cosecha de la Clase 3b de Estadística PUJ 2027-1).** Un recuadro de 4 px en el principal encierra la bandeja de esas cajas con lo que cayó en ella, a 6 px de su borde. Entra y sale con un fundido, pasa de una bandeja a otra y se reconstruye al ir y al volver. Sirve donde CONTENER no mide (sobre las tarjetas chicas). Parte: `div.recuadro-bandeja.b-<id>` en la capa HTML; se crea solo para las cajas que lo usan. Ejemplo: `data-estados="recuadro=ninguno" data-pasos-en="8"`. Ojo: en una diapositiva, si el árbol fija su paso con `data-pasos-en` y va antes que las tarjetas en el HTML, las tarjetas también fijan los suyos (`data-pasos-en="1 2 … 7"`), porque las piezas sin paso fijo siguen al último número visto. Prueba: `muestrario-figuras`, D101 (`23-cosecha-clase3b`).
  - **Límites.** Las bandejas son solo del árbol vertical y de un `<figure>` (no de un `svg` anidado). En vertical, una hoja con dos padres cuelga del más profundo y su otra rama puede cruzar cajas. Prueba: `muestrario-figuras`, D63 a D67 (`11-arbol-tarjetas`), con otro tema (aprendizaje asociativo).
- **`figure.escala`: las escalas de respuesta (11 dic; GAP A y F de la Clase 3 de Estadística PUJ 2027-1).** La escala de respuesta de un instrumento, con su rótulo y sus extremos, una marca por persona y la casilla «Se registra» que la sigue: la intensidad del dolor, una escala de satisfacción, la Likert, el diferencial semántico o el formato de respuesta de un ítem. Los datos de cada escala se escriben una vez y vuelven con `data-esquema`:
  ```html
  <figure class="escala" id="verbal" data-esquema="DATOS.dolor.escalas.verbal" data-personas="DATOS.dolor.personas"
          data-estados="marca=a | marca=b | resta=a b | negar=si" data-pasos-en="1 2 3 4"></figure>
  <figure class="escala" id="eva" data-esquema="DATOS.dolor.escalas.analogica" data-personas="a b" data-registra="no"
          data-estados="marca=a:57 | marca=b:32 | comparar=a b; arrastrar=b"></figure>
  ```
  - **Tipos** (`tipo`, o sale de los datos). `verbal`: `categorias` («No dolor | Dolor leve | …»), con `registro` (lo que se registra de cada una, «no dolor | leve | …») y un tinte que sube (`tinte`: principal, secundario, tinta o `no`). `numerica`: casillas de `de` a `a` con `salto`. `analogica`: una línea de `mm` (100) con su `unidad`, y «0» y «100 mm» bajo los topes. Las dos últimas llevan `extremos` a los lados («No dolor | El peor de los dolores», partidos a `ancho-extremos`, 210).
  - **Medidas.** `ancho` (1400) es todo el dibujo y la letra va a 28 px a escala 1: lado a lado, cada escala con `data-ancho="790"`. `registra="no"` quita la casilla; `rotulo-registra="no"` quita solo su rótulo (para ponerlo una vez en tres escalas apiladas). `anotacion="si"` guarda las filas de la cota y del rótulo aunque esa aparición no las use, así el dibujo mide lo mismo. Las tres escalas apiladas del muestrario miden unos 226, 164 y 202 px de alto con 1400 de ancho.
  - **Número, vertical y letra (22 dic).** Tres opciones, apagadas si no se piden:
    - `data-numeros="si"` en la verbal pone el número de cada opción (1, 2, 3…) dentro de su casilla; la casilla queda sin tinte, salvo que se pida con `data-tinte`. En la numérica ya venía, y `"no"` lo quita.
    - `data-disposicion="vertical"` pone una opción por renglón: la casilla y, a su derecha, la palabra (en la numérica, los extremos). `data-alto-fila` agranda el renglón (84). La marca se arrastra de arriba abajo; la cota y la comparación van a la izquierda. No va con la analógica ni con `data-filas`.
    - `data-letra="36"` es el tamaño mínimo de toda su letra, en unidades del dibujo; sirve también con `data-filas`.
    - Prueba: `muestrario-figuras`, D129 y D130.
  - **Personas.** `data-personas="a b"` (la primera en el principal, la segunda en el secundario y las demás en tinta), `a=secundario`, o la lista de los datos (`[{ clave, tono, verbal, numerica, analogica }]`; una sola con `DATOS.dolor.personas[0]`). Con la lista, `marca=a` toma el valor de esa persona para el tipo de la escala.
  - **Estados.** `marca=a:moderado b:leve` (la casilla por su clave, que es su registro sin tildes ni espacios, o por su número; en las otras, el valor; `a:no` la quita): la marca aparece o se desliza, y la casilla «Se registra» escribe la palabra, el número o «57 mm». `cota=a` (del comienzo de la escala a la marca; crece, ESCALAR). `comparar=a b` (numérica y analógica: dos guías, el tramo y «57 − 32 = 25 mm más», COMPARAR; `data-sufijo-comparar`). `resta=a b` («moderado − leve» entre las dos marcas) y `negar=si` (la tacha, NEGAR). `atenuar=resto` (las casillas sin marca al 60 %), `atenuar=todo` (la escala entera) o `no`. `arrastrar=<personas>|no` y `ver=si|no`. Cada uno tiene su `data-*` para el estado inicial.
  - **Arrastre con tutorial tácito.** Una marca nombrada en `arrastrar` va guiada mientras queden estados con `marca=` para ella; desde el último queda libre, con un aro (o el marco punteado), y late una vez. Se arrastra con el ratón o el dedo, con las flechas (con el foco en la marca) o tocando la pista, que lleva ahí la marca libre más cercana; en la verbal y la numérica salta de casilla en casilla. Lo hecho a mano dura hasta el próximo cambio de paso, y la casilla, la cota, el tramo y su rótulo se recalculan. Para que una marca quede libre más tarde que su último `marca=`, se pone `arrastrar=b` en ese estado y no en `data-arrastrar`.
  - **Partes para los verbos.** `g.marca.m-<persona>` (`.tono-…`; `rect.marco`, o `line.trazo` y `circle.cabeza`), `g.casilla.c-<clave>` (en la numérica, `c-1` a `c-11`) con `rect.cuadro` y `text.palabra` o `text.numero-casilla`, `path.linea-escala`, `text.extremo`, `g.registra` con `text.valor-registra.r-<persona>`, `g.cota`, `g.comparar` (`line.tramo`, `text.rotulo-comparar`) y `g.resta` (`text.rotulo-resta`, `line.tachado`).
  - **JS.** `Motor.controlador(fig)` da `aplicar('marca=a:6', tl, at)`, `estado()`, `poner('b', 40)`, `calculo()` (`{ tipo, valores, registros, diferencia }`), `medidas()` y `escuchar((valor, d) => …)`, con `d.persona`, `d.texto`, `d.valores` y `d.origen` (paso, mano o vuelta). Eventos `motor:perilla` y `escala:cambio`. Las frases `data-vivo` son solo de las `.perilla`: aquí la frase la escribe quien escucha.
  - **Límites.** Un texto de un estado no lleva «|» ni «=». En la verbal no hay `comparar` (avisa). Dentro de un escenario cada escala necesita su `data-caja`, y se encoge si la caja es más baja que el dibujo. Prueba: `muestrario-figuras`, D69 (las tres apiladas en un escenario, con una persona) y D70 (verbal y analógica con dos personas), con otro tema (la satisfacción con un servicio).
- **`figure.medida`: la recta de medida, «la recta con su cero» (11 dic; GAP A de la Clase 4 de Estadística PUJ 2027-1; esquema de la meta).** Una regla horizontal con su unidad, o varias en paralelo sobre una misma propiedad, y una marca por caso que lee su valor: una nota, un año, un puntaje directo con su T y su percentil, un puntaje *z* (restar la media corre el cero), Celsius y Kelvin. Los datos de cada regla se escriben una vez y vuelven con `data-esquema`:
  ```html
  <figure class="medida" data-esquema="DATOS.medidas.hermanos" data-estados="foco=valores | foco=no; marca=h:0>1>2>3 | negar=2,5; marca=h:3; arrastrar=h"></figure>
  <figure class="medida" data-esquema="DATOS.medidas.nota" data-estados="marca=n:4,0>4,5>3,8>4,25 | dominio=4 5; marca=n:4,15 | dominio=4,1 4,2; marca=n:4,152 | dominio=no; arrastrar=n"></figure>
  <figure class="medida" data-esquema="DATOS.medidas.anio" data-inicial="marca=a b; diferencia=a b; veces=a b" data-estados="cero=500 | cero=0; arrastrar=cero"></figure>
  <figure class="medida" data-esquema="DATOS.medidas.dinero" data-estados="marca=a b; veces=a b | cero=intenta; arrastrar=b cero"></figure>
  <figure class="medida" data-esquema="DATOS.medidas.calificaciones" data-casos="DATOS.medidas.calificaciones.estudiantes"
          data-estados="desempeno=0,5>0,8 | desempeno=0; piso=si; arrastrar=desempeno | desempeno=no; piso=no; marca=e1 e2 e3; atenuar=r110 r0100 | diferencia=e1 e2 | bajo-piso=si"></figure>
  ```
  - **Tipos.** `discreta` (`tipo`, o `salto` sin `decimales`): un punto por valor y la marca salta de uno al siguiente. `continua`: rayas menores, la marca se desliza con `decimales` (hasta `decimales-min`, 1: «4,0», «4,15», «4,152») y la escala se estira con `dominio=`. Sin tipo, es continua.
  - **La regla.** `de`, `a`, `marcas-cada` (el paso de los números; si falta, sale solo), `unidad` (al final de la regla y en el rótulo de la diferencia), `nombre`, `menores="no"`, `piso` y `techo` (dos topes con su rótulo; `rotulo-piso`, `rotulo-techo`) y `bajo-piso` (cuánto sigue la propiedad a la izquierda del piso, en unidades de la regla).
  - **El cero.** Con `cero` en un valor (casi siempre 0) la regla lleva un **tirador** en su cero, y sigue a los dos lados. `cero=500` corre la numeración mientras las marcas se quedan en su lugar y sus lecturas se recalculan; `cero=300>0` va y vuelve en un mismo paso. Límites `cero-de` y `cero-a`; `cero-paso` es lo que corre con las flechas y `cero-salto`, el grano al arrastrar. Con `cero="fijo"` lleva un **candado**: `cero=intenta` hace temblar el tirador, con una cruz breve, y vuelve (lo mismo si se arrastra con `arrastrar=cero`).
  - **Varias reglas en paralelo.** `reglas = [{ clave, rotulo, de, a, decimales, marcasCada }]`, alineadas en el piso y en el techo.
  - **Cada escala en su rango, y después alineadas (14 dic; puerta 3 de la Clase 4 de Estadística PUJ 2027-1, la D11).** `alinear=valores 0 12` pone cada regla en paralelo en su rango sobre un eje de valores común: la de 0 a 5 empieza antes que la de 1 a 5, y la que se pasa del eje sigue con una flecha y «… 100». `alinear=no` las lleva a piso con piso y techo con techo (TRANSFORMAR, 1,2 s); las marcas viajan con su regla. En `data-inicial` entran ya en su rango. Una regla de **letras** (`letras: "D I A S E"`, de la más baja a la más alta) va de 1 a n, se lee con su letra (también el desempeño) y no se mueve con `alinear=`. **`data-fila`** es la distancia entre reglas (106 por defecto, 80 como mínimo; con marcas, 96 o más para que la cabeza no tape los números de la regla de arriba). Prueba: `muestrario-figuras`, D104 (`25-medida-alinear`). `desempeno=0,5>0,8` es la marca que las cruza (0 en el piso, 1 en el techo) y lee su valor en cada una; su tono va en `desempeno: { tono }`. Cada caso nombra su regla (`regla`) y su rótulo va con su valor («Ana · 30»). Aquí no hay cero, dominio, copias, `negar` ni `resaltar` (avisa).
  - **Medidas.** `ancho` (1400) es todo el dibujo y la letra va de 26 a 28 px a escala 1. Una sola regla mide de 150 a 330 px de alto, según lleve nombre, tirador, copias y tramo; `anotacion="si"` guarda las filas de las copias y del tramo aunque esa aparición no las use, así el dibujo mide lo mismo. Tres reglas en paralelo miden unos 350 px.
  - **Casos.** `data-casos="a b"` (la primera en el principal, la segunda en el secundario y las demás en tinta), `a=secundario`, o la lista de los datos (`casos`, `personas` o un solo objeto en `marca`: `{ clave, valor, tono, rotulo, regla }`). **El valor de una marca es su lugar sobre la regla con el cero en 0**; su lectura es ese lugar menos el cero.
  - **Estado inicial.** Va en `data-inicial`, escrito como un estado (`data-inicial="marca=a b; diferencia=a b"`). No hay `data-marca` ni `data-negar`, porque esas palabras ya son claves de los datos de la clase.
  - **Estados.**
    - `marca=a:1000 b` (`b` sola toma su valor de los datos; `h:0>1>2>3` es un camino; `a:no` la quita) y `tono=a:tinta b:principal`.
    - `cero=…` y `dominio=4 5|no` (TRANSFORMAR).
    - `diferencia=a b|no`: el tramo entre dos marcas con «1000 años» (COMPARAR), que no cambia al correr el cero. En paralelo lleva dos guías y no lleva rótulo (`rotulo-diferencia`).
    - `veces=a b|no`: desde el cero (o el piso), copias del tramo hasta `a`, una tras otra hacia `b`, con «× 2» (MULTIPLICAR), que se recalcula con el cero. Con `veces=a c, b c` son dos filas y la primera baja al 60 %.
    - `negar=2,5` tacha ese punto de la regla, sin cifra; `negar=veces` tacha las copias y su «× 2»; `negar=no` quita los dos.
    - `resaltar=2 3|no`: un recuadro en ese tramo (en la continua, lleno en el principal; en la discreta queda vacío).
    - `puntos=4 4 6|+6|no`: **el diagrama de puntos (13 dic; puerta 3 de la Clase 4 de Estadística PUJ 2027-1).** Un punto pequeño por valor, por encima de la cabeza de la marca, que se apila cuando el valor se repite (APARECER). `puntos=4 4 6` pone la lista entera, en tinta; `puntos=+6` suma uno, que queda en el principal (el último que llegó), y `puntos=no` los quita. Si en el mismo estado la marca viaja (`marca=h:0>1>2>3; puntos=+3`), el punto aparece cuando la marca llega: «deja su punto». En la continua, cada punto va en su decimal. La cifra de la marca cae sobre la pila de su valor: con puntos, `cifras=no`. Hasta dos puntos apilados caben sin cambiar el alto del dibujo (tres, si la figura lleva dos marcas); con más, la regla baja 19 px por punto. Solo en una regla (sin `data-reglas`). Parte: `g.apilados` con `circle.dato` (`.ultimo`).
    - `rangos=18 30 50 80|si|no`: **los rangos (14 dic; puerta 3 de la Clase 4 de Estadística PUJ 2027-1, la D21).** Bandas bajo la regla entre esos límites (cuatro límites dan tres bandas), cada una con su rótulo y la cuenta de los puntos que caen en ella. Los puntos del diagrama (`puntos=`) bajan a su banda uno tras otro y se alinean en el centro, así pierden su lugar exacto (TRANSFORMAR), y la cuenta sube con cada punto que llega. `rangos=no` devuelve los puntos a la regla; si cambian los límites, vuelven y bajan de nuevo. `rangos=si` toma las bandas de `rangos = [{ de, a, rotulo }]` en los datos, que también dan el rótulo de cada banda; sin rótulo sale «18–30». El límite de arriba queda fuera de la banda, salvo en la última. Un punto que llega con las bandas puestas (`puntos=+30`) aparece en la suya. `puntos=DATOS.…` toma la lista de los datos. Sirve para agrupar una variable en clases: histogramas y tablas de frecuencias. Suma unos 150 px al alto del dibujo (22 más por renglón si los puntos de una banda no caben en uno). Solo en una regla, y el estado debe estar en `data-estados` o en `data-inicial`, porque ahí se guarda su espacio. `calculo().rangos` da `[{ de, a, cuenta }]`. Partes: `g.rangos` con `g.rango.b-<n>` (`rect.caja-rango`, `text.rotulo-rango`, `text.cuenta-rango`). Prueba: `muestrario-figuras`, D105 y D106 (`26-medida-rangos`; los minutos del trayecto y el precio de un almuerzo).
    - `dominio=0 6` **también más allá de `de` y `a` (13 dic)**: la regla, discreta o continua, se estira hasta ahí y sus marcas y puntos llegan a esos valores; `dominio=no` la devuelve.
    - `bajo-piso=si|no`, y `piso=si|no` o `techo=si|no` (un recuadro en los pisos o en los techos).
    - `candado=no|si`: **el candado se va (14 dic; cosecha de la Clase 4 de Estadística PUJ 2027-1, la D21).** Con `data-cero="fijo"`, el dibujo del candado se va o vuelve con un fundido y la raya del cero se queda (el cero sigue fijo). Sirve cuando el mismo número deja de ser un cero absoluto según lo que se mida (los aciertos como conteo y como medida de la memoria). También va en `data-inicial`; sin `candado=` nada cambia. Prueba: `muestrario-figuras`, D108.
    - `atenuar=<marcas, reglas, desempeno>|todo|no`, `foco=valores|regla|no` (los valores o la línea toman el principal), `cifras=si|no`, `arrastrar=<marcas> cero desempeno|todas|no` y `ver=si|no`.
  - **Arrastre con tutorial tácito.** Como en `figure.escala`: una marca, el tirador (`cero`) o el desempeño van guiados mientras queden estados que los muevan, y desde el último quedan libres, con un aro, y laten una vez. Se arrastran con el ratón o el dedo y con las flechas (con Mayús, diez pasos). Lo hecho a mano dura hasta el próximo cambio de paso, y las lecturas, el tramo y el «× 2» se recalculan. El arrastre es una pieza común del módulo (`asasDe`), que `figure.escala` todavía no usa.
  - **Partes para los verbos.** `g.regla.r-<clave>` (`path.linea-regla`, `g.ticks` con `line.tic`, `circle.punto` y `text.numero`, `text.unidad`, `g.piso`, `g.techo` y `g.tirador`, con `.candado` si está fijo), `g.marca.m-<caso>` (`.tono-…`; `line.trazo`, `circle.cabeza`, `text.cifra-marca`), `g.tramo` (`line.cuerpo`, `text.rotulo-tramo`), `g.copias` (`g.fila.f-1`, con `line.copia`, `text.rotulo-veces` y `line.tachado`), `path.negado`, `g.resaltar`, `g.bajo-piso`, `rect.recuadro-piso`, `rect.recuadro-techo` y `g.desempeno` (`text.lectura`).
  - **JS.** `Motor.controlador(fig)` da `aplicar('cero=500', tl, at)`, `estado()`, `poner('b' | 'cero' | 'desempeno', v)`, `calculo()` (`{ cero, valores, posiciones, diferencia, veces, desempeno, lecturas }`), `medidas()` y `escuchar((valor, d) => …)`, con `d.quien` (la marca, `cero` o `desempeno`), `d.texto`, `d.origen` (paso, mano o vuelta) y lo de `calculo()`. Eventos `motor:perilla` y `medida:cambio` (este sirve en el `preparar` de la diapositiva, cuando la figura todavía no tiene controlador). La frase viva la escribe quien escucha.
  - **Límites.** Un tirador y una sola fila de copias por pareja; el cero y el dominio no se combinan. Las rayas y los números de una sola regla se vuelven a dibujar cuando cambian el cero o el dominio, así que no sirven de actores de un verbo que dure (los demás sí). En una regla angosta los números se saltan solos. Dentro de un escenario la figura necesita su `data-caja`. Prueba: `muestrario-figuras`, D78 a D81 (`14-medida-media`), con otro tema (los goles y el tiempo de una carrera, Celsius y Kelvin, una prueba de vocabulario y tres reglas para un mismo desempeño). El diagrama de puntos y el dominio que estira la discreta: D102 y D103 (`24-puntos-medida`; los libros leídos en un año y las horas de sueño).
- **`figure.escala` con filas y perfil (11 dic; GAP A de la Clase 3b de Estadística PUJ 2027-1).** Con `data-filas`, la misma figura apila varias filas con una sola escala numérica y las casillas en las mismas columnas, y une las marcas de cada persona con una línea quebrada, su perfil. Sirve para los pares de un diferencial semántico bajo su concepto, para el perfil de medias de dos grupos en las subescalas de un instrumento y para los pares de Osgood de una palabra:
  ```html
  <figure class="escala" id="dif" data-esquema="DATOS.esquemas.diferencial" data-concepto="DATOS.gaseosa.concepto"
          data-filas="DATOS.gaseosa.pares" data-personas="DATOS.gaseosa.personas" data-respuestas="DATOS.gaseosa.respuestas"
          data-estados="marca=a | perfil=a | marca=b; perfil=a b; atenuar=a | atenuar=no; foco=agradable | foco=no"></figure>
  ```
  - **Datos.** `filas` es una lista `[{ clave, extremos: "Saludable | Dañina" }]` (o `[{ clave, nombre }]`, con un solo rótulo a la izquierda), o un texto con «;» entre filas (`"Buena | Mala; fuerte=Fuerte | Débil"`). `concepto` (o `nombre`) es el rótulo común, centrado sobre las casillas. La escala es numérica: `de` (1), `a` (7) y `salto`. `personas` como en la de una fila (también `[{ clave, nombre, tono }]`), y sus valores por fila en `respuestas` (`{ a: [6, 2, 1, 2] }`) o en `valores` de cada persona.
  - **Números.** `numeros="no"` deja las casillas vacías (el número sigue saliendo en «Se registra»), `numeros="arriba"` los escribe una vez, sobre la primera fila, y `si` (por defecto) en cada casilla. `numeros="no"` vale también en la numérica de una sola fila.
  - **La marca.** Con valores enteros es el marco de la casilla (dos personas en la misma: el segundo marco va por fuera). **Con decimales** (medias) es un punto, que cae entre casillas (dos en el mismo lugar: el segundo es un anillo), y «Se registra» escribe los decimales que traen los datos (`decimales`). `forma="punto|marco"` lo fuerza.
  - **Medidas.** `ancho` (1400), `alto-fila` (96; crece si un extremo ocupa dos renglones), `ancho-extremos` (260, donde se parten), `registra="no"`, `rotulo-registra` («Se registra», una vez arriba; «Media») y `ancho-registra`. Cuatro filas con concepto miden unos 500 px de alto. `data-ocultas="cercano"` empieza sin esas filas (guardan su lugar).
  - **Estados.** `marca=a` (todas sus filas, con los valores de los datos, en cascada de arriba abajo), `marca=a:6 2 1 2` (uno por fila; «-» deja esa fila como está y «no» la quita), `a:no` y `no`. `perfil=a b|todas|no`: la línea se dibuja de arriba abajo (CONECTAR, 0,9 s), une solo las filas que se ven y tienen marca, y sigue a la marca que cambia o se arrastra. `foco=<fila>|extremos|casillas|registra|concepto|perfil|no`, o de una fila, `foco=agradable:extremos` (también `:casillas` y `:registra`): un recuadro en el principal y lo demás al 60 % (`perfil` no lleva recuadro). `atenuar=<personas>|todo|no`: las marcas, el perfil y los números de esas personas al 60 %. `entra=<filas>|todas` y `sale=`. `arrastrar=<personas>|no` (tutorial tácito, como en la de una fila; cada marca se mueve en su fila, con el ratón, las flechas o un toque en la fila) y `ver=si|no`. Cada uno tiene su `data-*` para el estado inicial, salvo `entra` y `sale`.
  - **Partes para los verbos.** `g.fila.f-<clave>` (con `g.extremos`, `g.casillas` > `g.casilla.c-<n>` y `g.registra`), `g.perfil.p-<persona>` (`path.linea-perfil`, `circle.nudo`), `g.marca.m-<persona>.mf-<fila>`, `text.concepto-escala`, `text.valor-registra.r-<persona>` y `rect.foco-escala`.
  - **JS.** `Motor.controlador(fig)` da `aplicar`, `estado()`, `poner('a', 'dulce', 3)`, `escuchar((valor, d) => …)` (con `d.persona` y `d.fila`), `medidas()` (con la *y* de cada fila) y `calculo()`: `{ filas, valores, registros, medias, diferencias }` (las diferencias por fila, con dos personas).
  - **Límites.** Solo la numérica tiene filas: todas comparten `de`, `a` y `salto`, y no hay `cota`, `comparar`, `resta` ni `negar` (avisa). El recuadro del foco es del principal, igual que la primera persona. Si dos perfiles pasan por los mismos puntos, sus tramos se tapan. El «;» separa filas en el texto de `data-filas`, así que dentro de `data-estados` las filas van por ruta o en el esquema. En un escenario necesita su `data-caja`, y la letra baja de 26 px si la caja es más angosta que `ancho`: se reduce `ancho`, no la caja. Prueba: `muestrario-figuras`, `15-escala-perfil`, con otros temas (las medias de dos grupos en cinco subescalas y los pares de Osgood de «Hogar»).
- **`figure.escalera`: la escalera acumulativa (11 dic; GAP B de la Clase 4 de Estadística PUJ 2027-1; esquema de la meta).** N peldaños de abajo arriba, alineados a la izquierda. Cada peldaño es una barra de segmentos: los de los peldaños de abajo, en tinta, y el suyo, con su símbolo, en el principal. Así la escalera sube hacia la derecha y cada peldaño conserva lo de los de abajo: las escalas de medida con sus operaciones, la taxonomía de Bloom, lo que permite concluir cada diseño. El nombre va a la izquierda y, a la derecha, columnas de texto con su encabezado. Se escribe una vez en `datos/esquemas.js` y vuelve con `data-esquema`:
  ```js
  escalera: { peldanos: [{ clave: 'nominal', nombre: 'Nominal', ops: '= ≠' }, { clave: 'ordinal', nombre: 'Ordinal', ops: '> <' }],
              columnas: { d24: { encabezados: ['Qué se puede decir', 'Ejemplo'], nominal: ['…', '…'], ordinal: ['…', '…'] } },
              momentos: { debut: 'entra=nominal ordinal; foco=ordinal', d24: 'columnas=DATOS.esquemas.escalera.columnas.d24' } }
  ```
  ```html
  <figure class="escalera" data-esquema="DATOS.esquemas.escalera" data-estados="entra=nominal | entra=ordinal | foco=ordinal; atenuar=resto"></figure>
  <figure class="escalera" data-esquema="DATOS.esquemas.escalera" data-ancho="1640" data-caja="2 16 96 72" data-pasos-en="1.1 1.2 4.0"
          data-estados="columnas=d24; celdas=nominal; foco=nominal; atenuar=resto | celdas=+ordinal; foco=ordinal; atenuar=no | DATOS.esquemas.escalera.momentos.d27"></figure>
  ```
  - **Esquema.** `peldanos`, de abajo arriba (`[{ clave, nombre, ops }]`; sin `ops` el segmento va vacío). `columnas` es el diccionario de conjuntos de columnas (`{ encabezados: […], <clave del peldaño>: […], anchos }`) y `momentos`, textos de estados que se usan por su ruta. Las demás claves no estorban.
  - **Medidas.** `ancho` es todo el dibujo: sin columnas, el natural (nombres y barra), y con columnas, 1640 si no se dice. `segmento` es el ancho de cada segmento (si falta, el del símbolo más ancho más 30, con 64 de mínimo) y `alto`, el mínimo de cada peldaño (64). El alto real lo dan los renglones de la celda más larga de todos los conjuntos que esa aparición usa (o `lineas`), así los peldaños no cambian de tamaño al cambiar de columnas. `anchos="50 50; 36 26 38"` reparte las columnas (una lista por cada número de columnas); si falta, el reparto sale del texto más largo de cada una. `hueco` (32) y `letra` (28; nunca bajo 26). Los nombres van a 30 px y los símbolos a 28. Con los cuatro peldaños de las escalas y sin columnas mide unos 480 × 270 px; tres peldaños con tres columnas en 1640 px miden unos 270 px de alto.
  - **Estado inicial.** Va en `data-inicial`, escrito como un estado o como la ruta a un momento (`data-inicial="DATOS.esquemas.escalera.momentos.d27"`). No hay `data-columnas` ni `data-foco`, porque `columnas` ya es una clave de los datos. Los peldaños están todos desde la entrada, salvo los que entran en algún estado y los de `data-ocultos`.
  - **Estados.**
    - `entra=<peldaños>|todo` (SOPORTAR: cada uno se coloca sobre el anterior, de abajo arriba, con 0,28 s entre uno y otro) y `sale=<peldaños>`.
    - `foco=<peldaños>|no`: esos quedan con su segmento y su nombre en el principal y los demás pasan a tinta, sin bajar. Con `no`, cada peldaño lleva su segmento en el principal y los nombres van en tinta.
    - `atenuar=<peldaños>|resto|todo|no`: al 60 %, con sus celdas. `resto` son los que no tienen el foco.
    - `columnas=<clave del conjunto o su ruta>|no`: las que hay se van y entran las nuevas, con su encabezado (un fundido).
    - `celdas=<peldaños>|+<peldaños>|todas|no`: qué peldaños muestran sus celdas (por defecto, todas). Con `+` se suman, para que cada peldaño gane su frase en su paso.
    - `ver=si|no`.
  - **A quién se nombra.** Un peldaño por su clave, su nombre o `p1` (el de abajo), `p2`…
  - **Partes para los verbos.** `g.peldano.p-<clave>` (`.en-foco`, `.sin-foco`) con `text.nombre-peldano` y `g.segmento.s-<clave>` (`.propio` o `.heredado`; `rect.marco-segmento` y `text.simbolo`); `g.columnas > g.encabezado > g.celda.e-<n>` y `g.celdas.cel-<clave> > g.textos-celdas > g.celda.c-<n>`. Por ejemplo, el recinto sobre el segmento propio de Razón: `data-de="#esc .p-razon .segmento.propio"`.
  - **JS.** `Motor.controlador(fig)` da `aplicar('foco=razon', tl, at)`, `estado()` (`{ visibles, foco, atenuados, columnas, celdas, ver }`) y `medidas()` (`{ ancho, alto, natural, peldano, segmento, nombres, lineas, columnas }`), y el evento `escalera:cambio`. No tiene nada que se arrastre, así que no hay `escuchar`.
  - **Límites.** La geometría es fija para cada aparición: una figura sin columnas es más baja que otra con columnas, así que «el mismo dibujo» es la misma barra con los mismos segmentos, y para que midan igual se fija `alto` o `lineas`. Dentro de un escenario el dibujo se ajusta a su `data-caja`; si la caja es más angosta que `data-ancho`, la letra baja y `revisar` da error. Si una palabra no cabe en su columna, avisa. Un conjunto de columnas se nombra por su ruta o su clave, no se escribe en el estado. Prueba: `muestrario-figuras`, D85 a D87 (`16-escalera`), con otro tema (lo que permite concluir cada diseño, y la taxonomía de Bloom con seis peldaños sin símbolo).
- **`figure.base-bruto`: la base antes de resumirla (22 dic; antes local en la Clase 6).** Una fila por persona, en cascada, y al final «… 78 filas»: `data-filas="DATOS.prision.filas"` (lista de listas), `data-columnas="DATOS.prision.columnas"` (o «Persona | Delito | Meses»), `data-total="78"`, `data-cuantas` (8), `data-anchos` (en %) y `data-rotulo-filas`. Estado `columna=Meses|no`: la columna en el principal, con recuadro, y lo demás atenuado. La columna se nombra en español o por número (`columna=3`), también en la versión en inglés. Lleva línea entre filas. Prueba: `muestrario-figuras`, D144.
- **Preguntas en pastillas: `<ul class="lista en-pastillas grupo">` (22 dic; antes local en la Clase 6).** Una debajo de otra, centradas, con el principal y el secundario alternados (`.un-color`, todas en el principal). `--letra-pastillas` y `--hueco-pastillas`. Prueba: `muestrario-figuras`, D143.
- **`figure.tabla-esquema`: la ficha como tabla esquema (11 dic; GAP A y F de la Clase 3 de Estadística PUJ 2027-1; esquema de la meta).** Una banda «campo: valor» arriba y, debajo, una tabla con una fila por caso: la ficha de la variable, la tabla de operacionalización de una entrega o la tabla de especificaciones de una escala. Es HTML de solo lectura (no sale de `figure.registro`, que es para escribir números): ocupa el ancho de su caja, el texto se parte en su celda y la letra queda en 28 px.
  ```js
  ficha: { banda: [{ clave: 'concepto', nombre: 'Concepto' }, { clave: 'conceptual', nombre: 'Definición conceptual' }],
           columnas: [{ clave: 'pregunta', nombre: 'Pregunta' }, { clave: 'opciones', nombre: 'Opciones de respuesta' },
                      { clave: 'tipo', nombre: 'Tipo' }, { clave: 'escala', nombre: 'Escala' }],
           filas: 3, momentos: { vacia: 'tenue=tipo escala', tipo: 'tenue=escala; foco=tipo' } }
  ```
  - **Traspuesta (22 dic).** `data-traspuesta="si"`: cada columna pasa a ser un renglón, con su nombre a la izquierda, y cada fila (cada caso), una columna. Los datos y los estados se escriben igual (`foco=2` encierra el caso 2; `orden=opciones desc` mueve los casos a los lados). `data-anchos` trae entonces el ancho de los nombres y el de cada caso (`"24 38 38"`). Prueba: `muestrario-figuras`, D132.
  ```html
  <figure class="tabla-esquema" id="ficha" data-esquema="DATOS.esquemas.ficha" data-anchos="30 34 18 18" data-lineas="2"
          data-estados="DATOS.esquemas.ficha.momentos.vacia | llenar=concepto:El dolor; 1:pregunta:¿Dónde le duele? | DATOS.esquemas.ficha.momentos.tipo | llenar=1:tipo:Cualitativa | foco=no"></figure>
  ```
  - **Esquema.** `banda` y `columnas` («A | B», «clave=Nombre» o `[{ clave, nombre }]`), `filas` (un número, o sus claves), `anchos` (la proporción de cada columna), `lineas` (los renglones que guarda cada fila), `ancho` (el máximo, en px) y `letra`. Las claves del esquema que no son atributos (como `momentos`) no estorban.
  - **Estados.** `tenue=<lista>|no`. `foco=<lista>|no`: un recuadro en el principal alrededor de la columna (con su encabezado), la fila o el campo, y lo demás al 60 %; lo que toma el foco deja de ser tenue. `entra=<lista>` y `sale=<lista>`, con `data-ocultos` para lo que todavía no entra (su lugar queda guardado). `llenar=<fila>:<columna>:<texto>` o `<campo>:<texto>`, varios con «;»; el texto puede ser una ruta, «no» lo quita, y también vale una ruta a `{ campo: texto, 1: { columna: texto } }` o a una lista de filas. `ver=si|no`. Se nombra un campo o una columna por su clave o su nombre, una fila por su número, `f2` o su clave, y `banda`, `columnas`, `filas` y `todo`.
  - **Partes.** `div.te-campo.b-<clave>`, `th.c-<columna>` y `tr.f-<fila> > td.c-<columna>` (con `data-foco`, `data-tenue` y `data-borde`), cada una con `div.te-celda > span.te-texto`. Sirven de actores, aunque el recuadro propio (`foco=`) no se monta sobre el texto.
  - **La tabla que gana columnas (17 dic; Clase 6 de Estadística PUJ 2027-1).** `orden=<columna> desc|asc|original` es ORDENAR: cada fila viaja a su puesto según la cifra de esa columna en ese estado (los empates quedan en su orden; la fila «total» y las de `data-fijas` no se mueven; el recuadro de `foco=` sigue a las filas). `data-orden` es el inicial. `data-contar="si|<columnas>"` es ESCALAR: al llenarse, una celda con cifra («32», «0,15», «40 %») cuenta desde 0 (o desde la que tenía) hasta su valor, fila por fila. Sin esas opciones, la tabla queda igual. Receta `frecuencias`; prueba: `muestrario-figuras`, D115.
  - **JS.** `aplicar('llenar=2:tipo:Cuantitativa', tl, at)`, `estado()` (`{ tenue, foco, ocultos, textos, orden, filas }`) y el evento `tabla:cambio`.
- **`figure.parrafo`: el párrafo que se arma (17 dic; Clase 6 de Estadística PUJ 2027-1; esquema de la meta).** Frases con huecos `{hueco}` que se llenan con su cifra, escritas una vez en `datos/esquemas.js` y de vuelta con `data-esquema`. HTML de solo lectura, letra de 34 px (`data-letra`, nunca bajo 26), `data-ancho` en px.
  ```js
  reporte: { bloques: [
    { clave: 'plantilla', titulo: 'La plantilla', lineas: true, frases: [{ clave: 'una', texto: 'La categoría más frecuente fue {cat} ({pct}).' }] },
    { clave: 'miedos', titulo: 'Con los miedos', frases: [{ clave: 'mayor', texto: 'En las mujeres, el miedo más frecuente fue {m1} ({mp1}).' }] } ] }
  ```
  ```html
  <figure class="parrafo" data-esquema="DATOS.esquemas.reporte" data-ocultas="todas"
          data-estados="entra=una | entra=miedos | llenar=m1:a los animales; mp1:40 % | foco=no"></figure>
  ```
  - **Esquema.** `bloques` (cada uno con `clave`, `titulo`, `lineas: true` para una frase por renglón, y `frases`), o solo `frases` (con `data-titulo` y `data-lineas`). Una frase es `{ clave, texto }` o un texto.
  - **Estados.** `entra=` y `sale=` (frases o bloques; `data-ocultas` para lo que todavía no entra, su lugar queda guardado), `llenar=<hueco>:<texto>` (varios con «;»; una ruta a `{ hueco: texto }`; `no` vacía), `foco=<frases>|no` y `ver=`. **La frase que entra o se llena toma el foco y las ya vistas bajan al 60 %** (`data-foco-auto="no"` lo apaga). El hueco vacío es una raya en tenue; lleno, va en el principal.
  - **Partes y JS.** `div.pa-bloque.b-<clave>`, `p.pa-titulo`, `span.pa-frase.f-<clave>`, `span.pa-hueco.h-<hueco>` (`.vacio`/`.lleno`). `estado()`, `texto()` (el párrafo como se lee) y el evento `parrafo:cambio`. Prueba: `muestrario-figuras`, D121.
  - **Límites.** Un texto escrito en el estado no lleva «|» ni «=» (va como ruta). En otra caja la tabla no se encoge: el texto se vuelve a partir, así que «el mismo dibujo» es la misma estructura. Prueba: `muestrario-figuras`, D71 y D72 (una tabla de especificaciones que se llena, recibe filas, pone una columna y una fila en foco y vuelve en una caja más angosta).
- **`figure.categorias`: las categorías de una variable, con una marca por persona (11 dic; GAP D y E de la Clase 3 de Estadística PUJ 2027-1).** Cada categoría va en su caja, con su código debajo, y cada persona es una marca sobre la suya: la red social que más usa, el tipo de apego, el nivel de formación, las opciones de un ítem. En fila (nominal) o, con `data-forma="recta"`, sobre una recta con la flecha del orden (ordinal).
  ```html
  <!-- nominal: las personas caen, las cajas se barajan con sus personas, los códigos cambian y los botones quedan libres -->
  <figure class="categorias" id="redes" data-categorias="DATOS.redes.categorias" data-personas="DATOS.redes.personas"
          data-botones="barajar codigos" data-ancho="1000"
          data-estados="entra=todas | barajar=DATOS.redes.barajado | codigos=DATOS.redes.codigosNuevos | categorias=instagram tiktok whatsapp | categorias=instagram tiktok whatsapp otra nouso; reubicar=youtube:otra"></figure>
  <!-- ordinal: barajar rompe el orden; la perilla cambia las distancias sin cambiarlo -->
  <figure class="categorias" id="formacion" data-forma="recta" data-categorias="DATOS.formacion.categorias" data-personas="DATOS.formacion.personas"
          data-flecha="Menos formación | Más formación" data-botones="barajar" data-perilla="#dist" data-posiciones="perilla"
          data-posiciones-perilla="DATOS.formacion.codigosOtros"
          data-estados="entra=todas | barajar=DATOS.formacion.barajado | barajar=no | codigos=DATOS.formacion.codigosOtros" data-pasos-en="1 2 3 5"></figure>
  <div class="perilla" id="dist" data-de="0" data-a="1" data-salto="0,01" data-valor="0" data-cifra="no" data-tutorial="1" data-pasos="4">
    <span class="rotulo-control">Distancias</span></div>
  ```
  - **Datos.** `data-categorias` es la lista completa (`{ clave, nombre, codigo }`, o «seguro=Seguro | evitativo=Evitativo») y `data-visibles`, las que están al entrar. `data-personas` son objetos con la clave de su categoría en un campo (`data-campo="red"`; si falta, el primero que nombre una categoría) o una lista de categorías. Van en tinta (`data-tonos-personas="p1=principal"`).
  - **Estados.**
    - `barajar=<orden>` (ORDENAR): cada caja viaja a su puesto con sus personas y su código. El orden es una ruta, una lista de claves, `azar 3` (con semilla) o `no`. En la recta, las marcas de la recta y la flecha no se mueven, así se ve que el orden se rompe.
    - `codigos=<juego>` (TRANSFORMAR): el mismo código cambia y, si es un número, cuenta. Una ruta a `{ clave: código }` o a una lista, «50 44 31», `azar 3`, `original` o `no`.
    - `categorias=<lista>|todas`: las cajas a la vista. Las demás se van, las que quedan se juntan y **las personas sin caja suben afuera**, en el principal (`data-afuera="si"`). `reubicar=youtube:otra` lleva las personas de una categoría a otra.
    - `posiciones=<juego>|iguales|perilla` (solo la recta): las distancias según un valor por categoría, de menor a mayor, así el orden no cambia. Con `perilla`, un deslizador va de iguales (su mínimo) a `data-posiciones-perilla` (su máximo). `data-dominio="0 100"` fija los valores de los extremos (para mostrar el cero).
    - `entra=<personas>|todas` (caen en cascada; se nombran por su clave o por su categoría; lo que entra en un estado empieza oculto, y `data-ocultas` suma), `sale=`, `libres=` y `ver=`.
    - Estado inicial: `data-barajar`, `data-codigos` («no», sin códigos), `data-posiciones`, `data-reubicar` y `data-libres`.
  - **Códigos al azar en un rango (`data-codigos-azar="0-6"`, 13 dic).** «Cambiar los códigos» (y `codigos=azar`) los saca de ese rango, sin repetir; el 0 sale con menos probabilidad (peso 0,3). En la recta van de menor a mayor. Sin el atributo, siguen de dos cifras. Prueba: `muestrario-figuras`, D95.
  - **Una figura que entra en un paso de la diapositiva** no lleva `data-paso` (sus estados no se aplicarían): empieza sin cajas (`data-visibles=""`) y entra con `categorias=todas; entra=todas` en su `data-pasos-en`.
  - **Botones** (`data-botones="barajar codigos"`), bajo la figura: «Barajar» y «Cambiar los códigos». Tienen tutorial tácito: van guiados mientras queden estados con `barajar=` o `codigos=`, y después quedan libres y laten una vez (`libres=todos`, `libres=no` o `data-libres` lo fijan a mano). Al tocarlos barajan y recodifican al azar (en la recta, los códigos al azar van de menor a mayor). Lo hecho a mano dura hasta el próximo cambio de paso. En el PDF y el celular no se ven.
  - **Renglones de la recta.** Una caja que no cabe junto a las de su renglón sube al siguiente con sus personas, unida a su marca por una guía. Con distancias muy desiguales es inevitable: en la Clase 3, con `data-ancho="1000"`, «Especialización» sube sobre «Pregrado». La figura guarda arriba los renglones que pidan sus estados.
  - **Partes para los verbos.** La caja, `g.categoria.c-<clave>` (con `rect.caja` y `text.nombre-categoria`); el código, `text.codigo.k-<clave>`; la marca, `circle.marca.m-<persona>.de-<categoria>`. Por ejemplo, el recinto sobre dos personas: `data-de="#redes .marca.m-2, #redes .marca.m-3"`.
  - **JS.** `aplicar()`, `estado()`, `barajar(semilla)` y `recodificar(semilla)` (como a mano), `calculo()` (`{ orden, codigos, conteos, afuera, posiciones }`), `medidas()` y el evento `categorias:cambio`.
  - **Medidas y límites.** `data-ancho` (1200) es todo el dibujo y la letra va a 28 px a escala 1: en una caja más angosta, se baja `data-ancho`. En fila, las cajas tienen el mismo ancho si caben y, si no, cada una el de su nombre. Las posiciones son solo de la recta. Un código con letras se funde en lugar de contar. Prueba: `muestrario-figuras`, D73 y D74 (el tipo de apego: barajar, códigos, quitar y agregar cajas) y D75 (la gravedad de los síntomas, en la recta, con el deslizador).
- **`figure.cadena` (11 dic; GAP A de la Clase 2 de Estadística PUJ 2027-1; esquema de la meta).** N cajas en fila unidas por flechas con su verbo: Hecho → Datos → Información → Evidencia (con «medir», «analizar» e «interpretar»), antecedente → conducta → consecuencia, constructo → ítems → puntajes → interpretación, o la tira de los pasos de una prueba. Se escribe una vez en `datos/esquemas.js` y vuelve con `data-esquema`:
  ```js
  cadena: { cajas: 'Hecho | Datos | Información | Evidencia', claves: 'hecho datos informacion evidencia',
            flechas: 'medir | analizar | interpretar', rotulos: ' | la estadística | ', ancho: 1640, lineas: 3 }
  ```
  - **Esquema.** `cajas` (o «clave=Nombre»), `claves`, `flechas` (los verbos), `rotulos` (la segunda línea de cada flecha cuando se nombra), `ancho` (todo el dibujo), `hueco` (el largo de las flechas) y `lineas` (los renglones que guarda cada caja para su rótulo) o `alto`. **Para que vuelva igual en cada recorrido, fije `ancho` y `lineas` en el esquema**: si no, cada aparición mide las cajas con sus propios rótulos. Con 4 cajas y «la estadística» bajo «analizar», `ancho` 1640 da cajas de 264 × 177 px con 3 renglones (los rótulos de la cadena de la Clase 2 caben) y flechas de 190; por debajo de unos 1410, «Información» no cabe y `?prueba` da error. **Desde el 12 dic, un nombre que no cabe en un renglón se parte en los que pida** (todas las cajas con el mismo alto, 38 px por renglón de más), y el error solo sale si una palabra sola no cabe. Con 5 cajas en 1640 px (cajas de 261), «Definición conceptual» y «Definición operacional» van en dos renglones y la cadena con 3 líneas de rótulo mide unos 238 px de alto (Clase 3 de Estadística PUJ 2027-1).
  - **Estado inicial.** `data-nombrar="no"` (las cajas y las flechas vacías, en tenue) o la lista de lo que ya tiene nombre (por defecto, todo); `data-llenar`, `data-columna` y `data-rotulo` («caja:texto; caja:texto», o una ruta a un objeto `{ caja: texto }`), `data-foco` y `data-atenuar`.
  - **Estados.** `nombrar=hecho` (suma: la caja recibe su nombre, la flecha su verbo y su rótulo); `llenar=hecho:texto` (un rótulo corto en la caja, de 26 px; el texto puede ser una ruta, `llenar=hecho:DATOS.esquemas.cadena.experimento.hecho`); `columna=hecho:texto` (el texto del caso en una columna bajo la caja, con `<br>` entre párrafos: la tabla «Paso · En el estudio» de los ejemplos); `rotulo=analizar:texto` (la segunda línea bajo el verbo, partida al largo de la flecha); `foco=` (al principal, lo demás al 60 %), `atenuar=` y `ver=`. Con `no`, el texto se quita. Se nombra una caja por su clave, su nombre o `c2`; una flecha por `f1`, su verbo («medir») o «hecho-datos»; también `cajas`, `flechas` y `todo`. Un texto con «|» va como ruta.
  - **Partes para los verbos.** `g.caja.c-<clave>` (`.nombrada`, `.en-foco`) con `rect.marco-caja`, `text.nombre-caja` y `g.rotulo-caja`; `g.columna.col-<clave>`; `g.flecha.f-<k>` (desde 1) con `path.linea-flecha`, `path.punta`, `text.verbo` y `g.rotulo-flecha`. Por ejemplo, el recinto sobre «medir»: `data-de="#cad .flecha.f-1"`.
  - **JS.** `aplicar()`, `estado()`, `medidas()` (ancho, alto, caja, hueco y renglones) y el evento `cadena:cambio`. Prueba: `muestrario`, D29 y D30 (otro tema, con columnas), y `muestrario-figuras`, D61 y D62 (en el escenario, nombrada logro a logro y llena con la tabla de un segundo recorrido).
- **`figure.barras` (11 dic; GAP B de la Clase 2 de Estadística PUJ 2027-1).** Barras de datos horizontales o verticales (`data-orientacion="vertical"`), en uno o varios paneles con la misma escala: frecuencias, porcentajes, montos, la tasa de respuesta por condición. El nombre va junto a la barra, con su detalle entre paréntesis («ExxonMobil (petróleo)»), y la cifra al final (`data-sin-cifra` la quita).
  - **Un panel.** `data-valores`, `data-nombres`, `data-detalles` y `data-claves`, o `data-barras="DATOS.tokens.barras"` (objetos `{ clave, nombre, detalle, valor, tono }`; `data-detalle="sector"` toma el detalle de otro campo).
  - **Varios paneles.** `data-barras="a2006=DATOS.empresas.a2006; a2026=DATOS.empresas.a2026"` con `data-paneles="a2006=2006 | a2026=2026"` (el orden y los títulos) y `data-tonos="a2006=secundario; a2026=principal"`. `data-tonos-barras="publico=tinta"` da el color de una barra.
  - **Eje y referencia.** `data-dominio`, `data-marcas`, `data-eje`, `data-fuente`, `data-unidad` (« %»), `data-decimales`, `data-rejilla="no"`, y `data-referencia="50"` con `data-referencia-rotulo="adivinar"` (la línea punteada). Medidas: `data-ancho` (el área de datos), `data-alto` (vertical), `data-grosor` y `data-margen` (de la izquierda al comienzo de las barras).
  - **Estados.** `entra=` (ESCALAR: la barra crece desde 0 con su nombre y la cifra cuenta; lo que entra en un estado empieza oculto), `sale=`, `valores=<ruta>` (van a los valores nuevos y las cifras cuentan), `foco=` (las palabras nombradas toman el principal y lo demás baja al 60 %), `atenuar=`, `titulo=panel:texto` y `ver=`. Se nombra un panel (sus barras y su título), una barra (su clave en todos los paneles, o `a2006.microsoft`), `todas`, `ref` y las palabras `nombres`, `detalles` y `cifras` (o `a2006.detalles`).
  - **Resaltar, total y personas (22 dic; Clase 7 de Estadística PUJ 2027-1).**
    - `resalta=e55 e60|no`: esas barras (o paneles) pasan a tinta.
    - `data-cifra-total="si"`, con `apilar=si`: la suma de lo que se ve, en el extremo de cada barra. Cuenta con la barra y va también con `data-sin-cifra`. `data-ancho-panel="42"` angosta las columnas apiladas, para muchas categorías (una por edad); un panel puede ir sin título (`e51=`).
    - `puntos=<ruta>|no`, en vertical y sin apilar: los valores de cada persona (`{ clave: […] }`) en la columna de su barra. La barra baja al 40 %, un tope marca su valor y la cifra pasa al pie. La escala cuenta los puntos desde el comienzo.
    - Con el estilo «a los lados», los nombres que no caben seguidos van en renglones. Prueba: `muestrario-figuras`, D140 y D141.
    - **Un botón que apila** (la barra no sigue a una perilla con `entra=`): en el `.js` de la clase, al oír `motor:perilla`, `Motor.controlador(fig).aplicar('entra=e50.es e51.es …; resalta=e55 e60')` y, al volver, `sale=`.
  - **Orden (11 dic; GAP E de la Clase 3 de Estadística PUJ 2027-1).** El estado `orden=desc|asc|original` es ORDENAR: cada barra viaja a su lugar con su nombre y su cifra, en todos los paneles (las frecuencias de una nominal de mayor a menor, el diagrama de Pareto). `data-orden` es el inicial. El lugar sale de los valores de ese estado (los empates quedan en su orden), así que con `valores=` las barras se reordenan solas. Con **`orden=perilla`** siguen a un selector, como `vista=perilla` de `figure.grupos`:
    ```html
    <figure class="barras" data-orientacion="vertical" data-perilla="#sel" data-orden="perilla" data-barras="redes=DATOS.resultados.redes; frecuencia=DATOS.resultados.frecuencia" …></figure>
    <div class="perilla" id="sel" data-valor="original" data-tutorial="desc; original" data-pasos="2 4">
      <button type="button" data-valor="original">En su orden</button><button type="button" data-valor="desc">De mayor a menor</button></div>
    ```
    `calculo()` trae además `orden` y `puestos` (las claves de cada panel en el orden en que se ven). Sin `orden`, las barras se comportan como antes. Prueba: `muestrario-figuras`, D76 (dos paneles con el selector) y D77 (horizontal, por estados).
  - **La media sobre el eje de las categorías (11 dic; GAP C de la Clase 4 de Estadística PUJ 2027-1).** El estado `media=<paneles>|todas|no` (solo con `data-orientacion="vertical"`) pone una línea corta y un triángulo bajo el eje, en el promedio de las categorías ponderado por sus frecuencias, con «promedio = 3,0» bajo los nombres. Entra desde la primera categoría y se desliza (ESCALAR) cuando crecen o cambian las barras; un panel sin barras a la vista no la muestra. `data-media` es el inicial, `data-media-rotulo` cambia la palabra, `data-media-cifra="no"` quita la cifra y `data-media-decimales` (1) la ajusta. El valor de cada categoría es su nombre si es un número («1» a «5»), o su puesto. Parte: `g.media.m-<panel>`; `calculo().medias`. Sin `media=`, la figura queda igual que antes. Prueba: `muestrario-figuras`, D82.
  - **Apilar y girar (17 dic; Clase 6 de Estadística PUJ 2027-1).** Con `apilar=` u `orientacion=` como estado (o `data-apilar`, o `data-orientacion="perilla"`), la figura es otra (`barrasFlex` en `datos.js`) y cada cambio es TRANSFORMAR: las mismas barras viajan con su nombre y su cifra.
    - `apilar=si`: cada panel es una sola barra, la **barra del todo** (los trozos extremo con extremo; un marco fino muestra el todo); `apilar=100`: todas del mismo largo, **apiladas al 100 %** (`data-todo="1"` para proporciones; `data-unidad-todo`, `data-decimales-todo`, `data-marcas-todo`, `data-eje-todo`); `apilar=no`: barras sueltas. La cifra va dentro del trozo si cabe. Los nombres van arriba de la primera barra (horizontal) o a la derecha de la última (vertical), con una guía fina; el título del panel va al lado de su barra. Cada categoría conserva su tono (`data-tonos-barras="animales=principal; alturas=secundario; volar=tinta; cerrados=tenue"`).
    - `orientacion=horizontal|vertical`, o `perilla` con un selector (`<button data-valor="horizontal">` y `vertical`, `data-perilla="#id"`, `data-tutorial`), como `orden=perilla`. Vertical: `data-alto` y `data-ancho-vertical`; apilada, `data-grosor-todo` (64).
    - Valen `entra=`, `sale=`, `valores=`, `foco=`, `atenuar=`, `orden=desc|asc|original` (el orden de los trozos o de las barras) y `ver=`; no hay `titulo=`, `media=`, referencia ni detalles. Partes nuevas: `rect.marco-todo`, `line.guia-barra`. `calculo()` trae además `apilar`, `orientacion` y `porcentajes`. Receta `frecuencias`; prueba: `muestrario-figuras`, D116 a D119.
    - **Leyenda (`data-leyenda="si"`; 18 dic, cosecha de la Clase 6).** Con `apilar=si|100`, los nombres van en una leyenda en la franja de arriba (un cuadrito de 22 px del tono de cada categoría y su nombre a 26 px, en el orden de los tramos, desde el inicio de las barras y en filas de 36 px que se parten al ancho de la barra) y no sobre las barras con guías en diagonal. Cada nombre se ve si alguna de sus barras se ve y se atenúa con el foco; con `apilar=no` la leyenda se va y los nombres vuelven junto a cada barra. Si ningún estado suelta las barras, los nombres no ocupan ancho a la izquierda. Los nombres salen de `nombre` en los datos (traducidos con `M.t`). Parte nueva: `g.leyenda-barras > g.ley-item.b-<clave>.tono-<tono>` con `rect.ley-cuadro` y `text.ley-nombre`. Sin la opción, nada cambia. Prueba: `muestrario-figuras`, D125.
    - **Tono `claro` (18 dic, cosecha de la Clase 6).** En `data-tonos-barras` (y `data-tonos`), un gris más claro que `tenue` (`tinta-2` al 45 % sobre el fondo) para una quinta categoría que no repita el tono de otra; su cifra va en tinta.
  - **Datos en vivo.** `Motor.controlador(fig).valores([…])` sin línea de tiempo cambia los datos al instante; duran al volver o al saltar, y las barras que todavía no entraron no se muestran. Con línea de tiempo, es un paso animado. **Con `data-crecer` (12 dic; cosecha de la Clase 2)**, las barras que se ven crecen animadas (0,8 s) desde lo que se ve, también si llega otro valor a mitad de camino; al reconstruir, en la lectura y con `M.instantaneo` siguen al instante. Es lo que se usa con un registro que alimenta las barras. Prueba: `muestrario-figuras`, `19-cosecha-clase2` (D1).
  - **Partes para los verbos.** `g.panel.p-<panel>` con `text.titulo-panel`; `g.barra.b-<clave>` con `rect.barra`, `text.nombre-barra`, `text.detalle-barra` y `text.cifra-barra`; `g.referencia` con `line.linea-referencia`. Por ejemplo, el recuadro sobre los sectores: `data-de="#b .p-a2006 .detalle-barra"`. Evento `barras:cambio`. Prueba: `muestrario`, D31 y D32, y `muestrario-figuras`, D59 y D60.
  - **Para alinear con un registro** (una barra encima de cada columna): las dos en un `div.pila` con `align-items: flex-start` (en la capa o en el escenario), la figura con `style="width: fit-content"`, `data-margen` igual a `data-ancho-rotulos` del registro y `data-ancho` igual a las columnas por `data-ancho-columna`. Así la figura queda a escala 1, sin estirarse a su caja.
- **`.titulo-seccion` y `.paso-titulo` con `.paso-n` (6 dic; GAP D de la Clase 15, nacen en la Clase 14).** En `motor.css`. Una `section.diapositiva.titulo-seccion` con solo su `h2` es el título grande que abre un bloque (C1), con una raya del principal encima. `<p class="paso-titulo"><span class="paso-n">Paso 1.</span> Hipótesis</p>` es el paso de un recorrido de la meta, con «Paso N.» resaltado. Prueba: `muestrario`, D27 y D28.
- **`figure.curva` (29 nov).** Una o dos curvas de distribución con áreas que calcula el objeto: el valor *p* como área, la zona de rechazo de una o dos colas, la curva bajo H₁, la potencia y el puntaje *z*. Los atributos y estados están en la cabecera de `datos.js` (bloque «CURVA»), y el ejemplo vivo, en `muestrario-figuras/secuencias/05-curva.*` (D31 a D35). Receta: `memoria/recetas/curva-areas.md`.
- **Valores.** Pueden ser rutas (`DATOS.nueve.residuos.0`).
- **Estados.** `data-estados="a=…; b=… | c=…"` define uno por paso. La matriz tiene `valores`, `orden`, `color`, `cifras` y `elegir`; la nube, `par` y `franja`; el campo, `encender`, `contrastar`, `separar`, `agrupar` y los del 11 dic (abajo).
- **El campo en 3D, con posiciones, lados, caída, recinto y flecha (11 dic; GAP D de la Clase 2 de Estadística PUJ 2027-1).** Los atributos y estados completos están en la cabecera de `datos.js` (bloque «CAMPO»), y el ejemplo vivo, en `muestrario` (D33 a D35).
  ```html
  <!-- los puntos a los dos lados de una línea: cada ronda cae, se ve 2 s y se oculta -->
  <figure class="campo" data-3d data-posiciones="DATOS.puntos.rondas" data-lados="izquierda derecha"
          data-ancho="1100" data-alto="500" data-radio="11" data-estados="caer=tanda 1; exponer=2 | caer=tanda 2; exponer=2"></figure>
  <!-- la muestra dentro de la población: el esquema (n, semilla, forma, color, recinto, flecha) va en datos/esquemas.js -->
  <figure class="campo" data-3d data-esquema="DATOS.esquemas.poblacion"
          data-estados="encender=muestra 15; caer=encendidas; acercar=encendidas | caer=resto; acercar=no | agrupar=si | recinto=encendidas | flecha=si"></figure>
  <!-- el mismo dibujo en 2D, con el estado ya puesto -->
  <figure class="campo" data-esquema="DATOS.esquemas.poblacion" data-inicio="encender=muestra 15; agrupar=si; recinto=encendidas"></figure>
  ```
  - **`data-3d`.** Las marcas son esferas con la luz de estudio, sobre un piso inclinado hacia la cámara (`data-inclinacion`, 55°). La clase enlaza `motor/tres/tres.js`. Sin WebGL, sin `tres.js` o con `?plano` va el SVG, que tiene la misma disposición: por eso el esquema vuelve con el mismo dibujo en 2D. El ancho va con `--ancho` (o la caja del escenario).
  - **`data-posiciones`.** Posiciones de 0 a 1: una lista de `[x, y]`, o, con `data-lados`, un objeto con una lista por zona (`izquierda` y `derecha`, o `posIzquierda` y `posDerecha`). Una lista de esos objetos son **tandas**, que se nombran con «tanda 2». El tamaño del campo va en `data-ancho` y `data-alto` (px del dibujo).
  - **`data-lados="izquierda derecha"`.** Dos zonas a los lados de una línea, sobre una superficie. Las marcas van en tinta salvo que se enciendan.
  - **Estados nuevos.** `caer=<sel>` (lo que cae en algún estado empieza oculto; `data-ocultas` oculta lo que maneje el JS), `ocultar=<sel>`, `exponer=<s>` (lo que cayó se oculta a los *s* segundos, dentro del mismo paso), `recinto=<sel>[:<texto>]` (rodea esas marcas y pasa de un grupo a otro; las encendidas llevan el rótulo de `data-recinto`), `flecha=si` (de la muestra agrupada a la nube, con el rótulo de `data-flecha`), `foco=recinto|flecha|no` y `acercar=<sel>|no` (solo en 3D). Selecciones nuevas: «tanda N», «lado X», «encendidas» y «resto».
  - **`data-inicio`.** Un estado ya puesto cuando la figura entra, para las apariciones siguientes del esquema.
  - **En 3D no hay partes para los verbos.** El recinto y la flecha son estados de la figura, no CONTENER ni CONECTAR. Lo que queda visible tras el último paso es lo que sale en el PDF: con `exponer` en todos los pasos, el campo queda vacío.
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
- **Arrastre.** `.arrastre` con `.ficha` (`data-va="#zona"`; con dos zonas, la ficha es la ambigua) y `.zona`: imán, «Ver propuesta» (o `data-propuesta` como paso) y «Empezar de nuevo». Funciona con ratón y con dedo, y soltar no avanza. **`data-comprobar="si"` (22 dic):** al soltarla en la zona de su `data-va`, la ficha queda en verde con ✓ y ya no se mueve; en otra zona, en rojo con ✕, y vuelve a los 0,9 s (también en las fichas de un SVG). `motor:ficha` trae `detail.acierto`. La propuesta va sin color. Una segunda fila que parte de la primera es un segundo `.arrastre` ubicado encima. Prueba: `muestrario-figuras`, D142.
- **Regla de lo hecho a mano.** Lo que el docente mueve dura hasta el próximo cambio de paso. Al avanzar vuelve al estado del paso; al retroceder se reconstruye.
- **Registro en vivo (11 dic; GAP C de la Clase 2 de Estadística PUJ 2027-1).** Una tabla de casillas numéricas que el docente llena con el teclado sin que la diapositiva avance: el conteo a mano alzada, las monedas de una simulación, las respuestas del grupo.
  ```html
  <figure class="registro" id="manos" data-columnas="Ronda 1 | Ronda 2 | Ronda 3" data-filas="izq=Izquierda | der=Derecha"
          data-ejemplo="DATOS.puntos.ejemplo.manos" data-calculadas="ok=Acertaron"></figure>
  ```
  - **Los valores son datos, no estado.** Duran entre pasos y diapositivas, no vuelven atrás al retroceder y, al presentar, se guardan en el navegador por clase (localStorage, con la llave `data-guardar` o el `id`). «Borrar» los quita con dos clics. `?prueba`, `?estatico`, el PDF y el celular no leen lo guardado: muestran el ejemplo, la regla «lo hecho a mano» no aplica.
  - **El ejemplo.** `data-ejemplo` es un objeto por fila (`{ izq: [24, 8, …] }`), una matriz o «24 8 …; 6 22 …». Una casilla vacía lo muestra en tenue y, mientras haya alguna, se ve «Datos de ejemplo» (`data-rotulo-ejemplo` lo cambia). En el PDF va escrito en tenue, sin el botón. **`data-ejemplo-en="lectura"` (12 dic)**: en vivo el registro arranca vacío y el ejemplo solo va en la lectura (PDF, `?imprimir` y celular), para que el PDF no salga vacío. Prueba: `muestrario-figuras`, `19-cosecha-clase2` (D1).
  - **Teclado.** Enter o ↓ pasan a la casilla siguiente (por columna), ↑ a la anterior y Esc suelta la casilla. El control remoto (PageDown, PageUp) sigue pasando diapositivas, y al cambiar de paso la casilla suelta el foco para que las flechas vuelvan a mandar. Un clic en el registro no avanza.
  - **Atributos.** `data-columnas` y `data-filas` («clave=Nombre | …»; sin clave, las columnas son 1, 2, … y las filas, el nombre sin tildes), `data-rotulo-filas` (la esquina), `data-calculadas` (filas de solo lectura, debajo), `data-decimales` (los de esas filas) y `data-ancho-rotulos` con `data-ancho-columna` (px, para alinear con una figura). En el escenario, `data-caja="x y ancho"` (en %) lo ubica si va suelto.
  - **Estados** (`data-estados` y `data-pasos-en`, como las figuras de datos): `entra=` filas o columnas (lo que entra en un estado empieza oculto, sin mover la tabla), `sale=`, `atenuar=`, `recuadro=` una fila o una columna (un marco en el principal que viaja de una a otra, y el encabezado de la columna toma el principal) y `ver=`.
  - **Desde JavaScript.** `Motor.registro.calcular('#manos', 'ok', (E, d) => […])` llena una fila calculada con un valor por columna y se recalcula con cada cambio; una columna con algún dato de ejemplo va en tenue. `Motor.registro.escuchar('#manos', d => …)` llama ya y en cada cambio. Las dos sirven antes de que el registro exista, al cargar el JavaScript de la clase, y en el PDF llegan a cada copia de la secuencia. El evento `motor:registro` (burbujea) trae `d = { valores (null donde no hay dato), efectivos (con el ejemplo), ejemplo, filas, columnas, cambio, origen, registro }`. `Motor.registro.de('#manos')` da `valores()`, `efectivos()`, `ejemplos()`, `poner()`, `borrar()`, `calcular()` y `escuchar()`.
  - **Partes.** `th.col.c-<columna>`, `tr.fila.f-<fila>` (`.calculada`), `td.casilla.c-<columna>` e `input.casilla-entrada`. Prueba: `muestrario`, D32 (con barras que se recalculan), y `muestrario-figuras`, D59 y D60 (en el escenario, con el recuadro por ronda).
  - **El registro que comprueba (17 dic; Clase 6 de Estadística PUJ 2027-1).** Para la tabla de frecuencias que la clase llena en vivo: el docente escribe lo que dicen los estudiantes y, **con el clic que avanza**, cada casilla se comprueba. Sin `data-correctos`, el registro sigue igual.
    ```html
    <figure class="registro" id="crono" data-columnas="f=f | fr=f / N | pct=%" data-filas="Matutino | Intermedio | Vespertino"
            data-fijas="f" data-correctos="6 0,15 15 %; 20 0,50 50 %; 14 0,35 35 %"
            data-estados="recuadro=matutino | comprobar=matutino | recuadro=intermedio | comprobar=intermedio" data-pasos-en="1 2 3 4"></figure>
    ```
    - `data-correctos` (o `data-respuestas`): el correcto de cada casilla, como el ejemplo (un objeto por fila, con una lista o con las claves de las columnas, `{ Matutino: { fr: "0,15", pct: "15 %" } }`; una matriz; o «6 0,15 15 %; …», donde «-» deja la casilla sin correcto). Se acepta coma o punto decimal y el «%», al escribir y en los correctos. `data-tolerancia`: por defecto, media unidad del último decimal del correcto (0,15 acepta de 0,145 a 0,155; 15 %, de 14,5 a 15,5). `data-fijas="<columnas>"`: se leen (muestran su correcto) y no se escriben.
    - El estado **`comprobar=<fila | columna | fila:columna | todas>|no`** pone cada casilla nombrada en su correcto: **verde con ✓** (`--acierto`) si lo escrito estaba bien, **roja con ✕** (`--fallo`) y un temblor si no, solo el valor si estaba vacía. Después el foco pasa a la primera casilla por escribir que sigue. Es estado, no dato: al retroceder vuelve lo escrito; en el PDF se juzga el ejemplo (`data-ejemplo-en="lectura"` deja ver los dos juicios).
    - Con `data-correctos`, Enter avanza **por filas** (`data-orden="columnas|filas"` lo cambia) y lo escrito se ve con sus propios decimales. Partes: `td.comprobada.acierto|.fallo`, `td.fija`, `span.marca-comprobar`. Prueba: `muestrario-figuras`, D114.
- **Tarjetas de clasificación (11 dic; GAP C de la Clase 3 de Estadística PUJ 2027-1).** Una tarjeta por ejemplo, tomada de `DATOS`, que entra al centro, se resuelve y cae en su bandeja del árbol, encogida a su título. Sirve para «¿cualitativa o cuantitativa?», «¿refuerzo o castigo?», elegir la prueba o la fuente de evidencia.
  ```html
  <!-- sin botones: cada tarjeta entra al centro y en el paso siguiente cae en su bandeja (16 pasos en un atributo) -->
  <div class="tarjetas" id="ej" data-tarjetas="DATOS.tarjetas.d10" data-arbol="#tipos" data-caja="3 40 30"
       data-ritmo="entra-cae" data-pasos-en="3.1-16"></div>
  <!-- el quiz: tres botones, y la tarjeta cae en el árbol completo -->
  <div class="tarjetas" data-tarjetas="DATOS.tarjetas.d22" data-arbol="#tipos" data-ritmo="entra-cae"></div>
  <!-- corregir: lado a lado, varias respuestas correctas, retro por botón y revelación -->
  <div class="tarjetas" data-tarjetas="DATOS.tarjetas.d17" data-lugares="fila" data-ritmo="entra-revela"></div>
  ```
  - **Los datos.** Una lista de tarjetas, o `{ lista: […], botones: [{ clave, texto }], va }` con lo común. Cada tarjeta: `tema`, el título (`titulo`, `variable` o `pregunta`), el detalle (`detalle`, `registro`, `categorias` u `opciones`), `va` (la caja del árbol donde cae y, con botones, la respuesta correcta), `razon`, `par` (las del mismo par van juntas) y `clave`. Para corregir: `correctas: […]`, `tambien: […]`, `retro: { clave: texto }` y `correccion: […]` (un texto reemplaza el detalle; dos lo separan en dos partes).
  - **El ítem literal (`item`; 13 dic, cosecha de la Clase 3b de Estadística PUJ 2027-1).** Un campo de los datos de la tarjeta que dibuja el ítem como sale en un cuestionario, en el cuerpo de la grande (`div.t-item.ti-<tipo>`, debajo del detalle), con el dibujo de `figure.escala`: casillas redondeadas, trazo de 2 px en `--tinta-2` sobre `--fondo` y letra de 26 px. Cada texto pasa por `Motor.t` por separado. La chica de la bandeja sigue con solo su título, y sin `item` la tarjeta no cambia.
    - `{ tipo: 'likert', opciones: ['Totalmente en desacuerdo', …], desde: 1 }`: las opciones en columnas, cada una con su casilla, su número (desde `desde`) y su nombre.
    - `{ tipo: 'pares', pares: [['Inseguro', 'Seguro'], …], casillas: 7 }`: un renglón por par, con N casillas sin número (un par también vale como `'Inseguro | Seguro'`).
    - `{ tipo: 'linea', anclas: ['Sin dolor', 'El peor dolor imaginable'] }`: una línea continua con topes y sus dos anclas.
    - `{ tipo: 'cantidad', unidad: 'horas' }`: un espacio para escribir y su unidad.
    - Prueba: `muestrario-figuras`, D100.
  - **Dos formas.** La grande vive en la caja del `.tarjetas`, que ubica la clase (`data-caja="x y ancho"` en el escenario; el ancho de la tarjeta va en `--ancho-tarjeta`, 620 px). La chica vive en `[data-bandeja="<va>"]` del árbol de `data-arbol` (necesita `bandejas=…` con esa caja), así que se mueve y se encoge con él. **La chica que acaba de llegar va abierta**, en el principal y con lo que diga `data-abierta` (`razon` por defecto, `detalle razon`, `detalle` o `no`), y se cierra cuando llega otra.
  - **Estados.** `entra=` (al centro), `cae=` (queda resuelta y va a su bandeja: desde el centro vuela y se encoge; si no estaba, entra ya en su bandeja), `resuelve=` (marca su respuesta y muestra su razón), `revela=` (además, la corrección), `sale=`, `abierta=<tarjetas>|no` y `atenuar=<tarjetas>|no`. Se nombra una tarjeta por su número, su clave, su par o `todas`. `data-inicio="cae=todas"` deja un estado ya puesto.
  - **`data-ritmo`** arma los estados de siempre, un grupo por paso: `entra-cae`, `cae`, `entra-revela` (las anteriores bajan al 60 %), `entra` y **`entra-arrastra`** (13 dic: cada paso hace caer la del centro y entra la siguiente, y un último paso hace caer la última; con nueve tarjetas y un par, 9 pasos en vez de 16; lo que entra espera a que lo que cae se vaya). Los de `data-estados` van después. **En un escenario, `data-pasos-en="3.1-16"` vale por «3.1 3.2 … 3.16»** (sirve para cualquier pieza).
  - **Botones.** Al tocar uno queda marcado (✓ acierto, ✕ fallo tachado, + también) y sale su línea de retro: la de `retro` o, si no hay, «Sí.» con la razón o «No.» (`data-acierto` y `data-fallo` las cambian). Otro toque lo desmarca. Con todas las correctas marcadas, la revelación sale sin esperar el paso. No guarda votos. **Lo tocado dura hasta el próximo cambio de paso** y el paso deja el estado resuelto; si la revelación ya salió a mano, el paso solo la confirma.
  - **Arrastrar a la bandeja (`data-arrastrar="si"`, 13 dic; D13 de la Clase 3 de Estadística PUJ 2027-1).** La tarjeta grande que está en el centro, sin resolver, se arrastra con el ratón o el dedo. Al soltarla sobre la bandeja o la caja del árbol de su respuesta (`va` o `correctas`, con un imán de 24 px), se pone verde con ✓, cae en su bandeja con su razón y el verde se apaga; sobre otra, se pone roja con ✕, tiembla y vuelve al centro; fuera de las dos, vuelve. Los colores son `--acierto` y `--fallo` de `paleta.css` (claro y oscuro), siempre con su signo. **Soltar no avanza, y lo que cae queda en el estado:** el clic siguiente no la vuelve a lanzar (no hay clic muerto) y, si no la arrastraron, la hace caer sola. Un toque sin mover es un clic y avanza. Al retroceder se reconstruye. Va con `entra-arrastra`. Evento `motor:tarjeta` con `{ tarjeta, suelta, acierto }`. Prueba: `muestrario-figuras`, D91.
  - **La mesa (`data-lugares="mesa"`, 13 dic, ronda 2 de la Clase 3).** Todas las tarjetas a la vista en una cuadrícula compacta (`--columnas-mesa`, 2), solo con su título; cada una guarda su lugar al irse. Con `data-arrastrar="si"`, el curso las lleva en cualquier orden a su bandeja. Estados típicos: `entra=todas | cae=todas; abierta=no` (el paso hace caer las que falten). Prueba: `muestrario-figuras`, D93.
  - **La fila desde el centro (`data-lugares="fila" data-desde="centro"`, 13 dic).** La tarjeta que entra se ve en el medio de la fila; el estado `aparta=<tarjetas>` la lleva a su lugar. Mientras otra ocupa el medio, la apartada se achica a la mitad hacia su borde, para que no se monten, y al final todas quedan enteras, lado a lado. Con `entra-revela`, el ritmo queda: entra 1 · revela 1 · aparta 1 y entra 2 · revela 2 · aparta 2. Prueba: `muestrario-figuras`, D94.
  - **Botones en verde y rojo (13 dic, regla en `DECISIONES.md`).** Lo correcto en verde con ✓ (`--acierto`) y lo incorrecto en rojo con ✕ (`--fallo`), sin tachar, en todo quiz y toda tarjeta para corregir.
  - **Lectura.** En el PDF y el celular va el estado final de cada diapositiva y los botones no responden. `?prueba` avisa si lo que cayó no cabe en su bandeja.
  - **Partes.** `article.tarjeta.t-<clave>` (`.resuelta`, `.revelada`) con `p.t-tema`, `p.t-titulo`, `p.t-detalle`, `div.t-correccion > p.t-parte`, `button.t-boton` (`.marcado` con `.acierto`, `.fallo` o `.tambien`) y `div.t-retro`; en la bandeja, `div.tarjeta-chica.t-<clave>` (`.abierta`). Sirven de actores: un recuadro sobre una chica es `data-de="#tipos .tarjeta-chica.t-5"`. Evento `motor:tarjeta` al tocar un botón; `Motor.tarjetas.de('#ej')` da `estado()` y `aplicar('cae=3')`. Prueba: `muestrario-figuras`, D64, D65, D67 y D68.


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

- **`figure.fila`: la fila de datos de una persona (12 dic; cosecha de la Clase 2 de Estadística PUJ 2027-1, D16).** Grupos de casillas, cada uno con su rótulo: las horas de sueño y un 1 o un 0 por secuencia, o las respuestas a los ítems de cada subescala. Sirve para enseñar la matriz de datos (una fila por persona).
  ```html
  <figure class="fila" id="f" data-valores="DATOS.experimento.filas[0]" data-rotulo="Datos de ejemplo"
          data-grupos="horas=horas de sueño | s=secuencias de dígitos | t=intentos con la tira" data-decimales="horas=1" data-anchos="horas=110"
          data-estados="entra=horas; foco=horas | entra=s; foco=s | entra=t; foco=t | foco=no; recuadro=todos" data-pasos-en="1 2 3 4"></figure>
  ```
  - **Datos.** `data-grupos` («clave=Rótulo | …», el rótulo se traduce) y `data-valores` (ruta o JSON a `{ clave: valor o lista }`, o «horas=5,0; s=1 1 0»). `data-decimales` (un número, o por grupo «horas=1»). `data-rotulo` escribe abajo a la derecha (por ejemplo «Datos de ejemplo»; va como texto, no como ruta, para que `traducir` lo encuentre) y aparece con el primer grupo.
  - **Disposición.** Por defecto, un grupo por renglón, con el rótulo a la izquierda (`data-ancho-rotulos`, 280; `data-paso-renglon`, 80). `data-disposicion="fila"`: los grupos lado a lado, con el rótulo encima (`data-hueco-grupos`, 36). Medidas: `data-ancho-casilla` (44, crece si el valor no cabe), `data-anchos="clave=110"`, `data-alto-casilla` (62), `data-hueco` (4) y `data-ancho` (el mínimo del dibujo).
  - **Estados.** `entra=<grupos>|todos` (APARECER: el rótulo y las casillas en cascada; lo que entra en un estado empieza oculto, y `data-ocultos` también), `sale=`, `foco=<grupos>|no` (el borde y la cifra en el principal y lo demás al 60 %, como SEÑALAR), `atenuar=`, `recuadro=<grupos>|todos|no` (un marco en el principal que se dibuja, como CONTENER; `data-margen-recuadro`, 10) y `ver=`.
  - **Partes.** `g.grupo.g-<clave>` con `text.rotulo-grupo` y `g.casilla.c-<n>` (`rect.marco-casilla`, `text.valor-casilla`), `text.rotulo-ejemplo` y `rect.recuadro-fila`. `Motor.controlador(fig)` da `aplicar`, `estado()` y `medidas()`; evento `fila:cambio`.
  - **Prueba.** `muestrario-figuras`, `19-cosecha-clase2` (D2, una escala con dos subescalas, y D3, en un renglón).

## Variantes con botón (17 dic; Clase 6 de Estadística PUJ 2027-1)

Un contenedor que muestra **una variante a la vez**, con pestañas pequeñas encima para elegir. Sirve para el programa (jamovi, R, Python y, después, SPSS: regla del docente en `DECISIONES.md`, «Estadística: el procedimiento en varios programas»), fila o columna de una tabla de contingencia o de sus barras, y los estilos de un reporte. Receta: `memoria/recetas/variantes.md`.

```html
<div class="variantes" data-preferencia="programa" data-defecto="jamovi">
  <div data-variante="jamovi" data-rotulo="jamovi"><p class="proc-ruta" data-paso="1">Exploración → Descriptivas…</p> …</div>
  <div data-variante="r" data-rotulo="R">
    <pre class="codigo" data-paso="1"><span class="comentario"># cuenta cada mascota</span>
data.frame(table(d$mascota))</pre>
    <pre class="salida" data-paso="2">4        perro   <mark>32</mark></pre>
  </div>
</div>
```
- **Marcado.** `.variantes` (o `[data-variantes]`) con hijos directos `data-variante="<valor>"` y `data-rotulo` (la pestaña, se traduce; sin él, el valor). `data-defecto` (o `data-inicial`) es la de entrada y la del PDF; sin él, la primera. Las demás quedan con `hidden`: no ocupan lugar ni cuentan en el área útil ni en las palabras. Pueden anidarse (la D19 de la Clase 6: programa por fuera y fila o columna por dentro, seis variantes).
- **Preferencia.** Con `data-preferencia="<nombre>"`, todas las variantes de la página con ese nombre cambian juntas y la elección se guarda en el navegador (`motor-preferencia:<nombre>`, para todas las clases del sitio; sin almacenamiento, sigue sin guardar). Sin preferencia, la elección es local. La preferencia **«programa»** es además la fila **«Programa»** del menú Apariencia de la portada (`apariencia.js`): aparece solo si la clase la usa y lista sus programas. Conviene el mismo `data-defecto` en toda la preferencia (si no, `?prueba` avisa).
- **Pasos.** Dentro de cada variante, `data-paso` **con su número** (Pedir el 1, Leer el 2; sin número se sumarían de una variante a otra, y `?prueba` avisa) y `data-en`. Los pasos de la variante oculta corren igual, así ida y vuelta dan lo mismo; un verbo cuyos actores están todos en una variante oculta no dibuja nada, y con `data-de` sobre varias variantes solo toma los de la visible. Al elegir otra variante a mitad de la diapositiva, el motor la reconstruye en su paso (los recuadros y las notas se miden de nuevo) y la nueva entra con un fundido corto.
- **Clic y teclado.** Las pestañas no avanzan la diapositiva (← y → pasan de pestaña; PageDown y PageUp siguen pasando). En la lectura (PDF, celular) va `data-defecto` y las pestañas no responden; `?prueba` y `?estatico` no leen lo guardado.
- **Código y salida.** `pre.codigo` y `pre.salida`: IBM Plex Mono de 28 px (nunca menos de 26), colores de `paleta.css`; el código, con borde, y la salida, con una raya a la izquierda. `<mark>` resalta la cifra de la salida (o de una tabla dentro de una variante; `mark.secundario`). **El motor no traduce el código ni la salida** (`traducirDOM`, como `translate="no"`); sí lo que va en `<span class="comentario">` (con su `#`), que `clase.py traducir` recoge como un texto más. En las palabras, el código y la salida no cuentan; los comentarios sí.
- **Revisión.** `?variante=<clave>:<valor>[,<clave>:<valor>]` fuerza una variante sin guardarla (la clave es la preferencia o, sin ella, el `id` del contenedor; sin `id`, `variantes-N`). `?prueba` devuelve en `variantes` cada clave con sus valores, su defecto y sus diapositivas, y **`clase.py revisar` hace una pasada extra por cada valor que no es el de defecto**: errores nuevos, área útil y palabras de esas diapositivas, y una captura del último paso (`dNN-<clave>-<valor>.png`, en las hojas como «D8 r»). Las preferencias se revisan una a una, no cruzadas.
- **JS.** `Motor.variantes.elegir(clave, valor)`, `actual(clave)`, `opciones(clave)` e `inventario()`; evento `motor:variante` (en `document`) con `{ clave, valor, preferencia }`. Partes: `div.variantes-pestanas > button.variantes-pestana(.activa)`.
- **Prueba.** `muestrario-figuras`, D110 a D113 (`29-variantes`).

## Composición C13 «procedimiento» (17 dic; nace en el Taller de AFE, 29 nov)

`data-composicion="C13"`: dos columnas, **cómo se saca** (la ruta de menús y las capturas, o las variantes del programa con Pedir y Leer) y **cómo se interpreta** (el criterio, la escala o la lectura de la cifra). Las medidas son las del taller: 900 px a la izquierda (`--proc-izq`) y 64 px de hueco.
```html
<section class="diapositiva arriba" data-composicion="C13"><h2>…</h2>
  <div class="procedimiento">
    <div class="proc-col"><p class="proc-cab">Cómo se saca</p> <p class="proc-ruta">…</p> <div class="proc-capturas">…</div></div>
    <div class="proc-col"><p class="proc-cab">Cómo se interpreta</p> <ul class="lista">…</ul></div>
  </div></section>
```
`.proc-cab` es el rótulo en versalitas, `.proc-ruta` la ruta de menús (32 px), `.proc-capturas` pone las capturas una sobre otra (cada una sale en el paso siguiente); en la derecha, `.lista` a 32 px y `figure.decision`. El taller sigue con sus clases `afe-*`. Prueba: `muestrario-figuras`, D110 y D112.

**El modelo para mostrar cómo se hace algo en un programa (23 dic, decisión del docente; sale de la Clase 6).** Con `data-estilo="lados"`, el motor lo arma solo:
- **Los botones** (`.variantes` con `data-preferencia="programa"`), arriba a la izquierda, bajo el título. Si hay `.forma-contador`, debajo de él.
- **jamovi:** Pedir y Leer a los lados, con sus capturas.
- **R y Python con salida de texto:** `<div class="procedimiento en-codigo">`. El código va a todo el ancho y debajo, la frase y la salida.
- **R y Python con salida gráfica:** `.procedimiento` sin `en-codigo`, con el código a la izquierda y la figura a la derecha.
- **Ajustes:** `--prog-y` corre el bloque hacia abajo y `--proc-izq` cambia el ancho de Pedir. No se reubican los botones en el CSS de la clase.
- **Prueba:** `muestrario-figuras`, D145 (`40-programa-lados`). **Ejemplos:** Clase 6 y Clase 7 (D14, D18 y D21).

## Guías de mirada medidas (`data-guia`; 13 dic, cosecha de la Clase 3b de Estadística PUJ 2027-1)

Un recuadro o una nota en HTML que el motor ubica sobre las partes de una figura al entrar la diapositiva, en px de la diapositiva, así la guía sigue al dibujo también en inglés. Vive en `interaccion.js`.

```html
<div class="guia-recuadro" data-paso="1" data-sale="ocultar" data-guia="#agot | .casillas" data-margen="8"></div>
<p class="guia-nota" data-paso="1" data-guia="#agot | .casillas" data-lado="abajo">un número por opción</p>
<p class="guia-nota" data-guia="#md | extremos-der" data-lado="derecha" data-separa="22">el otro extremo</p>
```

- **`data-guia="<figura> | <partes>"`.** La figura es un selector, buscado en la diapositiva y, si no, en su secuencia. Las partes son un selector dentro de ella (sin partes, la figura entera), o `extremos-izq` y `extremos-der`, los rótulos `text.extremo` a cada lado de las `.casillas` de `figure.escala`.
- **La medida.** Lo que está en un SVG se mide con `getBBox` y la matriz de su `<svg>`, sin los desplazamientos que el motor anima en los grupos al entrar: la guía queda donde la parte termina. Si la figura ubica sus partes con el `transform` de un grupo (las cajas de `figure.arbol`), `data-medir="pantalla"` las mide como se ven.
- **Recuadro o nota.** Sin `data-lado` es un recuadro que rodea las partes, con `data-margen` (10). Con `data-lado="derecha|izquierda|arriba|abajo"` es una nota al lado, con `data-separa` (12); arriba o abajo, `data-alinear="inicio|fin"` la alinea a un borde (por defecto va centrada).
- **El estilo.** `.guia-recuadro` (borde de 4 px en el principal, radio 10) y `.guia-nota` (600, 29 px, sans, en el principal, sin saltos). El elemento va con `position: absolute` en su diapositiva o en un contenedor sin desplazamiento; una clase puede usar su propio estilo.
- **Cuándo corre.** En cada entrada (también al reconstruir al ir y al volver, y en la lectura: PDF y celular) y al cambiar el tamaño de la ventana. `Motor.guias(el)` las vuelve a ubicar a mano. Los pasos y salidas son los de siempre (`data-paso`, `data-sale`).
- **Límites.** Las guías van en una diapositiva o en una capa, no en el escenario. La medida es la del momento de la entrada: si la parte se mueve en un paso, la guía no la sigue.
- **Prueba.** `muestrario-figuras`, D99 (`23-cosecha-clase3b`), con otro tema (los sistemas de memoria).

## Estilo «a los lados» (22 dic; `estilo-lados.css`)

Se activa con `<html data-estilo="lados">`. Sin esa marca, la clase se ve como siempre. Para probarlo sin tocar la clase, `?estilo=lados` en la dirección; `?estilo=no` lo quita. **Suma, no reemplaza:** cambia letra, escala, cajas y reparto; los pasos, estados, guías, arrastre y láminas siguen igual. Reglas en `DECISIONES.md`; avance en `PLAN-ESTILO.md`.

- **Títulos.** 96 px; de 32 a 40 letras, 84 (`.titulo-medio`); desde 41, 72 (`.titulo-largo`), para que dos renglones no pisen un escenario que empieza en y = 230. Las clases las pone `motor.js`.
- **Texto.** 38 px, listas 36, notas y bajada 34. La de los dibujos, abajo.
- **Columna suelta.** `<div class="lado" style="--x: 1180px; --y: 230px; --w: 600px">…</div>`. **Lista sin viñetas:** `<ul class="lista en-columna">`.
- **Lámina ancha.** `<figure class="medio lamina ancha" data-modo="franja" data-lado="derecha">`: abre completa, se encoge a 600 × 720 px (desde y = 230) y se queda. Encuadre con `--encuadre: 40% 50%`. Sin `.ancha`, la franja sigue en 240 px.
- **Portada con imagen.** `<figure class="portada-imagen"><img …></figure>` dentro de la portada: ocupa la mitad derecha (880 × 1080 px). Mejor una imagen vertical.
- **Sección con dibujo.** `<figure class="seccion-imagen" aria-hidden="true"><svg viewBox="0 0 800 1080">…</svg></figure>` dentro de `.titulo-seccion`, con `rect` y `line`.
- **Definición y tablas.** `.def-caja` lleva contorno del principal suavizado, sin relleno; `.tabla` y `figure.tabla-esquema` llevan línea entre filas (`--linea-fila`).
- **Recuadro.** `.recuadro` va sin caja; si la clase le pone borde propio, conserva 22 × 30 px de aire (`datos.js` le pone `.con-borde`).
- **Color pleno.** La portada y las secciones van sobre el principal; con un fondo oscuro, sobre el fondo, porque a pantalla llena encandila.
- **Sin el estilo,** `.portada-imagen` y `.seccion-imagen` no se muestran, y `.ancha` es la franja de siempre.
- **Letra de los dibujos: piso de 34 px** (22 dic, fase 2). Se mide en el lienzo de 1920 × 1080, no en el dibujo: un SVG que se achica pide más letra. Lo cumplen `figure.arbol`, `grupos`, `barras`, `escala`, `medida`, `tabla-esquema` y las notas de `pantalla`.
  - **Cómo funciona.** Antes de construir la figura, `conLetra` (`datos.js`) mide a qué escala quedaría en las diapositivas donde se ve y le da su letra (`--piso`). La figura arma cajas, márgenes y renglones con ese tamaño.
  - **Si no cabe,** usa la más grande que quepa, nunca menos que la de siempre. No quita números ni palabras. Para ganar letra, se le da más ancho a la figura o menos cosas.
  - **Árbol con análisis (`hojas[].detalle`).** Con el estilo, si a 34 px no cabe con `anchoNodo`, `anchoHoja` y `anchoDetalle` (pensados para 26 px), reparte los anchos según la caja de la figura (dale ancho y alto en CSS), cada fila mide lo suyo y un rótulo largo puede ir en dos renglones. Se arma entero, así que el dibujo es el mismo en las clases que usen la misma caja. El de la Unidad 2 de Estadística llega a 34 px en 1640 × 800.
  - **Solo una pregunta: `data-solo="cuantas"`** (con o sin el estilo). Deja esa pregunta, sus ramas y las cajas a las que llevan, y la letra se calcula con ese pedazo. Se usa en vez de recortar el SVG desde el JavaScript de la clase.
  - **Bandejas en columnas.** Las tarjetas que caen siguen en 26 px, y el árbol no crece si eso las encogería. Con `data-bandejas-en="renglones"` llegan a 34.
  - **No cuenta** el tamaño que una clase le ponga a la figura con `data-clase-en` o con su propio JavaScript después de construida.
  - **Una pieza nueva** entra con `M.componente('…', conLetra(fig => …))`: mide con `letraDe()` y usa `max(28px, var(--piso, 0px))` en el CSS.
  - **Faltan** las demás figuras (curva, cadena, categorías, escalera, matriz, nube…), que siguen con su letra.
- **Lo que no arregla solo.** Un botón o una figura puestos con posición fija a la altura del título pueden quedar debajo de él, porque ahora es más ancho. Se bajan con una regla del estilo (ejemplo: `muestrario-figuras`, D29).
- **Prueba.** `muestrario`, D40 a D42; `muestrario-figuras`, D129 a D134 (D133 y D134, el árbol que reparte y `data-solo`) y D135 a D144 (las piezas de la Clase 7).

## Láminas: página, franja y panel (12 dic; cosecha de la Clase 2 de Estadística PUJ 2027-1)

`figure.lamina` con `data-modo` (en `objetos.js` y `objetos.css`). Sin `data-modo`, una lámina sigue como antes (su CSS es de la clase).
```html
<figure class="medio lamina" data-modo="franja"><img src="medios/laminas/L3-….jpg" width="1920" height="1080" alt="…"></figure>
```
- **`pagina`**: a página completa, con un velo arriba en oscuro para el título. Con `data-paso="0" data-sale="ocultar"` se retira al primer clic (receta `lamina-pagina`).
- **`franja`**: abre a página completa y en el paso `data-franja-en` (1) se encoge (TRANSFORMAR, 0,9 s) a una franja al costado, donde se queda; el PDF la muestra en la franja. `data-lado="derecha"` la pone a la derecha. Medidas en CSS: `--lamina-x` (140px, desde el borde de su lado), `--lamina-y` (270px), `--lamina-ancho` (240px) y `--lamina-alto` (710px). El contenido va a su lado (en la Clase 2, desde x = 410).
- **`panel`**: panel lateral a sangre (derecha; `data-lado="izquierda"`), de arriba hasta el pie, alineado abajo, con el borde de adentro difuminado (máscara con `var(--tinta)`). `--lamina-ancho` (700px), `--lamina-alto` (1010px) y `--lamina-fundido` (14%). El texto se angosta en la clase (en la Clase 2, 1000 px).
- Lo que va en el flujo de la diapositiva queda encima de la lámina (`position: relative; z-index: 1` con especificidad 0).
- **Prueba.** `muestrario`, D36 a D39.

## Cuadro de definición (12 dic; cosecha de la Clase 2)

`<div class="def-caja"><p class="def-nombre">Dato</p><ul class="lista">…</ul></div>` (en `motor.css`): la definición en un cuadro del tinte del principal, con su línea a la izquierda; `.def-nombre` es un rótulo opcional en versalitas. El ancho lo pone la composición. Prueba: `muestrario`, D38 y D39.

**Rótulos dentro del cuadro (18 dic; cosecha de la Clase 6).** `<p class="def-rotulo">Cuándo sirve</p><ul class="lista">…</ul><p class="def-rotulo">Cómo se lee</p><ul class="lista">…</ul>`: parten la definición en apartados (28 px, semibold, del principal; 6 px hasta su lista y 18 px desde la lista anterior). Prueba: `muestrario-figuras`, D127.

## Contador de pastillas bajo el título (18 dic; cosecha de la Clase 6)

`<h2>…</h2><ol class="forma-contador" aria-label="…: 3 de 6"><li class="vista">1 Tabla</li><li class="actual">2 Barras</li><li>3 Torta</li></ol>` (en `motor.css`), justo después del `<h2>` y en HTML estático (entra a la traducción): una fila de pastillas de 26 px que ubica al público en una serie (las formas de representar, los pasos de un procedimiento). La actual va llena del principal; las vistas, con borde del principal; las que faltan, tenues. El título pierde su margen de 64 y el cuerpo arranca 14 px bajo el contador (pensado para `.arriba`: el cuerpo empieza donde empezaría sin contador). Prueba: `muestrario-figuras`, D126.

## Tarjetas pequeñas con ejemplo (18 dic; cosecha de la Clase 6, D6)

```html
<div class="mini-grilla">                                  <!-- --mini-cols (3), --mini-alto (auto) -->
  <div class="mini-tarjeta" data-raya="secundario">        <!-- la raya de arriba: principal (sin atributo) o secundario -->
    <p class="mini-nombre">Frecuencia relativa</p>
    <div class="mini-ej"><p class="mini-cifra mono">32 / 80 = 0,40</p><p class="mini-nota">la parte del total</p></div>
  </div> …
</div>
```

Una familia de conceptos, cada uno con su nombre arriba (28 px) y un ejemplo pequeño centrado debajo: una cifra (`.mini-cifra`, 34 px del principal; con `.mono`, 31 px), una nota (`.mini-nota`, 26 px), una tabla mínima (`table.mini-tabla`, con `td.mono` para las cifras) o un dibujo (`svg.mini-svg`, 130 px de alto o `--mini-svg-alto`; `.b1` principal, `.b2` secundario, `.b3` tinta-2, `.b4` línea, `.b5` tinte, `.mini-rot` para sus letras). El lugar y el ancho de la grilla los pone la clase. Prueba: `muestrario-figuras`, D128.

## Ejemplo con lámina (13 dic; cosecha de la Clase 3 de Estadística PUJ 2027-1)

```html
<div class="ej-par" data-paso="1" data-sale="ocultar">
  <figure class="ej-lamina"><img src="medios/laminas/L3-redes.jpg" alt="…"></figure>
  <div class="ej-ficha">
    <p class="ej-tema">Redes sociales</p>
    <p class="ej-variable">Red social que más usa</p>
    <p class="ej-cats">Instagram, TikTok, WhatsApp, YouTube, otra, no uso</p>
    <p class="ej-escala"><b>Nominal.</b> Sus categorías no tienen orden.</p>
  </div>
</div>
<ul class="ej-lista" data-paso="8"><li><b>Red social que más usa.</b> Instagram, TikTok…</li></ul>
```

Está en `motor.css`. **Con `data-lado="derecha"`** (17 dic, D3 de la Clase 6 de Estadística PUJ 2027-1) la ficha va a la izquierda y la lámina a la derecha. Va un ejemplo por paso en el mismo lugar, hijo directo de la diapositiva: la lámina del objeto a la izquierda (16:9, con un acercamiento suave que se apaga en la lectura) y su ficha a la derecha, con el tema, el nombre, el detalle y, bajo una línea, la conclusión.
- **Sin imagen todavía:** `<span class="ej-marcador">…</span>` dentro de `.ej-lamina`.
- **Al final,** `ul.ej-lista` con todos los ejemplos en dos columnas, para el PDF.
- **Lugar y medidas:** `--ej-x` (140 px), `--ej-y` (250 px), `--ej-ancho` (1640 px) y `--ej-lamina` (860 px).
- **Prueba:** `muestrario-figuras`, `22-cuerpo-ejemplo`.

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

### El cuerpo tocable (`figure.cuerpo3d`; 13 dic, cosecha de la Clase 3 de Estadística PUJ 2027-1)

```html
<figure class="cuerpo3d" data-zonas="DATOS.dolor.zonas" data-registra="Se registra"
        data-estados="foco=cabeza,abdomen,brazos,piernas | vuelta=1; foco=espalda | atenuar=resto; registra=espalda; tocar=si"
        data-pasos-en="5.2 5.3 5.4" aria-label="…"></figure>
```

Un maniquí geométrico dividido en zonas con nombre. Gira al arrastrarlo, sin tope, y desde el paso con `tocar=si` cada zona se puede tocar: toma el principal, las demás bajan al 60 % y la casilla escribe su nombre. Lo hecho a mano dura hasta el próximo paso. Antes de `tocar=si`, o fuera del cuerpo, el clic avanza.

| Atributo | Qué | Por defecto |
|---|---|---|
| `data-zonas` | una ruta a los datos o un JSON: `[{ clave, nombre, partes, lado, rotulo, registro }]` | cabeza, espalda, abdomen, brazos y piernas |
| `data-estados` | un estado por paso, separados con «\|»; cada uno cambia solo lo que nombra | sin pasos |
| `data-inicial` | un estado antes del primer paso | nada en foco |
| `data-registra` | el rótulo de la casilla; sin el atributo no hay casilla. Su lugar, con `--registra-x` y `--registra-y` | sin casilla |
| tamaño | `width` y `height` en el CSS de la clase | 640 × 665 px |

- **Zonas.**
  - `clave` y `nombre` son obligatorios. Con una de las cinco claves de base, lo demás se hereda.
  - `partes` dice de qué está hecha: `cabeza`, `cuello`, `pecho`, `vientre`, `espalda-alta`, `espalda-baja`, `hombros`, `brazos`, `antebrazos`, `manos`, `muslos`, `piernas` y `pies`. Las pares aceptan `-izq` y `-der` (de la persona). Atajos: `tronco`, `tronco-frente`, `tronco-atras`, `brazo-entero` y `pierna-entera`.
  - `lado` (`izq` o `der`) es el lado del rótulo, y `rotulo: [x, y]` fija su ancla.
  - `registro` es lo que escribe la casilla (por defecto, el nombre en minúscula).
  - Lo que no es de ninguna zona queda neutro y no se toca.
- **Estados.**
  - `foco=a,b` o `foco=no`: las zonas que toman el principal, una tras otra, con su nombre.
  - `nombres=a,b`: los nombres a la vista, si no son los del foco.
  - `vuelta=1`: medias vueltas (`0,5` es de perfil).
  - `atenuar=resto` o `no`.
  - `registra=zona` o `no`.
  - `tocar=si` o `no`.
- **Respaldo SVG** (sin WebGL, `?plano`): dos siluetas, de frente y de espaldas, con las mismas zonas, los mismos pasos y el mismo toque. No dibuja el cuello, los hombros, las manos ni los pies.
- **Los clics** solo llegan si la figura recibe el puntero. En un escenario con `pointer-events: none`, la clase lo activa en su diapositiva (como `01-ruta.css` de la Clase 3).
- **`Tres.maniqui({ material })`** da el mismo maniquí para una escena propia: `{ grupo, mallas }`, con `userData.parte` y `userData.lado` en cada malla. `material` es uno solo o una función `(parte, lado) → material`.
- **Prueba:** `muestrario-figuras`, `22-cuerpo-ejemplo` (zonas propias con casilla, y las de base). **Fuente:** `herramientas/tres/cuerpo.js`.

### La mano que cuenta y la regla que mide (`figure.conteo-medida3d`; 14 dic, cosecha de la Clase 4 de Estadística PUJ 2027-1)

```html
<figure class="conteo-medida3d" data-estados="atenuar=medida | contar=4 | atenuar=conteo | medir=si"
        data-pasos-en="1.1 1.2 1.3 1.4" aria-label="…"></figure>
```

Dos mitades en una misma escena, sin textos. A la izquierda, el conteo: una mano levanta un dedo por cada persona de una fila, y cada persona contada toma el principal. A la derecha, la medida: la escuadra de una regla vertical baja hasta la cabeza de una persona, la vista se acerca, la escuadra queda entre dos marcas y la vista vuelve. Sirve para contrastar contar y medir (variable discreta y continua). Las personas son `Tres.maniqui`.

| Atributo | Qué | Por defecto |
|---|---|---|
| `data-personas` | cuántas personas se cuentan, de 1 a 4 (una por dedo) | 4 |
| `data-estados` | un estado por paso, separados con «\|»; cada uno cambia solo lo que nombra | sin pasos |
| `data-inicial` | un estado antes del primer paso | nada contado ni medido |
| tamaño | `width` y `height` en el CSS de la clase | 1640 × 430 px |

- **Estados.**
  - `atenuar=conteo`, `medida` o `no`: la mitad que baja al 60 % (la otra vuelve).
  - `contar=3` o `no`: cuántas personas van contadas. Al subir, un dedo por persona, una tras otra; al bajar, los dedos de más se doblan.
  - `medir=si` o `no`: la escuadra baja hasta la cabeza, y la vista se acerca y vuelve.
  - `acercar=no`: `medir=si` no acerca la vista.
- **Respaldo SVG** (sin WebGL, `?plano`, y lo que se ve si falla el 3D): la misma escena en plano, con la misma disposición y los mismos pasos; al acercar, la mitad del conteo se funde y la de la medida crece.
- **El puntero.** En un escenario con `pointer-events: none`, la clase lo activa en su diapositiva si quiere que la figura se pueda girar.
- **Prueba:** `muestrario-figuras`, `27-cosecha-clase4` (D107). **Fuente:** `herramientas/tres/conteo.js`.

### El aprendiz en sus contextos (`figure.contextos3d`; 16 dic, para «¿Dónde se aprende?» de Psicología del Aprendizaje)

```html
<figure class="contextos3d" data-sectores="casa | escuela | comunidad" data-exterior="cultura"
        data-recursos="recursos" data-inhibidores="inhibidores"
        data-estados="personas=si | fuerzas=si | nombres=si | exterior=si | recorrer=si"
        data-pasos-en="1.1 1.2 1.3 1.4 1.5" aria-label="…"></figure>
```

El aprendiz (`Tres.maniqui`, en el principal) en el centro de un piso inclinado hacia la cámara, rodeado por un anillo partido en sectores, con un cubo y un cono por sector (los recursos y artefactos materiales). Por estados llegan una persona por sector con su línea al aprendiz, las fuerzas (flechas que llegan en el principal y barras que frenan en el secundario, alrededor del aprendiz), los nombres de los sectores, un anillo exterior con su nombre y un recorrido del aprendiz por cada sector, que vuelve al centro. Sirve también para el modelo ecológico de Bronfenbrenner y las comunidades de práctica. Todos los textos los pone la clase.

| Atributo | Qué | Por defecto |
|---|---|---|
| `data-sectores` | nombres de los sectores, separados con «\|», de 2 a 6 (el primero atrás a la izquierda, en sentido antihorario visto desde arriba) | `A \| B \| C` |
| `data-exterior` | nombre del anillo exterior | sin rótulo |
| `data-recursos`, `data-inhibidores` | rótulos de las flechas y de las barras (junto a las del sector de adelante) | sin rótulo |
| `data-estados` | un estado por paso, separados con «\|»; cada uno cambia solo lo que nombra (varios con «;») | sin pasos |
| `data-inicial` | un estado antes del primer paso | solo los bloques |
| tamaño | `width` y `height` en el CSS de la clase | 1100 × 640 px |

- **Estados** (todos `=si` o `=no`).
  - `bloques`: los recursos materiales; están desde el principio.
  - `personas`: una persona por sector y su línea al aprendiz; los bloques bajan al 60 %.
  - `fuerzas`: flechas y barras; personas y líneas bajan al 60 % (los bloques siguen atenuados).
  - `nombres`: los sectores toman su nombre.
  - `exterior`: el anillo exterior y su nombre.
  - `recorrer`: el aprendiz va del centro a cada sector y vuelve (1,3 s por tramo); las líneas y las fuerzas lo siguen. Con `recorrer=no` no se mueve: solo queda listo para otro recorrido.
- **Ida y vuelta.** Cada número sale del estado, así que retroceder o saltar a un paso deja lo mismo que llegar avanzando.
- **Colores.** Solo de la paleta (`--principal`, `--secundario`, `--tinta`, `--tinta-2`, `--fondo`): sirve en modo oscuro y con «Apariencia». Las mezclas con el fondo («al 60 %») se hacen en sRGB, como se ven.
- **Respaldo SVG** (sin WebGL, `?plano`, y si falla el 3D): el mismo piso en plano, con la misma disposición y los mismos pasos.
- **Prueba:** `muestrario-figuras`, `28-contextos` (D109). **Fuente:** `herramientas/tres/contextos.js`.

### El campo de marcas (`figure.campo` con `data-3d`)

Es el campo de `datos.js` dibujado con esferas (11 dic): una malla con instancias, el piso inclinado hacia la cámara y el recinto y la flecha planos sobre el piso. Su código está en `datos.js` y no en `tres.js`, porque comparte la geometría y los estados con la versión SVG, que es su respaldo. Uso en «Figuras e interacción».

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
- **Opciones de `Tres.escena(fig, op)`:** `fov` (28), `margen` alrededor de la caja (0,55), `apertura` del desenfoque (0,008), `giro` máximo al arrastrar (0,44 rad), `vuelve: false` para que la figura se quede donde la dejan al soltarla (por defecto vuelve sola a 0; 11 dic, D9 de la Clase 2 de Estadística PUJ) y `foto: false`.

### Presupuesto y medición

- **La máquina de Galton** (Mac M4, 26 nov): 23 llamadas de dibujo, unos 440.000 triángulos por cuadro (cuentas y sombras) y 0,9 ms de CPU. La GPU tarda unos 5 ms por cuadro y 8 ms con desenfoque. Al entrar, ningún cuadro pasa de 18 ms, y con la figura quieta no se dibuja nada.
- **Medir** con `Tres.figuras.<id de la diapositiva>.info()` en la consola, antes y después de cada cambio. La GPU se mide leyendo un píxel (`readPixels`), porque `gl.finish()` no espera en Chrome sobre Metal.
- **Contar antes de optimizar** (skill `threejs-performance`): instancias para lo repetido, pocos segmentos en lo pequeño y piezas fijas con la matriz compuesta una vez.

### El banco 3D: modelos propios (`figure.modelo3d`; 17 dic)

Los objetos con significado (una caja de Skinner, una persona, un perro) salen del **banco 3D** (`diapositivas-web/banco3d/`): modelos propios hechos **en código** con un kit (`banco3d/kit/kit3d.js`, dentro de `tres.js` como `Kit3D`) y con el método de la skill `modelar-3d`. Cada modelo es un script en `motor/tres/banco/<nombre>.js`; la clase enlaza los que usa:

```html
<script src="motor/tres/tres.js"></script>
<script src="motor/tres/banco/caja-skinner.js"></script>
…
<figure class="modelo3d" data-modelo="caja-skinner" data-rotulos="palanca: palanca | comedero: comedero"
        data-inicial="vuelta=-0.1" data-estados="luz=1 | pose=presiona | bolita=1 | pose=come | foco=palanca; atenuar=resto"
        aria-label="…"></figure>
```

| Atributo | Qué | Por defecto |
|---|---|---|
| `data-modelo` | el nombre del modelo del banco | — |
| `data-op` | opciones de la fábrica, en JSON (`{"edad": "nino", "torso": "principal"}`) | las del modelo |
| `data-rotulos` | «parte: Texto \| …», los nombres que se muestran (se traducen) | ninguno |
| `data-estados` | un estado por paso, separados con «\|»; cada uno cambia solo lo que nombra (varios con «;») | sin pasos |
| `data-inicial` | un estado antes del primer paso | reposo |
| `data-tocar` | «si» o «palanca luz»: las partes que se tocan en el modelo (sus `toques`): al pasar el puntero, contorno del principal y el rótulo de lo que hacen; un clic las hace actuar; un clic fuera del modelo avanza | nada se toca |
| `data-botones` | «presionar \| comer \| Texto: pose=x > pose=y»: botones que hacen actuar al modelo (una acción del modelo o un texto con su estado; «>» encadena) | sin botones |
| `data-opciones` | «edad \| complexion \| torso»: opciones del modelo que se cambian en vivo | sin opciones |
| `data-simulacion` | una simulación: `programas` (caja de Skinner) | ninguna |
| `data-panel` | selector, dentro de la diapositiva, donde van los controles (si no, van debajo de la figura) | debajo |
| tamaño | `width` y `height` en el CSS de la clase | 900 × 640 px |

- **Interacción (17 dic; el docente eligió botones, opciones en vivo y la simulación).**
  - **Se actúa sobre el objeto** (decisión del docente: «presionar la palanca» es tocar la palanca). Con `data-tocar`, las partes tocables laten dos veces al entrar (con su contorno), y al pasar el puntero muestran el contorno del principal y el rótulo de la acción, al lado de la parte. En una simulación, tocar la palanca es la respuesta. Lo que no tiene parte (volver, señalar) y las opciones van en el panel lateral, por bloques con título («Acciones», «Opciones», «Programa», «Registro acumulativo»).
  - **Lo hecho a mano es una capa aparte.** Los botones y la simulación mueven el modelo sin tocar los pasos; al cambiar de paso vuelve a mandar la diapositiva (ir y volver siguen exactos). Las opciones (edad, ropa) duran mientras se está en la diapositiva; el modelo se reconstruye con la misma escala, así que un niño se ve más pequeño que un adulto.
  - **Qué ofrece cada modelo:** sus `acciones` (los botones, con su texto) y sus `opcionesUI` están en su `modelo.js`. La caja de Skinner: presionar, comer, olfatear, luz, apagar y volver. La persona base: saludar, caminar, aplaudir, leer, señalar, sentarse y pararse; opciones edad, complexión, camiseta y pelo.
  - **`data-simulacion="programas"`** (caja de Skinner): programas de reforzamiento (razón fija y variable, intervalo fijo y variable, extinción; `data-programas="rf5 if10 ext"` para elegir), con «Presionar la palanca» (el estudiante hace de rata), «La rata sola» (2 minutos simulados en 20 s, con la conducta típica de cada programa y `data-semilla`) y el registro acumulativo con una marca diagonal en cada refuerzo. Fuente: `herramientas/tres/simulaciones.js`.
  - Los controles no avanzan la diapositiva y no salen en el PDF.
- **Estados.**
  - `pose=<p>`: va a esa pose, con una mezcla suave desde la anterior (y `pose=reposo`).
  - `ciclo=<c>` (con `vueltas=N`, 2 por defecto): recorre el ciclo (caminar, aplaudir) y queda en su primera pose. Es de una sola vez: no se repite en el paso siguiente.
  - `<valor>=<n>`: un valor del modelo, de 0 a 1 en general (`bolita=1`, `luz=0.5`, `libro=1`).
  - `foco=a,b | no`: las partes en foco (también un pivote o un grupo: todo lo que cuelga de él) toman un tinte del principal; con `atenuar=resto`, lo demás se mezcla hacia el fondo (no se transparenta). `foco` muestra también los rótulos de lo que enfoca; `nombres=a,b | no` los pone aparte.
  - `vuelta=<n>`: medias vueltas del modelo (0,5 es de perfil). `acercar=<parte> | no`: la cámara se acerca a esa parte, con desenfoque.
- **Qué trae cada modelo** (poses, ciclos, valores, partes y opciones): su `partes.json` y su `ficha.md` en `banco3d/modelos/<nombre>/`, y la **vitrina** (`banco3d/vitrina/index.html`), que los recorre andando.
- **Colores.** Cada parte tiene un rol (`base`, `base_2`, `oscuro`, `principal`, `secundario`, `piel`, `acento`) que la figura pinta con la paleta: sirve en modo oscuro y con «Apariencia».
- **Se ve como maqueta:** contorno fino (opción `contorno` de `Tres.escena`), sombra en el piso, luz de estudio y la escala de las demás figuras (el modelo, que viene en metros, se lleva a 6 unidades).
- **Respaldo SVG** (sin WebGL, `?plano`): la silueta del modelo de frente, hecha con las cajas de sus partes, con los mismos pasos.
- **Ida y vuelta.** Todo sale de `poner(estado)` del kit, una función pura: retroceder o saltar a un paso deja lo mismo que llegar avanzando.
- **Un modelo nuevo** no se hace en la clase: va al banco con la skill `modelar-3d` (`herramientas/modelo3d.py`). **Prueba:** `banco3d/vitrina` (0 errores con `revisar --pasos`). **Fuente:** `herramientas/tres/banco.js`.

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
