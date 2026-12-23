/* motor/datos.js — matriz (F), gráficos de datos: nube con recta y serie de puntos (G), campo de marcas (I), curva con
   áreas (J), los esquemas de la meta (3 dic 2026): recta de decisión (K) y marco de hipótesis (L), grupos (M, una variable
   por grupo en puntos, cajas, histograma y rangos; 6 dic), árbol de decisión (N, esquema de la meta; 6 dic), cadena (O,
   esquema de la meta; 11 dic), barras de datos (P; 11 dic), escala de respuesta (Q; 11 dic), tabla esquema (R; 11 dic),
   categorías con una marca por persona (S; 11 dic), recta de medida (T, esquema de la meta; 11 dic) y escalera
   acumulativa (U, esquema de la meta; 11 dic).
   Módulo del motor (27 nov 2026; GAP del taller de AFE). Contrato: SISTEMA.md. Uso: MOTOR.md («Figuras de datos»).
   Se carga después de verbos.js:  gsap → motor.js → objetos.js → verbos.js → datos.js → (la clase)

   Cuatro objetos, cada uno un <figure> (o un <svg> anidado dentro del svg.diagrama de un escenario) que dibuja su SVG
   con datos reales. Las opciones van en data-* o en un <script type="application/json"> hijo con las mismas claves en
   camelCase (data-* manda). Un valor puede ser una ruta a los datos de la clase (DATOS.verbal.r, DATOS.nueve.factores.0
   .residuos), JSON, #id de un <script> con JSON, o texto: listas con espacios («0,84 0,81»), matrices con «;» entre
   filas, nombres con «|» («Info|Párr|Orac»).

   Comunes a los cuatro
     data-estados="a=…; b=… | c=…"   un estado por «|» (cambios con «;»); cada estado es un paso del objeto. En una
                                     diapositiva van seguidos, o en los pasos que diga data-pasos-en="2 3 5"; en un
                                     escenario, en los momentos de data-pasos-en="1.1 2.0 2.2" (uno por estado).
     data-caja="x y ancho alto"       en un escenario, el lugar de la figura en % de su caja (por defecto, toda la caja).
     data-interactivo                 lo pone el objeto en lo que recibe clics (el clic no avanza la diapositiva).
     data-esquema="DATOS.esquemas.x"  (3 dic) un objeto con opciones (las mismas claves, en camelCase) escrito una vez en
                                     datos/esquemas.js: el esquema de la meta vuelve con el mismo dibujo en cada recorrido.
                                     Manda data-*, después el JSON del <script> y al final el esquema.
   Todo se reconstruye: reset() vuelve al estado inicial con valores absolutos y cada estado se arma con tweens
   absolutos en la línea de tiempo del paso. Sin línea de tiempo (un clic, una perilla), anima solo o, con
   Motor.instantaneo, queda al instante. En ?imprimir y en el celular cada estado queda en su final y nada atenuado.
   Desde JavaScript: Motor.controlador(fig) da el objeto, con aplicar('clave=valor; …', tl, at) y los métodos de cada uno.

   MATRIZ   <figure class="matriz" data-valores="DATOS.verbal.r" data-claves="DATOS.verbal.claves">
     data-valores           la matriz (n × n de correlaciones o de residuos; n × m para una tabla de contingencia)
     data-conjuntos         otras matrices con nombre: «res1=DATOS.…; res2=…» o en línea «dos=0 0,1; 0,1 0» (las que
                            usan los estados o una perilla; cuentan para el ancho de la celda). «inicial» es data-valores.
     data-claves            un nombre corto por variable (las clases y los estados los usan); por defecto 1, 2, …
     data-nombres           los rótulos (lista con «|», o un objeto por clave como DATOS.nombres); también
                            data-nombres-filas y data-nombres-columnas. Pasan por Motor.t.
     data-forma             completa (por defecto) | inferior | superior (triangular; la matriz debe ser simétrica)
     data-diagonal="no"     sin diagonal (una triangular sin diagonal se compacta: n − 1 filas y columnas)
     data-decimales (2) · data-letra (28; nunca menos de 26) · data-celda (lado mínimo; si no, lo que pidan las cifras)
     data-escala            el |valor| de la sombra más intensa (por defecto, el mayor fuera de la diagonal)
     data-color             principal | secundario | tinta | signo (los negativos en el secundario) | grupos
     data-grupos="v v v e e" el grupo de cada variable: con color=grupos cada bloque toma su tono (1.º principal,
                            2.º secundario, los demás tinta) y los cruces quedan en gris
     data-orden             el orden en pantalla (claves o números desde 1, o una ruta): «info percep parr …»
     data-elegida="signif parr"  la celda señalada al entrar (fila columna) · data-clic: un clic en una celda la elige
     data-lado-columnas     arriba | abajo (por defecto, abajo en la inferior)
     data-base              la base de la que sale la matriz (DATOS.nueve.puntajes: una fila por persona, una columna por
                            variable, en el orden de data-claves): una rejilla de tonos sin cifras en la caja de las celdas,
                            con sus columnas en el orden de la matriz y filas delgadas (301 en el alto de 9 celdas); el tono
                            es el puntaje estandarizado en su columna. data-vista="base" la muestra al entrar
     Estados: valores=<conjunto o ruta> (las cifras cuentan y la sombra cambia) · orden=<lista|natural> (filas y
              columnas se reordenan; ORDENAR en bloques; con la base a la vista, se mueven sus columnas) · color=… ·
              cifras=si|no · elegir=<fila col>|no · decimales=N · escala=V · base=si|no (TRANSFORMAR: con si, la
              matriz se pliega en su primera fila y de ahí se despliega la base; con no, la base se condensa en esa
              fila y la matriz se despliega; lo demás del estado cambia con las celdas plegadas)
     Partes:  g.celda (con .con-<clave> de sus dos variables, .f-<fila>, .c-<columna>, .diagonal, .bloque-<grupo> o
              .cruce, .elegida) > g.pos > rect.sombra, rect.borde, text.valor; text.rotulo.fila/.columna (.con-<clave>,
              .eje-x en la columna elegida, .eje-y en la fila); rect.seleccion. Un verbo sobre una celda:
              data-de="#m .con-orac.con-signif" (SEÑALAR la enmarca en el principal; la sombra y la cifra no cambian de
              color, para que la cifra se siga leyendo) y data-entre="#m .celda".
     JS:      valores(v, tl, at) · mezclar(a, b, t) (al instante: a + t·(b − a); la perilla «controlar el factor») ·
              ordenar(orden, tl, at) · elegir(fila, col, tl, at) · color(modo, tl, at) · cifras(si, tl, at) ·
              detalle() · enlazar(objeto con seguir(detalle, tl, at)).
     Evento:  «matriz:celda» (burbujea) con detail { fila, columna, i, j, valor, figura } al elegir una celda.

   NUBE     <figure class="nube" data-puntos="DATOS.verbal.puntajes" data-claves="…" data-x="parr" data-y="signif">
     data-puntos + data-x/data-y  una fila por persona y la columna (clave o número) de cada eje; la escala es común a
                            todas las columnas, así cambiar de par solo mueve los puntos. O data-x y data-y como dos
                            vectores (DATOS.indep.orac), cada eje con su escala (data-escala="comun" para la misma).
     data-nombres · data-eje-x · data-eje-y   el nombre de cada eje (X en el principal, Y en el secundario)
     data-z                 un tercer vector para las franjas (la habilidad que se fija)
     data-recta="no" · data-r="no" · data-decimales (2) · data-dominio-x="0 8" · data-dominio-y · data-ancho (640) ·
     data-alto (440) del área de datos · data-radio (6) · data-enlace="#matriz": sigue a la celda elegida de esa matriz
     Estados: par=<x y> (los 301 puntos van a su lugar, la recta y la r los siguen) · franja=<a b>|no (los de z entre a
              y b toman el principal, los demás bajan al 60 %; la recta y la r pasan a ser las de la franja, con su n)
     Partes:  circle.punto.p<k> (k desde 1, una por persona; .dentro y .afuera con franja), line.recta, text.valor-r,
              text.nombre-x, text.nombre-y, line.eje.
     JS:      par(x, y, tl, at) · franja(a, b, tl, at) (null: sin franja) · calculo() → { r, n } · evento «nube:cambio».

   SERIE    <figure class="serie" data-y="Datos=DATOS.paralelo.observados; Azar=DATOS.paralelo.azar95">
     data-y                 las series: «nombre=valores» separadas por «;» (o data-series en JSON: [{nombre, y, estilo}])
     data-x                 los valores de x (por defecto 1, 2, …) · data-estilos="principal; tinta punteada"
     data-eje-x · data-eje-y · data-dominio-y · data-ancho (600) · data-alto (420) · data-radio (8) · data-hasta
     Estados: entra=<k> (la serie k se dibuja; las que entran en un estado empiezan ocultas) · sale=<k> · hasta=<m>
              (se ven los m primeros puntos: la curva crece clic a clic) · y<k>=<valores> (la serie k cambia de valores)
     Partes:  g.trazo-serie.s<k> > path.linea, circle.punto.p<i>, text.nombre-serie (etiqueta directa al final).

   CAMPO    <figure class="campo" data-n="301"> o data-grupos="DATOS.estudiantes.escuela"
     data-n · data-grupos (el grupo de cada marca) · data-nombres-grupos="P=Pasteur|G=Grant-White" ·
     data-forma="cuadricula|dispersa" · data-semilla (1) · data-columnas · data-separacion (32) · data-radio ·
     data-color="tinta|tenue|linea"
     Desde el 11 dic 2026 (GAP D de la Clase 2 de Estadística PUJ 2027-1):
     data-3d                las marcas son esferas con la luz de estudio (Tres.escena; la clase enlaza motor/tres/tres.js).
                            Sin WebGL, sin tres.js o con ?plano va el SVG, que es la misma disposición. data-inclinacion (55°).
     data-posiciones        las posiciones, de 0 a 1: una lista de [x, y] (todo el campo) o, con data-lados, un objeto con una
                            lista por zona ({ izquierda: […], derecha: […] }, o posIzquierda y posDerecha), cada zona de 0 a 1.
                            Una lista de esos objetos son tandas (rondas). Con data-ancho (960) y data-alto del campo, en px.
     data-lados="izquierda derecha"  dos zonas a los lados de una línea, sobre una superficie.
     data-ocultas=<sel> (lo que empieza oculto; lo que cae en un estado ya empieza oculto) · data-inicio="agrupar=si; …" (un
     estado ya puesto al entrar) · data-recinto y data-flecha (sus rótulos: «describir», «generalizar») · data-letra (30)
     Estados: encender=<sel> (al principal; lo demás al 60 %) · contrastar=<sel> (al secundario) · separar=si|no (un
              bloque por grupo) · agrupar=si|no (las encendidas salen a un lado y dejan su hueco) · rotulos=si|no (el
              nombre y el número de cada grupo) · caer=<sel> (caen y se asientan) · ocultar=<sel> · exponer=<s> (lo que
              cayó en este estado se oculta a los s segundos, en el mismo paso) · recinto=<sel>[:<texto>]|no (rodea esas
              marcas; pasa de un grupo a otro) · flecha=si|no (de la muestra agrupada a la nube) · foco=recinto|flecha|no
              (al principal) · acercar=<sel>|no (solo en 3D: la cámara se acerca).
              <sel>: «muestra 30» (con la semilla) · «grupo P» · «tanda 2» · «lado izquierda» · «1 5 9» · «todas» · «no»;
              en caer, ocultar, recinto y acercar también «encendidas» y «resto».
     Partes (SVG): circle.marca.m<k> (.g-<grupo>, .t-<tanda>, .l-<lado>, .encendida, .contraste), circle.hueco,
              text.rotulo-grupo.g-<grupo>, rect.superficie, line.linea-lados, rect.recinto-campo, text.rotulo-recinto,
              g.flecha-campo. En 3D no hay partes para los verbos: el recinto y la flecha son estados.
     JS:      aplicar('caer=tanda 1', tl, at) · estado() · medidas() → { ancho, alto, radio, campo, posiciones }.

   CURVA    <figure class="curva" data-curvas="h0=DATOS.valorp.h0; h1=DATOS.valorp.h1"> (29 nov 2026; GAP A de la Clase 14)
     Una o más curvas de distribución sobre un eje, con áreas sombreadas que el objeto calcula desde los datos (la
     probabilidad es un área). Sirve para el valor p, la zona de rechazo, la potencia, los intervalos, el puntaje z y el
     error estándar de medida. Se registra como figure.curva o svg.curva (no «.curva»: hay <path class="curva"> en clases).
     data-curvas            «clave=datos; clave=datos». Los datos son pares [x, densidad] (DATOS.valorp.h0) o «normal media de»
                            («z=normal 0 1»). La primera es la del área (data-area="h0" la cambia); la segunda, la de la potencia
                            (data-curva-potencia). Una curva que entra en un estado (entra=h1) empieza oculta.
     data-estilos           el tono de cada curva («h0=tinta; h1=secundario»; por defecto tinta, secundario, principal, tenue)
     data-nombres           etiqueta directa de cada curva («h0=H<sub>0</sub>; h1=H<sub>1</sub>»), con data-lado-nombres
                            («h1=derecha»: arriba del pico, por defecto, o al lado del flanco, izquierda | derecha)
     data-relleno           «si» o las claves: el área bajo la curva en un tono suave
     data-dominio="−0,7 0,8" · data-marcas="−0,6 −0,4 …" (o una ruta; si los números no caben, se ralean solos) ·
     data-eje-x (el nombre del eje, centrado; en dos líneas si no cabe) · data-ancho (960) · data-alto (340) del área
     data-monton            las muestras simuladas: pares [x, nivel] (DATOS.valorp.simulados.pila) o valores sueltos con
                            data-clase (el ancho de cada casilla). Cada muestra es una marca; la escala es la de la densidad
                            (N · clase marcas = área 1), así el montón y la curva coinciden.
     data-simbolo="r"       el rótulo de la marca («r = 0,10») · data-simbolo-area ("p") · data-decimales (2: marca y críticos)
     data-centro            el centro de las dos colas y del espejo (por defecto, la media de la curva del área)
     data-alfa (0,05) · data-criticos="dos=0,146; derecha=0,123" (si no, salen de la curva y de alfa)
     data-formato-colas="porcentaje" (el área de las colas en %, para un percentil; por defecto «p = 0,18»)
     data-cifras="no" · data-marca, data-colas, data-zona, data-entre, data-potencia: el estado inicial (como en los estados)
     data-perilla="#id"     la perilla que manda cuando un estado dice zona=perilla o marca=perilla (interaccion.js)
     Estados (absolutos):
       entra=<claves> · sale=<claves>     curvas (se dibujan o se funden), monton, marca, colas, zona, entre, potencia
       atenuar=<claves> · realzar=<claves>  al 60 % y de vuelta (en el PDF y el celular nada se atenúa); «todo»
       monton=<k>|todo|no                 MULTIPLICAR: se ven las k primeras muestras; las nuevas caen y se apilan
       marca=<v>|perilla|no               la línea en v con su rótulo en la banda de arriba; si ya estaba, viaja (ESCALAR)
       espejo=si|no|auto                  la marca reflejada en el centro (auto: con colas=dos)
       colas=dos|derecha|izquierda|no     el área más allá de la marca (y de su espejo), en el principal, con su cifra
                                          («p = 0,18»; «p < 0,001» bajo 0,001), que sigue a la marca
       zona=dos|derecha|izquierda|perilla [tipo]|no   la zona de rechazo de alfa: el área desde los críticos, con «2,5 %» en
                                          cada cola y el crítico bajo el eje. Entre dos tipos, la zona se TRANSFORMA (una cola
                                          se retira y la otra crece). zona=perilla sigue a un selector de tipos
                                          (<button data-valor="dos">…<button data-valor="derecha">) o a un deslizador de alfa
       alfa=<a>                           cambia alfa (la zona crece o se encoge)
       entre=<a b>|no                     el área entre dos valores (intervalo, ± 1 DE, error de medida), con su % adentro
       potencia=si|no                     el área bajo la segunda curva más allá de los críticos, en el secundario
       cifras=si|no                       las cifras de las áreas (al aparecer, cuentan desde 0)
       ver=no|si                          la figura entera se va y vuelve con su estado (una figura que sale y vuelve)
     Partes:  g.distribucion.k-<clave> > path.linea, text.nombre-curva · g.monton rect.muestra.m<k> · g.colas
              path.cola.derecha/.izquierda, text.cifra-colas · g.zona path.zona.derecha/.izquierda, line.borde,
              text.critico, text.cifra-zona · g.entre path.entre · g.potencia path.potencia · g.marca path.linea-marca,
              text.valor-marca, g.espejo. Sirven de actores para SEÑALAR (data-de="#c .cola.derecha").
     JS:      aplicar('marca=0,5; colas=dos', tl, at) · marca(v, tl, at) · calculo() → { marca, colas, zona, entre,
              potencia } · area(clave, a, b) · evento «curva:cambio» con calculo() al terminar cada cambio.

   DECISIÓN <figure class="decision" data-esquema="DATOS.esquemas.valorp" data-puntos="a=0,035"> (3 dic 2026; esquema de
            la meta). Una recta con cortes que la dividen en zonas, cada una con su veredicto, y puntos o tramos que caen en
            ellas: p contra α, KMO, RMSEA, cargas, asimetría. Geometría fija (nombre del eje, fila de valores, banda con el
            eje, cifras, nombres de zona y su segunda línea, fuente), así vuelve igual en cada recorrido. svg.decision
            dentro de un svg.diagrama.
     data-de · data-a       el rango (por defecto 0 y 1)
     data-cortes            uno o más cortes («0,05» o «0,05 0,08»): raya alta y cifra en tinta; n cortes, n + 1 zonas
     data-simbolo-corte     la letra del corte («α»: «α = 0,05»)
     data-partida="v f"     tramo partido: hasta v ocupa la fracción f del eje («0,10 0,5»), con «//» en el eje
     data-marcas            rayas extra con su número (los números que no caben se callan; los cortes primero)
     data-zonas · data-subzonas   el nombre de cada zona y su segunda línea, con «|» («se rechaza H<sub>0</sub> | …»);
                            si un nombre choca con el de al lado, el de la zona más angosta sube con una línea guía
     data-tonos             principal | secundario | tenue | fuerte | no (sin banda), uno por zona con «|»
     data-eje               el nombre de la recta, arriba a la izquierda («valor <i>p</i>»)
     data-simbolo           el de los valores («p»: «p = 0,035»; en cursiva si es una letra, derecho si es un nombre)
     data-decimales         los de las cifras de los puntos (por defecto, los escritos; bajo 0,001 con 3 o más: «< 0,001»)
     data-puntos="a=0,0004; b=0,18" · data-tramos="ic=0,031 0,059" (un punto y un tramo pueden compartir clave)
     data-fuente            la cita, debajo · data-ancho (960) · data-zona (auto) · data-pasos-en
     data-arrastrar="a"     (ronda 2, 6 dic) ese punto se arrastra sobre la misma escala de la recta (tramo partido incluido),
                            entre data-arrastrar-de y data-arrastrar-a (por defecto, toda la recta), con el ratón, el dedo o
                            las flechas (1 % de la recta; con Mayús, 5 %; Inicio y Fin). Es la perilla y la recta en una sola
                            línea. Pista tácita, como la perilla: mientras queden estados que lo muevan («a=0,05 | a=0,001»)
                            va guiado; después del último queda libre, con un aro, y late una vez. Lo hecho a mano dura
                            hasta el próximo cambio de paso (el punto vuelve) y la zona de zona=auto lo sigue. El valor se
                            emite como el de una perilla: Motor.controlador(fig).escuchar((v, d) => …), o el evento
                            «motor:perilla» en la figura (burbujea; detail { valor, posicion, origen: reinicio | paso |
                            mano | vuelta, final, instantaneo, perilla: la figura, punto }). data-arrastrar-decimales: los
                            de «valor» (por defecto, los del punto o los de los límites). poner(v) lo lleva desde JavaScript.
     data-tonos-puntos="e=principal; c=secundario; lev=tinta"   el color de cada punto (por defecto, principal; 6 dic)
     data-sin-cifra="e c" (o «todos»)   puntos sin su rótulo de valor: la cifra va en el texto (cifra en un solo lugar)
     Estados: entra=<claves> · sale · atenuar · realzar · <clave>=v (el punto viaja y su cifra cuenta) ·
              tramo=<clave> a b (el tramo cambia; al entrar crece desde su punto) · zona=auto|k|no (auto: la zona del
              último punto queda entera y en negrilla; las demás al 60 %) · ver=si|no ·
              subzonas=DATOS.… o «a / b» (la segunda línea cambia con un fundido: la misma recta en otro papel,
              «no se cumple | se cumple» en un supuesto y «es significativo | no es significativo» en la prueba; 6 dic)
     Partes:  g.zona.z<k> (.tono-…, .activa) > rect.banda, text.nombre-zona, text.subzona, path.guia · line.corte ·
              text.numero.cifra-corte · g.punto.k-<clave> > circle.punto, text.valor · g.tramo.k-<clave> > line.tramo
     JS:      aplicar('b=0,20', tl, at) · calculo() → { zona, nombre, puntos } · evento «decision:cambio».

   HIPÓTESIS <figure class="hipotesis" data-h0="…" data-h1="…" data-simbolos="<i>r</i> = 0 | <i>r</i> ≠ 0"> (3 dic 2026;
            esquema de la meta). Dos cajas en HTML (el texto se acomoda solo) con el nombre, el enunciado y la forma
            simbólica, y un sello debajo de cada una con la decisión. Sin tachar (decisión del docente, 3 dic).
     data-nombres («H<sub>0</sub> | H<sub>1</sub>») · data-forma="lado|pila" · data-sellos (cuatro, con «|»: «se rechaza |
     los datos la respaldan | no se rechaza | sin evidencia suficiente») · data-foco · data-decision (el estado inicial)
     Estados: foco=h0|h1|no (la otra al 60 %) · decision=rechaza|mantiene|no (rechaza: H0 al 60 % con «se rechaza» y H1
              en el principal con «los datos la respaldan»; mantiene: H0 con «no se rechaza» y H1 al 60 % con «sin
              evidencia suficiente») · h0=… · h1=… · s0=… · s1=… (otro caso, el mismo dibujo: el texto cambia con un
              fundido) · ver=si|no
     Partes:  .h-col.h0 > .h-caja (.es-foco) > .h-nombre, .h-enunciado, .h-simbolo; .h-sello (.gana)

   GRUPOS   <figure class="grupos" data-valores="DATOS.tratamiento.rendimiento" data-grupos="DATOS.tratamiento.grupo">
            (6 dic 2026; GAP A de la Clase 15). Una variable cuantitativa por grupo, una marca por persona, en tres vistas
            de los mismos datos y una fila de rangos. Sirve para comparar dos o más grupos (t, ANOVA, Mann-Whitney,
            Kruskal-Wallis), condiciones de un experimento o grupos contrastados. El primer grupo va en el principal, el
            segundo en el secundario y los demás en tinta.
     data-valores + data-grupos   un valor y la clave de su grupo por persona (dos vectores), o data-valores="E=71 68 …; C=…"
     data-orden="E C"       el orden de los grupos (arriba el primero) · data-nombres (DATOS.tratamiento.grupos, o
                            «E=Experimental|C=Control»)
     data-eje               el nombre del eje · data-dominio="50 90" · data-marcas (las del eje; por defecto, redondas) ·
     data-clase             el ancho de cada clase del histograma (por defecto, el paso de las marcas del eje)
     data-ancho (960) del área de datos · data-alto-franja (150, el alto de cada grupo) · data-radio (9) ·
     data-decimales (1, la cifra de la media) · data-ee (el error estándar del tramo; si no, el de la t de Student con
     los datos que se ven) · data-rotulo-banda («±1 DE») · data-posiciones="1 5 10 …" (los números de la fila de rangos)
     data-perilla="#id"     el selector de vistas que manda con vista=perilla: una .perilla de interaccion.js con
                            <button data-valor="puntos">Puntos</button>, «cajas», «histograma» (y «rangos»)
     data-vista, data-puntos="no", data-media, data-bandas, data-tramo, data-rotulo…: el estado inicial (como en los estados)
     Vistas:  puntos (una franja por grupo: cada persona en su valor, sin taparse) · cajas (el diagrama clásico de Tukey:
              caja de Q1 a Q3 con cuartiles tipo 7, los de JAMOVI, mediana gruesa, bigotes con tapa hasta el último dato a
              1,5 RIC y los atípicos como puntos; sin la nube de puntos) · histograma (clásico: barras contiguas con el
              ancho de data-clase y, encima, la curva de densidad, una KDE gaussiana con el ancho de banda de Silverman en
              la escala de los conteos) · rangos (todos en una sola fila, de menor a mayor, con el color de su grupo).
              De una vista a otra las marcas viajan a su lugar (a su barra, a su caja) y se funden. (Ronda 2, 6 dic.)
     data-tope              el conteo más alto de la escala del histograma (por defecto, el mayor de los estados escritos;
                            si una perilla lleva la figura más lejos, la escala cede sola)
     Estados (absolutos; <grupos> es «si», «no» o las claves: «E», «E C»):
       vista=puntos|cajas|histograma|rangos|perilla    TRANSFORMAR; con perilla, sigue al selector (entre dos vistas, viajan)
       puntos=si|no                       las marcas (con no, quedan el eje y los nombres: la apuesta); entran de izquierda a derecha
       media=<grupos>                     la línea de la media, con su cifra (cifras=no la quita: cada cifra en un solo lugar);
                                          en las cajas, un rombo pequeño sin cifra
       mediana=<grupos>                   la línea punteada de la mediana; en la fila de rangos, en la posición central del grupo
       bandas=<grupos>                    la banda de ±1 DE de cada grupo, que crece desde su media, con su rótulo
       tramo=si|no                        la diferencia entre las dos primeras medias, con una marca cada error estándar
       desplazar=<grupo> <d>|no           el grupo entero se corre d unidades · dispersar=<grupo> <k>|no: sus desvíos se
                                          multiplican por k (se ensancha desde su media). La media, la banda, la caja y
                                          el tramo los siguen, y las barras y la curva del histograma se recalculan.
       converger=<grupos>                 CONVERGER: las marcas van a la media de su grupo (con «no» vuelven: ESCALAR); solo
                                          en la vista de puntos, que es donde se ven las marcas
       atenuar=<grupos>                   el grupo al 60 % · numeros=si|no: las posiciones bajo la fila de rangos (1, 5, 10…)
       rotulo=<texto>|no                  la nota bajo el eje («Datos simulados», «Simulación») · ver=si|no
     La recta del centro (22 dic; Clase 7 de Estadística PUJ 2027-1; en MOTOR.md, completa): mitades=<grupos> · apoyo=media|<valor>|
       <grupo>:<valor>|no · moda=<grupos> · valor=<persona>:<valor>|no · arrastrar=todas|<personas>|no · dominio=<de a>|no ·
       resaltar=media|mediana|moda|<personas>|no · rotular=si|no; data-colores, data-tonos, data-nombres-en="arriba".
     Partes:  circle.marca.m<k>.g-<grupo> (.alta o .baja según su mitad en el orden de todos; .atipico), g.grupo-personas
              .g-<grupo>, text.nombre-grupo, g.media.g-<grupo> > line.linea-media, text.cifra-media, line.linea-mediana,
              rect.banda-de, text.rotulo-banda, g.caja-tukey, g.histograma.g-<grupo> > rect.barra, path.densidad,
              path.rombo-media, g.tramo-diferencia, g.eje-valores (text.nombre-eje),
              g.fila-posiciones text.posicion, text.rotulo-datos. Sirven de actores (data-de="#f .marca.alta").
     JS:      aplicar('vista=cajas', tl, at) · vista(v) · desplazar(grupo, d) y dispersar(grupo, k), al instante (la perilla
              de la clase lleva la figura cuadro a cuadro) · calculo() → { grupos: { E: { n, media, de, mediana, q1, q3,
              min, max } }, diferencia, ee, t, gl, welch: { ee, t, gl } } con lo que se ve · evento «grupos:cambio».

   ÁRBOL    <figure class="arbol" data-esquema="DATOS.esquemas.arbol" data-estados="camino=student"> (6 dic 2026; GAP B de
            la Clase 15; esquema de la meta). Árbol de decisión horizontal: preguntas, ramas con su rótulo y hojas, todas
            en la última columna. Una hoja puede recibir ramas de varias preguntas. En tinta y tenue; el camino, en el
            principal. Pide unos 1300 px de ancho para leerse a 26 px (C3 o a todo el ancho).
     En el esquema (o en el JSON de su <script>): raiz («Pruebas de dos grupos», el título sobre la primera pregunta) ·
       nodos: [{ id, texto, ramas: [{ rotulo, va }], nota }] (la primera es la raíz; nota: un texto pequeño bajo la caja,
       para lo que no merece rama, 7 dic) · hojas: [{ id, texto }] ·
       caminos: { student: 'cuanti:Sí normal:Sí homog:Sí', … } (cada tramo es «nodo:rama», con el comienzo del rótulo
       de la rama o su número)
     data-ancho-nodo (220) · data-ancho-hoja (210, el máximo) · data-fila (la distancia entre hojas) · data-letra (26)
     Un rótulo con paréntesis va en dos renglones («Sí» y «(p > 0,05)»): arriba de su tramo si la rama sube, debajo si baja.
     Estados: camino=<nombre>|<hoja>|<nodo:rama …>|no (varios con «+»: «mw+mwOrdinal»; una hoja enciende todos sus
              caminos; las ramas se dibujan una tras otra, a 6 px) · atenuar=auto|si|no (auto: lo que no está en el camino
              baja al 60 % cuando el camino llega a una hoja; así un camino a medias no apaga el resto) · foco=<nodo|hoja>|no
              (esa caja en el principal con sus ramas, lo demás al 60 %) · ver=si|no
     Partes:  g.nodo.n-<id> y g.hoja.h-<id> (.en-camino, .en-foco) > rect, text.texto-nodo, text.nota-nodo · g.rama.r-<nodo>-<k>.a-<destino>
              (.en-camino) > path.linea, path.viva, text.rotulo-rama · text.raiz-arbol
     JS:      aplicar('camino=welch', tl, at) · camino(v) · estado() → { camino, hojas, foco, … } · evento «arbol:cambio».
     Vertical (11 dic 2026; GAP B de la Clase 3 de Estadística PUJ 2027-1): data-orientacion="vertical" (u orientacion en el
       esquema) dibuja el mismo esquema de arriba abajo, como una jerarquía (tipos de variables, refuerzo y castigo,
       fuentes de evidencia). Todas las cajas del mismo ancho; cada hoja a su profundidad (hojasEnSuProfundidad=no las
       lleva a la última fila); una caja sin hijos a la vista se dibuja como hoja (.sin-hijos).
       data-ancho-nodo (300, el máximo) · data-hueco (36, entre columnas) · data-fila (64, entre filas; más si las ramas
       llevan rótulo) · data-letra (28) · data-ancho-bandeja (420) · data-alto-bandeja (360) · data-ocultos · data-bandejas
       Estados, además de camino, foco, atenuar y ver: entra=<cajas o ramas «nodo:número»>|todo y sale= (lo que entra en
         un estado empieza oculto; la rama crece desde el padre y después aparece la caja) · bandejas=<cajas>|no (las que
         llevan bandeja debajo; al cambiar, las cajas se corren a su lugar y el dibujo crece hacia abajo: cada bandeja
         pide data-ancho-bandeja a sus columnas y todas llegan al mismo fondo)
       Partes: además, g.bandeja.b-<id> > rect.marco-bandeja y, en HTML, div.arbol-capa > div.bandeja-caja.b-<id>
         [data-bandeja="<id>"], encima del dibujo y a su escala (ahí caen las tarjetas de interaccion.js)
         · recuadro=<cajas>|no (13 dic; cosecha de la Clase 3b de Estadística PUJ 2027-1: un recuadro en el principal que
         encierra la bandeja de esas cajas con sus tarjetas; entra y sale con un fundido. Parte: div.recuadro-bandeja.b-<id>)
       JS: además, bandeja(id) → su caja HTML · medidas() → { ancho, alto, caja, bandejas }
       En un escenario el dibujo va arriba y centrado en su caja y no crece más allá de su tamaño natural (la letra queda
       en 28 px si cabe); data-escala="libre" lo deja llenar la caja, como las demás figuras.
     Un estado puede ser una ruta a su texto: data-estados="DATOS.esquemas.tipos.momentos.dosRamas | …" (todas las figuras).

   CADENA   <figure class="cadena" data-esquema="DATOS.esquemas.cadena" data-nombrar="no"> (11 dic 2026; GAP A de la Clase 2
            de Estadística PUJ 2027-1; esquema de la meta). N cajas en fila unidas por flechas con su verbo: Hecho → Datos →
            Información → Evidencia; antecedente → conducta → consecuencia; constructo → ítems → puntajes → interpretación.
            Las cajas pueden empezar vacías y recibir su nombre en el logro donde se nombran; cada recorrido las llena con lo
            del caso. En tinta y tenue (una caja o una flecha sin nombre, en tenue); lo que toma el foco, en el principal.
     En el esquema (o en data-*): cajas («Hecho | Datos | …», o «hecho=Hecho | …») · claves («hecho datos …»; si no, el
       nombre sin tildes) · flechas (los verbos, «medir | analizar | interpretar») · rotulos (la segunda línea de cada
       flecha cuando se nombra, «| la estadística |») · ancho (todo el dibujo; si no, el que pidan los nombres) · hueco (el
       largo de cada flecha; si no, el del verbo o el rótulo más ancho) · lineas (los renglones que la caja guarda para su
       rótulo) o alto (el alto mínimo de la caja). Para que vuelva igual en cada recorrido, fije ancho y lineas en el esquema.
     Estado inicial: data-nombrar="no" (vacías) o la lista de lo que ya tiene nombre (por defecto, todo) · data-llenar ·
       data-columna · data-rotulo («caja:texto; caja:texto», o una ruta a un objeto { caja: texto }) · data-foco · data-atenuar
     A quién se nombra: la clave de una caja, su nombre («Información»), «c2», una flecha «f1» o su verbo («medir»),
       «hecho-datos», «cajas», «flechas» o «todo».
     Estados: nombrar=<lista>|no (suma: la caja vacía recibe su nombre, la flecha su verbo y su rótulo) ·
              llenar=<caja>:<texto> (un rótulo corto en la caja, de 26 px; el texto puede ser una ruta, DATOS.….hecho) ·
              columna=<caja>:<texto> (el texto del caso en una columna bajo la caja; <br> separa párrafos) ·
              rotulo=<flecha>:<texto> (la segunda línea bajo el verbo; se parte en renglones del largo de la flecha) ·
              foco=<lista>|no (al principal; lo demás al 60 %) · atenuar=<lista>|no · ver=si|no. Con «no», el texto se quita.
              Un texto con «|» va como ruta (el «|» separa estados).
     Partes:  g.caja.c-<clave> (.nombrada, .en-foco) > rect.marco-caja, text.nombre-caja, g.rotulo-caja ·
              g.columna.col-<clave> > g.textos-columna · g.flecha.f-<k> (desde 1; .nombrada, .en-foco) > path.linea-flecha,
              path.punta, text.verbo, g.rotulo-flecha. Sirven de actores (data-de="#cad .flecha.f-1").
     JS:      aplicar('nombrar=datos; foco=datos', tl, at) · estado() → { nombradas, foco, llenas, columnas, rotulos } ·
              medidas() → { ancho, alto, caja: { ancho, alto }, hueco, lineas } · evento «cadena:cambio».

   BARRAS   <figure class="barras" data-valores="0,3 15 300" data-nombres="GPT-3 | Llama 3 | Todo el texto público"> (11 dic
            2026; GAP B de la Clase 2 de Estadística PUJ 2027-1). Barras de datos horizontales o verticales, en uno o varios
            paneles con la misma escala (pequeños múltiplos): frecuencias, porcentajes, montos, tasas por condición. El nombre
            junto a la barra (con su detalle entre paréntesis), la cifra al final, el eje con escala y nombre, y una línea de
            referencia con rótulo. El color es el del panel (o el de la barra): principal, secundario, tinta o tenue.
     Un panel: data-valores · data-nombres («|») · data-detalles («|»: «petróleo» → «ExxonMobil (petróleo)») · data-claves;
       o data-barras="DATOS.tokens.barras": objetos { clave, nombre, detalle, valor, tono } (data-detalle="sector" toma el
       detalle de otro campo).
     Varios paneles: data-barras="a2006=DATOS.empresas.a2006; a2026=DATOS.empresas.a2026" (o una ruta a un objeto por panel)
       con data-paneles="a2006=2006 | a2026=2026" (el orden y el título de cada uno) y data-tonos="a2006=secundario;
       a2026=principal" (o «secundario | principal»). data-tonos-barras="publico=tinta" (o «a2006.exxon=…») por barra.
     data-orientacion="horizontal|vertical" · data-dominio="0 6000" · data-marcas · data-eje (el nombre del eje) · data-fuente ·
     data-unidad (« %» tras la cifra) · data-decimales (si no, los de cada valor, hasta 2) · data-sin-cifra · data-rejilla="no" ·
     data-referencia="50" con data-referencia-rotulo="adivinar" (línea punteada) · data-ancho (el área de datos; 1000 en
     horizontal, 160 por barra en vertical) · data-alto (420, vertical) · data-grosor · data-margen (de la izquierda al
     comienzo de las barras: para alinearlas con las columnas de un registro) · data-foco, data-atenuar (estado inicial)
     data-orden="original|desc|asc|perilla" (11 dic; GAP E de la Clase 3 de Estadística PUJ 2027-1): el orden de las barras de
       cada panel. desc, de mayor a menor (el diagrama de Pareto, las frecuencias de una nominal); asc, de menor a mayor;
       perilla sigue a un selector (una .perilla de interaccion.js con <button data-valor="original">En su orden</button> y
       <button data-valor="desc">De mayor a menor</button>, nombrada en data-perilla="#id"; con data-tutorial="desc; original"
       el motor la mueve y después queda libre). El lugar de cada barra sale de su valor en ese estado (los empates quedan
       en su orden y las que no han entrado guardan su puesto).
     A quién se nombra: un panel (sus barras y su título), una barra (su clave, en todos los paneles; «panel.clave» en uno),
       «todas», «ref» (la línea de referencia) y las palabras: «nombres», «detalles», «cifras» (o «a2006.detalles»).
     Estados: entra=<lista> (ESCALAR: la barra crece desde 0 con su nombre y la cifra cuenta; lo que entra en un estado empieza
              oculto; «ref» aparece) · sale=<lista> · valores=<ruta> (las barras van a los valores nuevos y las cifras
              cuentan) · foco=<lista>|no (las palabras nombradas, al principal; lo demás al 60 %) · atenuar=<lista>|no ·
              titulo=<panel>:<texto> · ver=si|no · orden=desc|asc|original|perilla (ORDENAR: cada barra viaja a su lugar con
              su nombre y su cifra, en todos los paneles; con valores= en el mismo estado, van al orden de los valores nuevos)
              · media=<paneles>|todas|no (11 dic; GAP C de la Clase 4; solo vertical): una línea corta y un triángulo bajo el
              eje de las categorías, en el promedio ponderado por las frecuencias, con «promedio = 3,0» bajo los nombres; entra
              desde la primera categoría y se desliza (ESCALAR) cuando cambian las barras. data-media (inicial) ·
              data-media-rotulo · data-media-cifra="no" · data-media-decimales (1). El valor de cada categoría es su nombre
              si es un número («1» a «5»), o su puesto. Parte: g.media.m-<panel> > line.linea-media, path.triangulo-media,
              text.rotulo-media. calculo().medias = { panel: promedio }.
     Partes:  g.panel.p-<panel> (.tono-…) > text.titulo-panel, g.barra.b-<clave> (.tono-…) > rect.barra, text.nombre-barra,
              text.detalle-barra, text.cifra-barra · g.referencia (.en-foco) > line.linea-referencia, text.rotulo-referencia ·
              g.eje-barras > line.rejilla, line.base-barras, text.numero, text.nombre-eje, text.fuente.
              Sirven de actores (data-de="#b .p-a2006 .detalle-barra" para un recuadro sobre los sectores).
     JS:      valores(v) sin línea de tiempo: datos en vivo, al instante (duran al volver o saltar; las barras que no han entrado
              no se muestran; con data-crecer, las que se ven crecen animadas desde lo que se ve, 12 dic) ·
              valores(v, tl, at): un paso más, animado · aplicar('entra=todas', tl, at) · calculo() →
              { paneles: { clave: [valores] }, visibles, orden, puestos: { panel: [claves en el orden en que se ven] } } ·
              evento «barras:cambio».
   ESCALA   <figure class="escala" data-esquema="DATOS.escalas.verbal" data-personas="a b" data-estados="marca=a:moderado">
            (11 dic 2026; GAP A de la Clase 3 de Estadística PUJ 2027-1). La escala de respuesta de un instrumento, con su
            rótulo y sus extremos: verbal (casillas con su palabra y un tinte que sube), numérica (casillas de «de» a «a») y
            analógica visual (una línea de «mm»). Una marca por persona con su tono, y la casilla «Se registra» que la sigue.
     En el esquema (o en data-*): tipo (verbal | numerica | analogica; si falta, sale de los datos) · nombre (el rótulo) ·
       categorias («No dolor | Dolor leve | …») · registro (lo que se registra de cada una, «no dolor | leve | …») · claves ·
       de · a · salto (numérica) · mm · unidad («mm») · decimales · extremos («No dolor | El peor de los dolores») ·
       ancho (1400, todo el dibujo) · ancho-extremos (210) · registra="no" (sin la casilla) · rotulo-registra («Se registra»;
       «no» lo quita) · ancho-registra (250) · cifras (en la analógica, el valor sobre cada marca; por defecto, si no hay
       casilla) · rotulos-largo="no" (sin «0» y «100 mm» bajo la línea) · tinte (principal | secundario | tinta | no) ·
       anotacion="si" (guarda las filas de la cota y del rótulo aunque ningún estado las use: el mismo dibujo).
     Personas: data-personas="a b" (la 1.ª en el principal, la 2.ª en el secundario, las demás en tinta), «a=secundario», o
       una lista de los datos [{ clave, tono, verbal, numerica, analogica }] (con ella, marca=a toma su valor del tipo).
     Estado inicial: data-marca · data-cota · data-comparar · data-resta · data-negar · data-atenuar · data-arrastrar.
     Estados: marca=a:moderado b:leve (una casilla por su clave, su palabra sin espacios o su número; «a:no» la quita; la
              marca aparece o se desliza) · cota=a|no (del comienzo de la escala a la marca; crece, ESCALAR) ·
              comparar=a b|no (numérica y analógica: guías, tramo y «57 − 32 = 25 mm más», COMPARAR; data-sufijo-comparar) ·
              resta=a b|no («moderado − leve» entre las dos marcas) · negar=si|no (la resta se tacha, NEGAR) ·
              atenuar=resto|todo|no (resto: las casillas sin marca al 60 %; todo: la escala entera) ·
              arrastrar=<personas>|no · ver=si|no.
     Arrastre (tutorial tácito): una marca de «arrastrar» va guiada mientras queden estados con marca= para ella; desde el
              último queda libre (un aro, late una vez): se arrastra con el ratón o el dedo, con las flechas, o tocando la
              pista. Lo hecho a mano dura hasta el próximo cambio de paso; la casilla, la cota, el tramo y su rótulo siguen.
     Partes:  g.marca.m-<persona>.tono-… (rect.marco, o line.trazo y circle.cabeza) · g.casilla.c-<clave|n> > rect.cuadro,
              text.palabra | text.numero-casilla · path.linea-escala, line.tope, text.largo · text.extremo ·
              text.nombre-escala · g.registra > rect.caja-registra, text.valor-registra.r-<persona> · g.cota · g.comparar >
              line.tramo, line.guia, text.rotulo-comparar · g.resta > text.rotulo-resta, line.tachado. Sirven de actores.
     JS:      aplicar('marca=a:6', tl, at) · estado() · poner('b', 40) · escuchar((valor, d) => …) (d.persona, d.texto,
              d.valores, d.origen) y el evento «motor:perilla» · calculo() → { tipo, valores, registros, diferencia } ·
              medidas() · evento «escala:cambio».
     Con filas (11 dic 2026; GAP A de la Clase 3b): data-filas ([{ clave, extremos: «Saludable | Dañina» }], [{ clave,
              nombre }] o «Buena | Mala; Fuerte | Débil») apila varias filas de una numérica con las casillas en las mismas
              columnas · concepto (el rótulo común) · respuestas ({ a: [6, 2, 1, 2] }) · numeros=si|no|arriba (no: casillas
              vacías, también en la de una fila) · forma=marco|punto (punto con decimales: medias) · alto-fila (96) ·
              ancho-extremos (260) · data-ocultas (filas que empiezan ocultas).
              Estados: marca=a (sus valores, en cascada) | a:6 2 1 2 («-» deja la fila) · perfil=a b|todas|no (la línea
              quebrada de cada persona; se dibuja de arriba abajo, CONECTAR, y sigue a la marca) · foco=<fila>|extremos|
              casillas|registra|concepto|perfil|<fila>:extremos|no (recuadro y lo demás al 60 %) · atenuar=<personas>|
              todo|no · entra= y sale= (filas) · arrastrar · ver.
              Partes: g.fila.f-<clave> (g.extremos, g.casillas, g.registra) · g.perfil.p-<persona> > path.linea-perfil,
              circle.nudo · g.marca.m-<persona>.mf-<fila> · text.concepto-escala · rect.foco-escala.
              JS: poner('a', 'dulce', 3) · calculo() → { filas, valores, registros, medias, diferencias } · d.fila.

   MEDIDA   <figure class="medida" data-esquema="DATOS.medidas.anio" data-estados="marca=a b | diferencia=a b | cero=500">
            (11 dic 2026; GAP A de la Clase 4 de Estadística PUJ 2027-1; esquema de la meta «la recta con su cero»). Una regla
            horizontal con su unidad, o varias en paralelo sobre una misma propiedad, y una marca por caso que lee su valor.
     En el esquema (o en data-*): de · a · marcas-cada (el paso de los números; si falta, sale solo) · unidad · decimales ·
       decimales-min · tipo (discreta | continua; discreta también con «salto» y sin «decimales») · salto · menores="no" (sin
       las rayas menores de la continua) · cero (un valor: la regla lleva un tirador que corre su numeración; «fijo»: un
       candado) · cero-de · cero-a (hasta dónde corre) · cero-paso (lo que corre con las flechas) · cero-salto (el grano al
       arrastrar) · tirador="no" · piso · techo (dos topes con su rótulo; rotulo-piso, rotulo-techo) · bajo-piso (cuánto
       sigue la propiedad a la izquierda del piso, en unidades) · nombre · ancho (1400) · cifras="no" · anotacion="si"
       (guarda las filas de las copias y del tramo aunque ningún estado las use) · rotulo-diferencia (en paralelo).
       Varias reglas: reglas = [{ clave, rotulo, de, a, decimales, marcasCada }] y desempeno = { tono }.
     Casos: data-casos="a b" (la 1.ª marca en el principal, la 2.ª en el secundario, las demás en tinta), «a=secundario», o una
       lista [{ clave, valor, tono, rotulo, regla }] (también «personas», o «marca» con un solo objeto). El valor de una marca
       es su lugar sobre la regla con el cero en 0; su lectura es ese lugar menos el cero.
     Estado inicial: data-inicial="marca=a b; diferencia=a b" (un estado; así no choca con las claves de los datos).
     Estados: marca=a:1000 b (su valor de los datos) h:0>1>2>3 (un camino: pasa por cada valor; la discreta salta) a:no ·
              tono=a:tinta b:principal · cero=500 | cero=300>0 (TRANSFORMAR: la numeración corre y las marcas se quedan) |
              cero=intenta (con data-cero="fijo": el tirador tiembla y vuelve, una cruz breve y el candado late) ·
              dominio=4 5|no (la continua se estira, TRANSFORMAR) · diferencia=a b|no (el tramo entre dos marcas con
              «1000 años», COMPARAR) · veces=a b | veces=a c, b c | no (desde el cero, copias del tramo hasta a, una tras
              otra hacia b, con «× 2», MULTIPLICAR; con dos filas, la primera baja al 60 %) · negar=2,5 (tacha ese punto) |
              veces (tacha las copias) | no · resaltar=2 3|no (un recuadro en ese tramo; en la continua, lleno) ·
              bajo-piso=si|no · piso=si|no · techo=si|no (un recuadro en los pisos o en los techos) ·
              candado=no|si (14 dic, cosecha de la Clase 4; con data-cero="fijo": el dibujo del candado se va o vuelve
              con un fundido y la raya del cero se queda; también en data-inicial; sin candado= nada cambia) ·
              desempeno=0,5>0,8|no (en paralelo: la marca que cruza las reglas, de 0 en el piso a 1 en el techo) ·
              atenuar=<marcas, reglas, desempeno>|todo|no · foco=valores|regla|no · cifras=si|no ·
              arrastrar=<marcas> cero desempeno|todas|no · ver=si|no ·
              puntos=4 4 6|+6|DATOS.…|no (el diagrama de puntos) · rangos=18 30 50 80|si|no (14 dic: bandas bajo la
              regla entre esos límites, cada una con su rótulo y su cuenta; los puntos bajan a su banda, TRANSFORMAR;
              «si» toma los de «rangos» = [{ de, a, rotulo }] de sus datos, que también dan el rótulo de cada banda).
     Arrastre (tutorial tácito): un asa nombrada en «arrastrar» va guiada mientras queden estados que la muevan; desde el
              último queda libre (un aro, late una vez). Ratón, dedo o flechas; lo hecho a mano dura hasta el próximo paso.
     Partes:  g.regla.r-<clave> > path.linea-regla, g.ticks (line.tic, circle.punto, text.numero), text.unidad, g.piso, g.techo,
              g.tirador (.candado) · g.marca.m-<caso>.tono-… > line.trazo, circle.cabeza, text.cifra-marca · g.tramo >
              line.cuerpo, text.rotulo-tramo · g.copias > g.fila.f-<n> > line.copia, text.rotulo-veces · line.tachado ·
              path.negado · g.resaltar · g.bajo-piso · rect.recuadro-piso, rect.recuadro-techo · g.desempeno > text.lectura ·
              g.apilados > circle.dato · g.rangos > g.rango.b-<n> > rect.caja-rango, text.rotulo-rango, text.cuenta-rango.
     JS:      aplicar('cero=500', tl, at) · estado() · poner('b' | 'cero' | 'desempeno', v) · escuchar((valor, d) => …)
              (d.quien, d.texto, d.cero, d.valores, d.diferencia, d.veces, d.lecturas, d.origen) y «motor:perilla» ·
              calculo() → { cero, valores, posiciones, diferencia, veces, desempeno, lecturas } · medidas() · «medida:cambio».

   ESCALERA <figure class="escalera" data-esquema="DATOS.esquemas.escalera" data-estados="entra=nominal | entra=ordinal">
            (11 dic 2026; GAP B de la Clase 4 de Estadística PUJ 2027-1; esquema de la meta). La escalera acumulativa: N
            peldaños de abajo arriba, alineados a la izquierda; cada uno es una barra de segmentos, los de los peldaños de
            abajo en tinta y el suyo, con su símbolo, en el principal. El nombre a la izquierda y, a la derecha, columnas de
            texto con su encabezado. SVG; la geometría es fija para la aparición.
     En el esquema (o en data-*): peldanos ([{ clave, nombre, ops }], de abajo arriba; o «a=Nombre | b=Nombre» con ops
       «= ≠ | > <») · columnas (el diccionario de conjuntos: { d24: { encabezados: […], <peldaño>: […], anchos }, … }) ·
       momentos (textos de estados, que se usan por su ruta) · ancho (todo el dibujo; sin columnas, el natural; con
       columnas, 1640) · segmento (el ancho de cada segmento; si falta, el del símbolo más ancho) · alto (64, el mínimo de
       cada peldaño) · lineas (los renglones que guarda cada peldaño) · anchos («50 50; 36 26 38»: la proporción de las
       columnas, una lista por cada número de columnas) · hueco (32, entre la barra y las columnas) · letra (28).
     Estado inicial: data-inicial, escrito como un estado o como la ruta a un momento (no hay data-columnas ni data-foco:
       «columnas» ya es una clave de los datos) · data-ocultos (lo que entra en algún estado ya empieza oculto).
     Estados: entra=<peldaños>|todo (SOPORTAR: cada uno se coloca sobre el anterior, de abajo arriba) · sale=<peldaños> ·
              foco=<peldaños>|no (esos quedan con su segmento y su nombre en el principal y los demás pasan a tinta; con
              «no», cada peldaño lleva el suyo en el principal) · atenuar=<peldaños>|resto|todo|no (al 60 %; «resto» son
              los que no tienen el foco) · columnas=<clave del conjunto o su ruta>|no (las que hay se van y entran las
              nuevas) · celdas=<peldaños>|+<peldaños>|todas|no (qué peldaños muestran sus celdas; por defecto, todas) ·
              ver=si|no.
     Partes:  g.peldano.p-<clave> (.en-foco, .sin-foco) > text.nombre-peldano, g.segmento.s-<clave>.propio|.heredado >
              rect.marco-segmento, text.simbolo · g.columnas > g.encabezado > g.celda.e-<n> · g.celdas.cel-<clave> >
              g.textos-celdas > g.celda.c-<n>.
     JS:      aplicar('foco=razon', tl, at) · estado() → { visibles, foco, atenuados, columnas, celdas, ver } · medidas() →
              { ancho, alto, natural, peldano, segmento, nombres, lineas, columnas } · «escalera:cambio».

   TABLA ESQUEMA <figure class="tabla-esquema" data-esquema="DATOS.esquemas.ficha" data-estados="foco=tipo"> (11 dic 2026;
            GAP F de la Clase 3 de Estadística PUJ 2027-1; esquema de la meta). Una banda «campo: valor» y, debajo, una
            tabla con una fila por caso: la ficha de la variable, la tabla de operacionalización, la de especificaciones.
            HTML de solo lectura; ocupa el ancho de su caja y el texto se parte en su celda.
     En el esquema (o en data-*): banda («Concepto | Definición conceptual», «clave=Nombre» o [{ clave, nombre }]) ·
       columnas (igual) · filas (un número, o sus claves) · anchos («34 30 18 18», la proporción de cada columna) ·
       ancho (el máximo, en px) · lineas (los renglones que guarda cada fila) · letra (28).
     Estado inicial: data-tenue · data-foco · data-ocultos (lo que todavía no entra) · data-llenar.
     A quién se nombra: un campo o una columna por su clave o su nombre; una fila por su número, «f2» o su clave; «banda»,
       «columnas», «filas» y «todo».
     Estados: tenue=<lista>|no · foco=<lista>|no (un recuadro en el principal alrededor de la columna, la fila o el campo;
              lo demás al 60 %; lo que toma el foco deja de ser tenue) · entra=<lista> · sale=<lista> · llenar=<fila>:<columna>:<texto> o <campo>:<texto> (varios
              con «;»; el texto puede ser una ruta, y «no» lo quita; también una ruta a { campo: texto, fila: { columna:
              texto } } o a una lista de filas) · ver=si|no.
     Partes:  div.te-campo.b-<clave> > .te-nombre, .te-texto · table.te-tabla th.c-<columna>, tr.f-<fila> > td.c-<columna>
              (con data-foco, data-tenue y data-borde) > div.te-celda > span.te-texto.
     JS:      aplicar('llenar=1:tipo:Cualitativa', tl, at) · estado() → { tenue, foco, ocultos, textos } · «tabla:cambio».
   CATEGORÍAS <figure class="categorias" data-categorias="DATOS.apego.categorias" data-personas="DATOS.apego.personas"> (11 dic
            2026; GAP D de la Clase 3 de Estadística PUJ 2027-1). Las categorías de una variable, cada una en su caja y con su
            código debajo, y una marca por persona sobre la suya. data-forma="fila" (nominal, por defecto) o "recta" (ordinal:
            las cajas sobre una recta con la flecha del orden, y cada puesto con su marca en la recta).
     data-categorias        la lista completa: objetos { clave, nombre, codigo } o «seguro=Seguro | evitativo=Evitativo» (sin
                            código, 1, 2, …). data-visibles: las que están al entrar (por defecto, todas).
     data-personas          objetos { clave o id, <campo>: la clave de su categoría, tono } o una lista de categorías («seguro
                            seguro evitativo»). data-campo="red" dice el campo (si falta, el primero que nombre una categoría).
                            data-tonos-personas="p1=principal; p2=secundario" (por defecto, tinta) · data-ocultas (las que
                            no se ven al entrar; las que entran en un estado ya empiezan ocultas).
     data-flecha="Menos formación | Más formación" (recta: los rótulos de los extremos; «no» quita la punta) ·
     data-botones="barajar codigos" (los botones, bajo la figura; data-rotulo-barajar y data-rotulo-codigos) ·
     data-perilla="#id" con data-posiciones-perilla="DATOS.formacion.codigosOtros" (el deslizador de las distancias) ·
     data-dominio="0 100" (los valores de los extremos de la recta; si no, el menor y el mayor) · data-ancho (1200, todo el
     dibujo) · data-letra (28) · data-ancho-caja (el mínimo) · data-hueco (24) · data-radio (13) · data-separacion.
     Estado inicial: data-barajar · data-codigos («no»: sin códigos) · data-posiciones · data-reubicar · data-libres.
     Estados: barajar=<orden> (ORDENAR: cada caja viaja a su puesto con sus personas y su código; una ruta o una lista de
                claves, «azar 3» con semilla, o «no» para volver; en la recta, las marcas de la recta y la flecha no se mueven)
              codigos=<juego> (TRANSFORMAR: el mismo código cambia y, si es un número, cuenta; una ruta a { clave: código } o
                a una lista, «50 44 31», «azar 3», «original» o «no» para quitarlos; al azar en la recta van de menor a mayor)
              categorias=<lista>|todas (las cajas a la vista: las demás se van y las que quedan se juntan; las personas sin
                caja suben afuera, a la vista y en el principal)
              reubicar=youtube:otra (las personas de una categoría van a otra; una ruta a { de: a }; «no»)
              posiciones=<juego>|iguales|perilla (recta: las distancias, según un valor por categoría; el orden no cambia.
                Con perilla, el deslizador va de iguales, en su mínimo, a data-posiciones-perilla, en su máximo. Una caja que
                no cabe junto a las de su renglón sube al siguiente, con sus personas, y una guía la une a su marca)
              entra=<personas>|todas (caen en su categoría, en cascada; se nombran por su clave o por su categoría) · sale= ·
              libres=<botones>|no|auto · ver=si|no
     Botones: «Barajar» y «Cambiar los códigos». Tutorial tácito: van guiados mientras queden estados con barajar= (o
              codigos=) y después quedan libres y laten una vez (libres= lo fija a mano). Al tocarlos barajan y recodifican al
              azar; lo hecho a mano dura hasta el próximo cambio de paso. En el PDF y el celular no se ven.
     Partes:  g.categoria.c-<clave> > g.cuerpo > rect.caja, text.nombre-categoria · g.codigo-caja > text.codigo.k-<clave> ·
              line.guia.c-<clave> · circle.marca.m-<persona>.de-<categoria> (.tono-…; data-afuera="si" sin caja) · line.tic ·
              path.linea-orden, path.punta-orden, text.extremo-orden · g.boton.b-barajar, g.boton.b-codigos (.libre).
     JS:      aplicar('barajar=azar 2', tl, at) · estado() · barajar(semilla) y recodificar(semilla), como a mano ·
              calculo() → { orden, codigos, conteos, afuera, posiciones } · medidas() · evento «categorias:cambio».
*/
(() => {
'use strict';
const M = window.Motor;
if (!M || !window.gsap || !M.anim) return;
const A = M.anim, MOV = M.mov;
const PRUEBA = new URLSearchParams(location.search).has('prueba');
const D = M.datos = M.datos || {};

/* ======================= utilidades ======================= */
/* avisos de autoría, una vez cada uno: por console.error, así ?prueba (clase.py revisar) los muestra */
const avisados = new Set();
function avisar(s) { if (sonda || avisados.has(s)) return; avisados.add(s); console.error('Motor.datos: ' + s); }
const quienEs = (tipo, fig) => tipo + (fig.id ? ' #' + fig.id : '');

const r1 = v => Math.round(v * 10) / 10;
const r3 = v => Math.round(v * 1000) / 1000;
const lerp = (a, b, t) => t >= 1 ? b : a + (b - a) * t;
const num = (v, def) => {
  if (v == null || v === '') return def;
  if (typeof v === 'number') return v;
  const n = M.numero(String(v).trim());
  return Number.isFinite(n) ? n : def;
};
/* sí o no: la sola presencia (data-clic) es sí; «no», «false» y «0» son no */
const si = (v, def) => v == null ? def : !/^(no|false|0)$/i.test(String(v).trim());

/* ---------- lectura de datos: ruta (DATOS.x.y o DATOS.x[0]), #id, JSON o texto ---------- */
const RUTA = /^[A-Za-z_$][\w$]*(?:\.[\w$]+|\[\d+\])+$/;
function ruta(s) {
  let o = window;
  for (const p of s.replace(/\[(\d+)\]/g, '.$1').split('.')) { if (o == null) return undefined; o = o[p]; }
  return o;
}
function leer(v) {
  if (typeof v !== 'string') return v;
  const s = v.trim();
  if (/^[[{]/.test(s)) { try { return JSON.parse(s); } catch (e) { avisar(`JSON inválido: «${s.slice(0, 50)}»`); return undefined; } }
  if (/^#[\w-]+$/.test(s)) {
    const e = document.getElementById(s.slice(1));
    if (!e) { avisar(`no hay un elemento ${s} con datos`); return undefined; }
    return leer(e.textContent);
  }
  if (RUTA.test(s)) { const r = ruta(s); if (r === undefined) avisar(`no encuentro los datos «${s}» (¿se cargó datos/*.js?)`); return r; }
  return s;
}
/* lista de números: arreglo, ruta o texto con espacios («0,84 −0,04 1») */
function numeros(v) {
  v = leer(v);
  if (Array.isArray(v)) return v.map(x => typeof x === 'number' ? x : M.numero(String(x)));
  if (typeof v === 'number') return [v];
  if (typeof v !== 'string') return [];
  return v.trim().split(/\s+/).filter(Boolean).map(M.numero);
}
/* matriz: arreglo de arreglos, ruta, o texto con «;» entre filas */
function matrizDe(v) {
  v = leer(v);
  if (Array.isArray(v)) return Array.isArray(v[0]) ? v.map(f => numeros(f)) : null;
  if (typeof v === 'string') return v.split(';').map(f => numeros(f)).filter(f => f.length);
  return null;
}
/* textos: arreglo, objeto por clave (DATOS.nombres) o lista con «|» */
function textosDe(v, claves) {
  v = leer(v);
  if (v == null) return null;
  if (Array.isArray(v)) return claves.map((k, i) => v[i] != null ? String(v[i]) : k);
  if (typeof v === 'object') return claves.map(k => v[k] != null ? String(v[k]) : k);
  const l = String(v).split('|').map(s => s.trim());
  return claves.map((k, i) => l[i] || k);
}
/* claves: lista con espacios o con «|», arreglo o ruta; por defecto 1, 2, … */
function clavesDe(v, n) {
  let c = leer(v);
  if (typeof c === 'string') c = c.includes('|') ? c.split('|') : c.trim().split(/\s+/);
  if (!Array.isArray(c)) c = [];
  return Array.from({ length: n }, (_, i) => c[i] != null && String(c[i]).trim() ? String(c[i]).trim() : String(i + 1));
}
/* un nombre que sirve de clase: sin tildes, en minúscula, con guiones */
const nombreClase = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'x';

/* las opciones del objeto: data-* (manda), el JSON de su <script type="application/json"> y, al final, su esquema.
   data-esquema="DATOS.esquemas.valorp" (3 dic 2026, STYLE.md principio 12): un objeto con las mismas claves en camelCase,
   escrito una vez en datos/esquemas.js; cada aparición del esquema de la meta pone solo lo propio del caso, así el dibujo
   vuelve igual en cada recorrido. Sirve para cualquier figura de este módulo (decisión, hipótesis, curva, nube…). */
function opciones(fig) {
  let json = {}, esquema = {};
  const sc = [...fig.children].find(c => c.matches('script[type="application/json"]'));
  if (sc) { try { json = JSON.parse(sc.textContent) || {}; } catch (e) { avisar(`${quienEs('figura', fig)}: el JSON de su <script> no se puede leer`); } }
  const e = fig.dataset.esquema !== undefined ? fig.dataset.esquema : json.esquema;
  if (e != null && String(e).trim()) {
    const v = typeof e === 'object' ? e : leer(String(e));
    if (v && typeof v === 'object' && !Array.isArray(v)) esquema = v;
    else if (v !== undefined) avisar(`${quienEs('figura', fig)}: data-esquema="${e}" no es un objeto con opciones (DATOS.esquemas.…)`);
  }
  return nombre => fig.dataset[nombre] !== undefined ? fig.dataset[nombre] : json[nombre] !== undefined ? json[nombre] : esquema[nombre];
}
/* estados: «a=1; b=2 | c=3» → [{a: '1', b: '2'}, {c: '3'}] (o un arreglo de objetos en el JSON) */
/* «a=1; b=2» → {a: '1', b: '2'}. Un trozo sin «=» sigue al valor anterior: así una matriz escrita con «;» entre filas
   cabe en un estado o en un conjunto («dos=0 0,1; 0,1 0»). Al comienzo, un trozo sin «=» es una clave sola. */
function pares(s) {
  const o = {};
  let ultima = null;
  String(s).split(';').forEach(par => {
    const i = par.indexOf('=');
    if (i < 0 && ultima && par.trim()) { o[ultima] += '; ' + par.trim(); return; }
    const k = (i < 0 ? par : par.slice(0, i)).trim();
    if (!k) return;
    o[k] = i < 0 ? '' : par.slice(i + 1).trim();
    ultima = i < 0 ? null : k;
  });
  return o;
}
const cambios = pares;
function estadosDe(op) {
  const v = op('estados');
  if (v == null || String(v).trim() === '') return [];
  const x = typeof v === 'string' && /^\s*\[/.test(v) ? leer(v) : v;
  if (Array.isArray(x)) return x.map(e => typeof e === 'string' ? cambios(e) : Object.assign({}, e));
  /* un trozo que es una ruta a un texto (DATOS.esquemas.tipos.momentos.dosRamas) vale por ese texto (11 dic) */
  const expandir = seg => seg.split(';').map(p => { const t = p.trim(); if (RUTA.test(t)) { const r = ruta(t); if (typeof r === 'string') return r; } return p; }).join(';');
  return String(x).split('|').map(seg => cambios(expandir(seg)));
}

/* ---------- azar con semilla (mulberry32): la misma semilla da siempre lo mismo ---------- */
function azar(semilla) {
  let a = (Math.round(semilla) >>> 0) || 1;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- estadística ---------- */
function correlacion(xs, ys, I) {
  I = I || xs.map((_, k) => k);
  const n = I.length;
  if (n < 3) return NaN;
  let mx = 0, my = 0;
  I.forEach(k => { mx += xs[k]; my += ys[k]; });
  mx /= n; my /= n;
  let sxy = 0, sxx = 0, syy = 0;
  I.forEach(k => { const a = xs[k] - mx, b = ys[k] - my; sxy += a * b; sxx += a * a; syy += b * b; });
  return sxx && syy ? sxy / Math.sqrt(sxx * syy) : NaN;
}
function ajuste(xs, ys, I) {
  I = I || xs.map((_, k) => k);
  const n = I.length;
  if (n < 2) return null;
  let mx = 0, my = 0, lo = Infinity, hi = -Infinity;
  I.forEach(k => { mx += xs[k]; my += ys[k]; lo = Math.min(lo, xs[k]); hi = Math.max(hi, xs[k]); });
  mx /= n; my /= n;
  let sxy = 0, sxx = 0;
  I.forEach(k => { sxy += (xs[k] - mx) * (ys[k] - my); sxx += (xs[k] - mx) ** 2; });
  const b = sxx ? sxy / sxx : 0;
  return { a: my - b * mx, b, lo, hi };
}
/* marcas de un eje «redondas» (1, 2, 2,5 o 5 por potencia de 10) y sus decimales */
function marcas(a, b, n = 6) {
  if (!(b > a)) b = a + 1;
  const bruto = (b - a) / Math.max(1, n - 1), e = Math.pow(10, Math.floor(Math.log10(bruto))), f = bruto / e;
  const m = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10, paso = m * e;
  const ini = Math.floor(a / paso + 1e-9) * paso, fin = Math.ceil(b / paso - 1e-9) * paso;
  const lista = [];
  for (let v = ini; v <= fin + paso * 1e-6; v += paso) lista.push(+v.toFixed(10));
  const dec = Math.max(0, -Math.floor(Math.log10(paso) + 1e-9)) + (m === 2.5 ? 1 : 0);
  return { lista, ini, fin, dec };
}
/* enteros con separador de miles (1.000; en inglés 1,000) */
const entero = v => (v < 0 ? '−' : '') + String(Math.round(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))/g, M.idioma === 'en' ? ',' : '.');

/* ---------- medidas de texto (las fuentes ya cargaron: el motor arranca después) ---------- */
let ctx2d = null;
function ancho(t, fuente) { ctx2d = ctx2d || document.createElement('canvas').getContext('2d'); ctx2d.font = fuente; return ctx2d.measureText(String(t)).width; }
const MONO = px => `500 ${px}px "IBM Plex Mono", Menlo, monospace`;
const SANS = (px, peso = 400) => `${peso} ${px}px "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif`;
const LETRA_MIN = 26;

/* ---------- la letra de los dibujos con el estilo «a los lados» (22 dic 2026; fase 2 de PLAN-ESTILO.md) ----------
   Piso: 34 px medidos en el lienzo de 1920 × 1080, no en el dibujo. Un SVG se achica con su caja, así que antes de construir
   la figura se sondea: conLetra la corre hasta lienzoSVG, mide a qué escala quedaría en cada diapositiva donde se ve y le
   pide a la figura la letra que haga falta (piso, en unidades del dibujo). La figura mide y dibuja con ese mismo tamaño:
   T(n) es el que rige (el de siempre o el piso, el mayor), S y MO son las fuentes para medir, y el CSS lo lee en --piso.
   Si a 34 no cabe (la figura pone sonda.falla, o la diapositiva se desborda), queda la letra más grande que quepa; nunca
   una menor que la de siempre. Sin el estilo nada de esto corre: piso es 0 y todo mide como antes. */
const LADOS = document.documentElement.dataset.estilo === 'lados', PISO_LADOS = 34;
/* el recuadro va sin caja; si la clase le puso borde propio, conserva su aire (22 dic). Se mira el borde ya calculado */
if (LADOS) document.querySelectorAll('.recuadro').forEach(e => { if (parseFloat(getComputedStyle(e).borderTopWidth) > 0) e.classList.add('con-borde'); });
let piso = 0, sonda = null;
const falla = () => { if (sonda) sonda.falla = true; };
/* minimo: el tamaño que pide la figura misma (data-letra), con o sin el estilo */
const letraDe = (minimo = 0) => {
  const p = Math.max(piso, minimo), T = n => Math.max(n, p);
  return { p, T, X: n => T(n) - n, S: (n, peso) => SANS(T(n), peso), MO: n => LADOS ? SANS(T(n), 500) : MONO(T(n)), poner: svg => { if (p) svg.style.setProperty('--piso', p + 'px'); } };
};
/* las cajas (en px del lienzo) que tendrá el escenario en las diapositivas donde la figura se ve: las mismas de motor.js */
const CAJAS_ESC = { C3: 0, C6: 0, C2: 'c4', C4: 'c4', C5: 'c5', C7: 'c8', C8: 'c8' };
function cajasEsc(fig, esc) {
  const capas = [...esc.parentElement.children].filter(c => c.matches('.diapositiva')), diap = (a, def) => { const n = fig.closest(`[${a}]`), m = n && esc.contains(n) ? String(n.getAttribute(a)).match(/^\s*(\d+)/) : null; return m ? +m[1] : def; };
  const sale = fig.closest('[data-sale-en]'), d0 = diap('data-en', 1), d1 = sale && sale.dataset.sale === 'ocultar' ? diap('data-sale-en', capas.length) : capas.length, out = [];
  capas.forEach((el, i) => {
    if (i + 1 < d0 || i + 1 > d1) return;
    const v = (el.dataset.escenario || '').trim().toLowerCase(), n = v.split(/[\s,]+/).map(Number);
    if (v === 'oculto') return;
    if (n.length === 4 && n.every(Number.isFinite)) { out.push([n[2], n[3]]); return; }
    const t = CAJAS_ESC[(el.dataset.composicion || 'C3').trim().toUpperCase()];
    if (t == null) return;
    const cs = getComputedStyle(el), px = (k, def) => { const x = parseFloat(cs.getPropertyValue(k)); return Number.isFinite(x) ? x : def; }, alto = px('--esc-abajo', 980) - px('--esc-arriba', 230);
    out.push(t ? [1640 - px('--capa-' + t, { c4: 620, c5: 780, c8: 1000 }[t]) - px('--esc-hueco', 80), alto] : [1640, alto]);
  });
  return out.filter((b, i) => out.findIndex(q => q[0] === b[0] && q[1] === b[1]) === i);
}
D.cajasEsc = cajasEsc;                                    /* la usa camara.js para las notas de una pantalla */
/* la escala (px del lienzo por unidad) con que quedaría un dibujo de W × H, y si la diapositiva se desborda */
function escalaEn(fig, W, H, q) {
  const svg = M.svg('svg', { width: r1(W), height: r1(H), viewBox: `0 0 ${r1(W)} ${r1(H)}`, class: 'd-svg ' + q.clase });
  fig.insertBefore(svg, [...fig.children].find(c => c.matches('figcaption')) || null);
  if (q.tope) { fig.classList.add('arbol-tope'); fig.style.setProperty('--arbol-w', r1(W) + 'px'); fig.style.setProperty('--arbol-h', r1(H) + 'px'); }
  const esc = fig.closest('.escenario'), diap = fig.closest('.diapositiva, .secuencia'), e = (diap ? diap.getBoundingClientRect().width / 1920 : 1) || 1;
  const leeK = () => { const b = svg.getBoundingClientRect(); return b.width && b.height ? Math.min(b.width / e / W, b.height / e / H) : Infinity; };
  let k = Infinity, fondo = 0, techo = 1080;
  if (esc) {
    const antes = esc.getAttribute('style'), cajas = cajasEsc(fig, esc);
    if (!cajas.length) k = leeK();
    cajas.forEach(([w, h]) => { esc.style.width = w + 'px'; esc.style.height = h + 'px'; k = Math.min(k, leeK()); });
    if (antes == null) esc.removeAttribute('style'); else esc.setAttribute('style', antes);
  } else {
    k = leeK();
    if (diap) { const y0 = diap.getBoundingClientRect().top; [...diap.children].forEach(c => { const b = c.getBoundingClientRect(); if (!b.height || c.matches('.lamina, script')) return; fondo = Math.max(fondo, (b.bottom - y0) / e); techo = Math.min(techo, (b.top - y0) / e); }); }
  }
  const y = diap ? (svg.getBoundingClientRect().top - diap.getBoundingClientRect().top) / e : 0;
  svg.remove();
  return { k, fondo, techo, y };
}
/* la caja que tiene un dibujo (px del lienzo): lo que ocuparía uno muy ancho y uno muy alto. Para una figura que reparte sus
   anchos según el espacio (figure.arbol con análisis) */
const cajas = new WeakMap();
function cajaDe(fig, clase) {
  if (!cajas.has(fig)) {
    const a = escalaEn(fig, 20000, 100, { clase }), b = escalaEn(fig, 100, 20000, { clase });
    const w = a.k * 20000, h = Math.min(b.k * 20000, 1000 - Math.max(0, b.y));
    cajas.set(fig, w > 200 && h > 100 && Number.isFinite(w + h) ? { w: Math.min(w, 1640), h } : null);
  }
  return cajas.get(fig);
}
const conLetra = construir => fig => {
  if (!LADOS || fig instanceof SVGSVGElement) return construir(fig);
  let f0 = null;
  const probar = p => {
    const q = sonda = { falla: false };
    piso = p;
    try { construir(fig); } catch (err) { if (err !== q) throw err; } finally { sonda = null; piso = 0; }
    if (!q.W) return null;
    const m = escalaEn(fig, q.W, q.H, q);
    if (!Number.isFinite(m.k) || m.k <= 0) return null;
    if (!f0) f0 = m;
    return { p, k: m.k, px: p * m.k, falla: q.falla || (q.guarda && m.k < f0.k * .98) || m.fondo > Math.max(1000, f0.fondo + 1) || m.techo < Math.min(60, f0.techo - 1) };
  };
  const m0 = probar(0);
  let mejor = 0;
  if (m0) {
    let bien = { p: 0, px: 0 }, mal = null, p = PISO_LADOS / m0.k;
    for (let i = 0; i < 10; i++) {
      p = Math.ceil(p * 10) / 10;
      const m = probar(p);
      if (!m) break;
      if (m.falla) mal = p; else if (m.px > bien.px + .05) bien = m; else mal = p;   /* si crecer ya no agranda la letra, tampoco sirve */
      if (bien.px >= PISO_LADOS - .1 || (mal && mal - bien.p < .5)) break;
      p = mal ? (Math.max(bien.p, 20) + mal) / 2 : bien.p * PISO_LADOS / bien.px + .1;
    }
    mejor = bien.p;
  }
  piso = mejor;
  try { return construir(fig); } finally { piso = 0; }
};

/* ---------- la figura: su SVG, su lugar en el escenario y sus pasos ---------- */
function base(fig, tipo) {
  if (fig.matches('table')) return null;
  /* un <svg class="matriz"> dentro de un svg.diagrama entra con él (motor.js llama la entrada de los anidados) */
  if (!(fig instanceof SVGSVGElement)) {
    fig.classList.add('d-fig');
    const c = numeros(fig.dataset.caja);
    if (c.length === 4 && fig.closest('.escenario')) {
      fig.classList.add('d-caja');
      Object.assign(fig.style, { left: c[0] + '%', top: c[1] + '%', width: c[2] + '%', height: c[3] + '%' });
    }
  }
  return opciones(fig);
}
function lienzoSVG(fig, W, H, clase) {
  if (sonda) { Object.assign(sonda, { W, H, clase }); throw sonda; }        /* conLetra solo quería la medida */
  let s;
  if (fig instanceof SVGSVGElement) s = fig;
  else {
    s = M.svg('svg', { width: r1(W), height: r1(H) });
    fig.insertBefore(s, [...fig.children].find(c => c.matches('figcaption')) || null);
  }
  s.classList.add('d-svg', clase);
  s.setAttribute('viewBox', `0 0 ${r1(W)} ${r1(H)}`);
  s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  if (piso) s.style.setProperty('--piso', piso + 'px');
  return s;
}
function texto(padre, x, y, t, cls) {
  const e = M.svg('text', { x: r1(x), y: r1(y), class: cls || '' }, padre);
  e.textContent = t;
  return e;
}
/* los estados como pasos del objeto: en una diapositiva, data-pasos-en con números enteros fija cada paso */
function pasosDe(fig, estados, aplicar) {
  if (!estados.length) return undefined;
  const fijos = fig.closest('.escenario') ? [] : String(fig.dataset.pasosEn || '').trim().split(/\s+/).filter(Boolean).map(Number);
  return () => estados.map((e, k) => ({
    paso: Number.isInteger(fijos[k]) && fijos[k] > 0 ? fijos[k] : null,
    entrar: (tl, at) => aplicar(e, tl, at)
  }));
}
/* con línea de tiempo, los tweens van ahí; sin ella (un clic, JavaScript), animan solos o quedan al instante */
function correr(x, tl, at, fn) {
  if (tl) { fn(tl, at || 0); return; }
  if (x.libre) { x.libre.progress(1); x.libre.kill(); x.libre = null; }
  const t = gsap.timeline();
  fn(t, 0);
  if (M.instantaneo || M.lectura) { t.progress(1); t.kill(); } else x.libre = t;
}
function pararLibre(x) { if (x.libre) { x.libre.kill(); x.libre = null; } }
/* lo que se enlaza (data-enlace): primero en la misma secuencia o diapositiva (en el PDF hay copias), después en la página */
function buscarCerca(fig, sel) {
  for (const z of [fig.closest('section.secuencia'), fig.closest('.diapositiva'), document]) {
    if (!z) continue;
    let e = null;
    try { e = z.querySelector(sel); } catch (err) { return null; }
    if (e) return e;
  }
  return null;
}
/* ?prueba: la letra de la figura en la pantalla. El motor llama detener() al salir de cada diapositiva, todavía con
   la caja del escenario de esa diapositiva; si la figura se ve y su letra queda bajo 26 px, es un error del informe */
function revisarLetra(fig, svg, quien) {
  if (!PRUEBA || !svg.isConnected || !fig.closest('.diapositiva.on, .secuencia.on')) return;
  const esc = fig.closest('.escenario');
  if ((esc && getComputedStyle(esc).visibility === 'hidden') || getComputedStyle(fig).visibility === 'hidden') return;
  const lz = document.getElementById('lienzo'), e = lz ? lz.getBoundingClientRect().width / 1920 : 1, m = svg.getScreenCTM();
  if (!m || !e) return;
  let min = Infinity;
  svg.querySelectorAll('text').forEach(t => {
    if (!t.textContent.trim()) return;
    for (let p = t; p && p !== svg.parentNode; p = p.parentNode) {
      const s = getComputedStyle(p);
      if (s.opacity === '0' || s.display === 'none' || s.visibility === 'hidden') return;
    }
    min = Math.min(min, parseFloat(getComputedStyle(t).fontSize));
  });
  if (min === Infinity) return;
  const px = min * Math.hypot(m.a, m.b) / e, est = M.estado(), clave = quien + '@' + est.diapositiva;
  if (px < LETRA_MIN - .5 && !letraAvisada.has(clave)) {
    letraAvisada.add(clave);
    avisar(`${quien}: la letra queda en ${px.toFixed(1)} px en D${est.diapositiva}${est.paso ? '.' + est.paso : ''} (mínimo 26); agrande su caja (data-caja o la composición) o reduzca la figura (menos celdas, data-ancho)`);
  }
}
const letraAvisada = new Set();
/* opacidad escrita a mano (en las tweens propias): con dos decimales, igual al ir que al volver */
const opac = (e, v) => { e.style.opacity = String(Math.round(v * 100) / 100); };

/* lo que otras piezas pueden usar (frase viva, perillas) */
Object.assign(D, { leer, numeros, matriz: matrizDe, correlacion, ajuste, azar, marcas, entero });

/* ======================= F. matriz ======================= */
M.componente('.matriz', fig => {
  const op = base(fig, 'matriz');
  if (!op) return null;
  const quien = quienEs('matriz', fig);
  const V0 = matrizDe(op('valores'));
  if (!V0 || !V0.length || !V0[0].length) { avisar(`${quien}: falta data-valores (una matriz)`); return null; }
  const nF = V0.length, nC = V0[0].length, cuadrada = nF === nC;
  if (V0.some(f => f.length !== nC)) { avisar(`${quien}: las filas de data-valores no tienen el mismo largo`); return null; }
  const clF = clavesDe(op('claves'), nF), clC = cuadrada ? clF : clavesDe(op('clavesColumnas'), nC);
  const nomF = textosDe(op('nombresFilas') ?? op('nombres'), clF) || clF;
  const nomC = textosDe(op('nombresColumnas') ?? op('nombres'), clC) || clC;
  const f0 = String(op('forma') || 'completa').trim().toLowerCase();
  const forma = cuadrada && (f0 === 'inferior' || f0 === 'superior') ? f0 : 'completa';
  const diag = cuadrada && si(op('diagonal'), true);
  const compacta = forma !== 'completa' && !diag;
  const letra = Math.max(LETRA_MIN, num(op('letra'), 28));
  const clic = si(op('clic'), false);

  /* índices: por clave o por número desde 1 */
  const indice = (cl, n) => k => { const s = String(k).trim(); let i = cl.indexOf(s); if (i < 0 && /^\d+$/.test(s)) i = +s - 1; return i >= 0 && i < n ? i : -1; };
  const iF = indice(clF, nF), iC = indice(clC, nC);

  /* conjuntos con nombre (data-conjuntos) y la lectura de una matriz del mismo tamaño */
  const conj = {};
  {
    const raw = op('conjuntos');
    const x = raw != null && typeof raw === 'object' ? raw : raw != null && /^\s*\{/.test(raw) ? leer(raw) : null;
    if (x) Object.assign(conj, x);
    else if (raw != null) Object.assign(conj, pares(raw));
  }
  const valoresDe = v => {
    const k = typeof v === 'string' ? v.trim() : v;
    const m = typeof k === 'string' && k in conj ? matrizDe(conj[k]) : matrizDe(k);
    if (!m || m.length !== nF || m.some(f => f.length !== nC || f.some(z => !Number.isFinite(z)))) {
      avisar(`${quien}: «${String(typeof v === 'string' ? v : '(matriz)').slice(0, 60)}» no es una matriz de ${nF} × ${nC} (¿un conjunto sin declarar en data-conjuntos?)`);
      return null;
    }
    return m;
  };
  for (const k in conj) conj[k] = valoresDe(k) || conj[k];
  if (!('inicial' in conj)) conj.inicial = V0;          // los valores de data-valores, con nombre (para mezclar desde ellos)

  const id = [...Array(nF).keys()];
  const ordenDe = v => {
    if (!cuadrada) return id.slice();
    if (v == null || String(v).trim() === '' || String(v).trim() === 'natural') return id.slice();
    let t = leer(v);
    if (typeof t === 'string') t = t.trim().split(/[\s|]+/);
    if (!Array.isArray(t)) { avisar(`${quien}: el orden «${v}» no es una lista`); return null; }
    const idx = t.map(iF);
    if (idx.length !== nF || idx.some(i => i < 0) || new Set(idx).size !== nF) {
      avisar(`${quien}: el orden «${String(v).slice(0, 60)}» debe nombrar cada variable una vez (claves o números desde 1)`);
      return null;
    }
    const pos = [];
    idx.forEach((vi, p) => { pos[vi] = p; });
    return pos;
  };
  const existe = (i, j) => {
    if (forma === 'completa') return !(cuadrada && i === j && !diag);
    if (i === j) return diag;
    return forma === 'inferior' ? i > j : i < j;
  };
  const eleccionDe = v => {
    const s = String(v ?? '').trim();
    if (!s || /^(no|ninguna)$/i.test(s)) return null;
    const t = s.split(/[\s|]+/);
    const i = iF(t[0]), j = iC(t[1] ?? '');
    if (i < 0 || j < 0) { avisar(`${quien}: elegir «${s}» no nombra una fila y una columna`); return null; }
    return existe(i, j) ? [i, j] : existe(j, i) ? [j, i] : (avisar(`${quien}: la celda «${s}» no está a la vista`), null);
  };
  const COLORES = ['principal', 'secundario', 'tinta', 'signo', 'grupos'];
  const colorDe = v => { const c = String(v || '').trim(); if (COLORES.includes(c)) return c; avisar(`${quien}: color «${c}» desconocido (${COLORES.join(', ')})`); return 'principal'; };

  /* grupos de variables (color=grupos) */
  let grupos = null, gNom = [];
  if (cuadrada && op('grupos') != null) {
    let g = leer(op('grupos'));
    if (typeof g === 'string') g = g.includes('|') ? g.split('|') : g.trim().split(/\s+/);
    if (Array.isArray(g) && g.length === nF) { const v = g.map(String); gNom = [...new Set(v)]; grupos = v.map(x => gNom.indexOf(x)); }
    else avisar(`${quien}: data-grupos debe tener un grupo por variable (${nF})`);
  }

  /* los estados, leídos una vez */
  const CLAVES_E = ['valores', 'orden', 'color', 'cifras', 'elegir', 'decimales', 'escala', 'base'];
  const normal = e => {
    const o = {};
    for (const k in e) if (!CLAVES_E.includes(k)) avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`);
    if (e.base != null) o.base = si(e.base, true);
    if (e.valores != null) o.valores = Array.isArray(e.valores) ? matrizDe(e.valores) : valoresDe(e.valores);
    if (e.orden != null) o.orden = ordenDe(e.orden);
    if (e.color != null) o.color = colorDe(e.color);
    if (e.cifras != null) o.cifras = si(e.cifras, true);
    if (e.elegir !== undefined) o.elegir = eleccionDe(e.elegir);
    if (e.decimales != null) o.decimales = Math.max(0, Math.round(num(e.decimales, 2)));
    if (e.escala != null) o.escala = Math.abs(num(e.escala, 1)) || 1;
    return o;
  };
  const estados = estadosDe(op).map(normal);

  /* el estado inicial */
  const dec0 = Math.max(0, Math.round(num(op('decimales'), 2)));
  let esc0 = Math.abs(num(op('escala'), 0));
  if (!esc0) V0.forEach((f, i) => f.forEach((v, j) => { if (!(cuadrada && i === j)) esc0 = Math.max(esc0, Math.abs(v)); }));
  const inicial = {
    V: V0, pos: ordenDe(op('orden')) || id.slice(), color: op('color') != null ? colorDe(op('color')) : 'principal',
    cifras: si(op('cifras'), true), eleg: op('elegida') != null ? eleccionDe(op('elegida')) : null, dec: dec0, escala: esc0 || 1,
    base: String(op('vista') || '').trim() === 'base'
  };

  /* el lado de la celda: lo que piden las cifras más anchas de todos los conjuntos y decimales que puede mostrar */
  const fmtC = (v, d, esDiag) => esDiag && Math.abs(v - Math.round(v)) < 1e-9 ? M.fmt(v, 0) : M.fmt(v, d);
  const decs = [dec0, ...estados.filter(e => e.decimales != null).map(e => e.decimales)];
  const usados = [V0, ...Object.values(conj).filter(Array.isArray), ...estados.map(e => e.valores).filter(Boolean)];
  let maxW = 0;
  usados.forEach(m => m.forEach((f, i) => f.forEach((v, j) => {
    if (existe(i, j)) decs.forEach(d => { maxW = Math.max(maxW, ancho(fmtC(v, d, cuadrada && i === j), MONO(letra))); });
  })));
  const pad = Math.max(5, Math.round(letra * .2));
  const S = Math.max(num(op('celda'), 0), Math.ceil(maxW + 2 * pad));

  /* la geometría: filas y columnas en pantalla según el orden */
  const filasN = compacta ? nF - 1 : nF, colsN = compacta ? nC - 1 : nC;
  const corrF = compacta && forma === 'inferior' ? 1 : 0, corrC = compacta && forma === 'superior' ? 1 : 0;
  const filaDe = (i, pos) => (cuadrada ? pos[i] : i) - corrF;
  const colDe = (j, pos) => (cuadrada ? pos[j] : j) - corrC;
  const tF = nomF.map(s => M.t(s)), tC = nomC.map(s => M.t(s));
  const wF = Math.max(...tF.map(s => ancho(s, SANS(letra)))), wC = Math.max(...tC.map(s => ancho(s, SANS(letra))));
  const girar = wC > S - 10;
  const lado = String(op('ladoColumnas') || (forma === 'inferior' ? 'abajo' : 'arriba')).trim() === 'abajo' ? 'abajo' : 'arriba';
  const banda = girar ? Math.ceil((wC + letra) * Math.SQRT1_2 + 16) : Math.ceil(letra * 1.25 + 12);
  const MG = 6;
  const x0 = MG + Math.ceil(wF) + 16, y0 = MG + (lado === 'arriba' ? banda : 0);
  const W = x0 + colsN * S + MG + (girar && lado === 'arriba' ? Math.ceil(wC * Math.SQRT1_2) : 0);
  const H = y0 + filasN * S + (lado === 'abajo' ? banda : 0) + MG;
  const lugar = (c, pos) => {
    let f, k;
    if (forma === 'completa') { f = filaDe(c.i, pos); k = colDe(c.j, pos); }
    else {
      const a = pos[c.i], b = pos[c.j], lo = Math.min(a, b), hi = Math.max(a, b);
      f = (forma === 'inferior' ? hi : lo) - corrF; k = (forma === 'inferior' ? lo : hi) - corrC;
    }
    return { x: x0 + k * S, y: y0 + f * S };
  };
  /* la fila y la columna (variables) con que se lee una celda en este orden: en una triangular se cruzan al reordenar */
  const ejesDe = (c, pos) => {
    if (forma === 'completa') return [c.i, c.j];
    const alta = pos[c.i] >= pos[c.j], hi = alta ? c.i : c.j, lo = alta ? c.j : c.i;
    return forma === 'inferior' ? [hi, lo] : [lo, hi];
  };
  const lugarRotF = (i, pos) => { const f = filaDe(i, pos); return { x: x0 - 14, y: y0 + f * S + S / 2, o: f >= 0 && f < filasN ? 1 : 0 }; };
  const lugarRotC = (j, pos) => {
    const k = colDe(j, pos), x = x0 + k * S + S / 2;
    const y = lado === 'arriba' ? y0 - 12 - (girar ? 0 : letra * .5) : y0 + filasN * S + 12 + (girar ? 0 : letra * .55);
    return { x, y, o: k >= 0 && k < colsN ? 1 : 0 };
  };

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-matriz');
  svg.style.setProperty('--d-letra', letra + 'px');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gCel = M.svg('g', { class: 'celdas' }, raiz);
  const gF = M.svg('g', { class: 'rotulos-filas' }, raiz), gC = M.svg('g', { class: 'rotulos-columnas' }, raiz);
  const sel = M.svg('rect', { class: 'seleccion', width: S, height: S, x: x0, y: y0 }, raiz);
  const x = { libre: null };
  const celdas = [];
  for (let i = 0; i < nF; i++) for (let j = 0; j < nC; j++) {
    if (!existe(i, j)) continue;
    const esDiag = cuadrada && i === j;
    const cls = ['celda', 'f-' + nombreClase(clF[i]), 'c-' + nombreClase(clC[j]), 'con-' + nombreClase(clF[i])];
    if (nombreClase(clC[j]) !== nombreClase(clF[i])) cls.push('con-' + nombreClase(clC[j]));
    if (esDiag) cls.push('diagonal');
    else if (grupos) cls.push(grupos[i] === grupos[j] ? 'bloque-' + nombreClase(gNom[grupos[i]]) : 'cruce');
    const g = M.svg('g', { class: cls.join(' ') }, gCel);
    const p = M.svg('g', { class: 'pos' }, g);
    const sombra = M.svg('rect', { class: 'sombra', width: S, height: S }, p);
    M.svg('rect', { class: 'borde', width: S, height: S }, p);
    const valor = texto(p, S / 2, S / 2, '', 'valor');
    const c = { i, j, diag: esDiag, g, p, sombra, valor, tono: undefined };
    celdas.push(c);
    if (clic && !esDiag) {
      g.setAttribute('data-interactivo', '');
      g.addEventListener('click', ev => { ev.stopPropagation(); correr(x, null, 0, (t, a) => _elegir([c.i, c.j], t, a)); });
    }
  }
  /* la base (data-base): una fila por persona y una columna por variable, sin cifras; el tono de cada celda es su
     puntaje estandarizado en la columna. Ocupa la caja de las celdas: sus columnas siguen el orden de la matriz y sus
     filas son delgadas (301 en el alto de 9 celdas). base=si la despliega desde la primera fila; base=no la condensa */
  let BASE = null;
  if (op('base') != null) {
    const datos = matrizDe(op('base'));
    if (!datos || !datos.length || datos.some(f => f.length !== nC || f.some(v => !Number.isFinite(v))))
      avisar(`${quien}: data-base debe ser una tabla con una columna por variable (${nC}) y números`);
    else {
      const nP = datos.length, alto = filasN * S, wB = colsN * S / nC, hB = alto / nP, hueco = Math.min(3, wB * .08);
      const g = M.svg('g', { class: 'base' });
      raiz.insertBefore(g, gCel);
      const cols = clC.map((cl, j) => {
        const xs = datos.map(f => f[j]), m = xs.reduce((a, b) => a + b, 0) / nP;
        const de = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, nP - 1)) || 1;
        const gc = M.svg('g', { class: 'col-base c-' + nombreClase(cl) }, g);
        xs.forEach((v, r) => M.svg('rect', { x: r1(hueco / 2), y: r1(y0 + r * hB), width: r1(wB - hueco), height: r1(hB + .4),
          'fill-opacity': String(Math.round(Math.max(.04, Math.min(1, .5 + (v - m) / de / 5)) * 80) / 100) }, gc));
        return gc;
      });
      BASE = { g, cols, wB, alto, s0: S / alto };
    }
  }
  const xBase = (j, pos) => x0 + (cuadrada ? pos[j] : j) * BASE.wB;
  const colocarBase = pos => { if (BASE) BASE.cols.forEach((gc, j) => gc.setAttribute('transform', `translate(${r1(xBase(j, pos))} 0)`)); };
  /* la base, a escala s en lo alto (1: desplegada; s0: del alto de una fila), desde arriba de las celdas */
  const escalaBase = s => { if (!BASE) return; if (s >= .9995) BASE.g.removeAttribute('transform'); else BASE.g.setAttribute('transform', `translate(0 ${r1(y0 * (1 - s))}) scale(1 ${r3(s)})`); };
  /* las celdas por fila de la pantalla, de arriba abajo (entrada y base) */
  const porFilas = pos => {
    const m = new Map();
    celdas.forEach(c => { const f = Math.round((lugar(c, pos).y - y0) / S); if (!m.has(f)) m.set(f, []); m.get(f).push(c.p); });
    return [...m.keys()].sort((a, b) => a - b).map(f => [f, m.get(f)]);
  };
  const grupoDe = i => grupos ? ' grupo-' + Math.min(2, grupos[i]) : '';
  const rotF = tF.map((t, i) => texto(gF, 0, 0, t, `rotulo fila fin con-${nombreClase(clF[i])}${grupoDe(i)}`));
  const rotC = tC.map((t, j) => texto(gC, 0, 0, t, `rotulo columna con-${nombreClase(clC[j])}${cuadrada ? grupoDe(j) : ''} ${girar ? (lado === 'abajo' ? 'fin' : 'inicio') : ''}`.trim()));
  const celdaDe = (i, j) => celdas.find(c => c.i === i && c.j === j) || celdas.find(c => c.i === j && c.j === i) || null;

  /* ---------- pintar: cifras, sombra (--a) y tono; con la vista (decimales, escala y color) del momento en que se armó ---------- */
  let st = {};
  const vista = () => ({ dec: st.dec, escala: st.escala, color: st.color });
  const TONOS = ['principal', 'secundario', 'tinta'];
  const tonoDe = (c, v, modo) => {
    if (c.diag) return null;
    if (modo === 'signo') return v < 0 ? 'secundario' : 'principal';
    if (modo === 'grupos') return !grupos ? 'principal' : grupos[c.i] === grupos[c.j] ? TONOS[Math.min(2, grupos[c.i])] : 'tinta';
    return TONOS.includes(modo) ? modo : 'principal';
  };
  const ponerTono = (c, t) => {
    if (c.tono === t) return;
    if (c.tono) c.g.classList.remove('tono-' + c.tono);
    if (t) c.g.classList.add('tono-' + t);
    c.tono = t;
  };
  const pintarCelda = (c, v, vi) => {
    c.valor.textContent = fmtC(v, vi.dec, c.diag);
    c.sombra.style.setProperty('--a', c.diag ? '0' : String(r3(Math.min(1, Math.abs(v) / vi.escala))));
    ponerTono(c, tonoDe(c, v, vi.color));
  };
  const pintar = (V, vi) => celdas.forEach(c => pintarCelda(c, V[c.i][c.j], vi));
  const ponerPos = (c, q) => c.p.setAttribute('transform', `translate(${r1(q.x)} ${r1(q.y)})`);
  const ponerRot = (t, q, col) => {
    t.setAttribute('x', r1(q.x)); t.setAttribute('y', r1(q.y));
    if (col && girar) t.setAttribute('transform', `rotate(-45 ${r1(q.x)} ${r1(q.y)})`);
  };
  const colocar = pos => {
    celdas.forEach(c => ponerPos(c, lugar(c, pos)));
    rotF.forEach((t, i) => ponerRot(t, lugarRotF(i, pos), false));
    rotC.forEach((t, j) => ponerRot(t, lugarRotC(j, pos), true));
    colocarBase(pos);
  };
  const lugarSel = (eleg, pos) => { const c = eleg && celdaDe(eleg[0], eleg[1]); return c ? lugar(c, pos) : null; };
  /* la celda elegida: su clase, y sus rótulos (la columna es X, en el principal; la fila es Y, en el secundario) */
  const marcarEjes = (eleg, pos) => {
    const c = eleg && celdaDe(eleg[0], eleg[1]);
    celdas.forEach(k => k.g.classList.toggle('elegida', k === c));
    const [fi, co] = c ? ejesDe(c, pos) : [-1, -1];
    rotF.forEach((t, i) => t.classList.toggle('eje-y', i === fi));
    rotC.forEach((t, j) => t.classList.toggle('eje-x', j === co));
  };
  const detalleDe = (eleg, pos, V) => {
    const c = eleg && celdaDe(eleg[0], eleg[1]);
    if (!c) return null;
    const [fi, co] = ejesDe(c, pos);
    return { fila: clF[fi], columna: clC[co], i: fi, j: co, valor: V[c.i][c.j], figura: fig };
  };

  /* ---------- operaciones (con línea de tiempo; el modelo st cambia al armarlas) ---------- */
  const enlazados = [];
  const _valores = (B, tl, at) => {
    if (!B) return;
    const Aa = st.V, vi = vista(), o = { t: 0 };
    st.V = B;
    /* con la base a la vista las celdas no se ven: cambian de una vez */
    tl.fromTo(o, { t: 0 }, { t: 1, duration: st.base ? .01 : .9, ease: MOV.cambio, immediateRender: false,
      onUpdate: () => celdas.forEach(c => pintarCelda(c, lerp(Aa[c.i][c.j], B[c.i][c.j], o.t), vi)) }, at);
  };
  /* base=si: la matriz se pliega hacia su primera fila y la base se despliega hacia abajo; base=no: al revés */
  const _base = (on, tl, at) => {
    if (!BASE) { avisar(`${quien}: base=… necesita data-base`); return 0; }
    if (on === st.base) return 0;
    st.base = on;
    const pos = st.pos, filas = porFilas(pos).map(z => z[1]), o = { s: 0 }, eleg = st.eleg;
    const rot = (t, i, a, b, en, d) => tl.fromTo(t, { opacity: a * lugarRotF(i, pos).o }, { opacity: b * lugarRotF(i, pos).o, duration: d, immediateRender: false }, en);
    if (on) {
      filas.slice().reverse().forEach((ps, k) => tl.fromTo(ps, { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, at + k * .04));
      rotF.forEach((t, i) => rot(t, i, 1, 0, at, .3));
      if (eleg) tl.fromTo(sel, { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, at);
      const t1 = at + .3 + filas.length * .04;
      tl.fromTo(BASE.g, { opacity: 0 }, { opacity: 1, duration: .2, immediateRender: false }, t1);
      tl.fromTo(o, { s: BASE.s0 }, { s: 1, duration: .8, ease: MOV.cambio, immediateRender: false, onUpdate: () => escalaBase(o.s), onComplete: () => escalaBase(1) }, t1);
      return t1 + .8 - at;
    }
    tl.fromTo(o, { s: 1 }, { s: BASE.s0, duration: .7, ease: MOV.cambio, immediateRender: false, onUpdate: () => escalaBase(o.s), onComplete: () => escalaBase(BASE.s0) }, at);
    tl.fromTo(BASE.g, { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, at + .6);
    const t1 = at + .6;
    filas.forEach((ps, k) => tl.fromTo(ps, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, t1 + k * .05));
    rotF.forEach((t, i) => rot(t, i, 0, 1, t1, .35));
    if (eleg) tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, t1 + filas.length * .05);
    return t1 + .35 + filas.length * .05 - at;
  };
  const _repintar = (tl, at) => { const V = st.V, vi = vista(); tl.call(() => pintar(V, vi), null, at); };
  const _ordenar = (P1, tl, at) => {
    if (!P1) return 0;
    const P0 = st.pos, eleg = st.eleg;
    st.pos = P1;
    const cD = celdas.map(c => lugar(c, P0)), cH = celdas.map(c => lugar(c, P1));
    const fD = rotF.map((_, i) => lugarRotF(i, P0)), fH = rotF.map((_, i) => lugarRotF(i, P1));
    const kD = rotC.map((_, j) => lugarRotC(j, P0)), kH = rotC.map((_, j) => lugarRotC(j, P1));
    const sD = lugarSel(eleg, P0), sH = lugarSel(eleg, P1);
    const bD = BASE ? BASE.cols.map((_, j) => xBase(j, P0)) : [], bH = BASE ? BASE.cols.map((_, j) => xBase(j, P1)) : [];
    const o = { t: 0 }, mezcla = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
    tl.fromTo(o, { t: 0 }, { t: 1, duration: 1, ease: MOV.cambio, immediateRender: false, onUpdate: () => {
      const t = o.t;
      if (BASE) BASE.cols.forEach((gc, j) => gc.setAttribute('transform', `translate(${r1(lerp(bD[j], bH[j], t))} 0)`));
      celdas.forEach((c, k) => ponerPos(c, mezcla(cD[k], cH[k], t)));
      rotF.forEach((e, i) => { ponerRot(e, mezcla(fD[i], fH[i], t), false); if (fD[i].o !== fH[i].o) opac(e, lerp(fD[i].o, fH[i].o, t)); });
      rotC.forEach((e, j) => { ponerRot(e, mezcla(kD[j], kH[j], t), true); if (kD[j].o !== kH[j].o) opac(e, lerp(kD[j].o, kH[j].o, t)); });
      if (sD && sH) { const q = mezcla(sD, sH, t); sel.setAttribute('x', r1(q.x)); sel.setAttribute('y', r1(q.y)); }
    } }, at);
    tl.call(marcarEjes, [eleg, P1], at + 1);
    return 1;
  };
  const _color = (modo, tl, at) => {
    st.color = modo;
    const V = st.V;
    tl.call(() => { svg.classList.toggle('color-grupos', modo === 'grupos'); celdas.forEach(c => ponerTono(c, tonoDe(c, V[c.i][c.j], modo))); }, null, at);
  };
  const _cifras = (on, tl, at) => { st.cifras = on; tl.call(() => svg.classList.toggle('sin-cifras', !on), null, at); };
  const _elegir = (eleg, tl, at) => {
    const antes = st.eleg, pos = st.pos;
    st.eleg = eleg;
    const a = lugarSel(antes, pos), b = lugarSel(eleg, pos);
    if (a && b) tl.fromTo(sel, { attr: { x: r1(a.x), y: r1(a.y) } }, { attr: { x: r1(b.x), y: r1(b.y) }, duration: .5, ease: MOV.cambio, immediateRender: false }, at);
    else if (b) { tl.set(sel, { attr: { x: r1(b.x), y: r1(b.y) } }, at); tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, at); }
    else if (a) tl.fromTo(sel, { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, at);
    tl.call(marcarEjes, [eleg, pos], at);
    const det = detalleDe(eleg, pos, st.V);
    if (det) {
      enlazados.forEach(e => e.seguir && e.seguir(det, tl, at));
      tl.call(() => fig.dispatchEvent(new CustomEvent('matriz:celda', { bubbles: true, detail: det })), null, at);
    }
  };
  const _aplicar = (e, tl, at) => {
    let t = at;
    /* base=si primero (lo demás cambia con las celdas ya plegadas); base=no al final (se despliegan ya cambiadas) */
    if (e.base === true) t += _base(true, tl, t);
    if (e.decimales != null) st.dec = e.decimales;
    if (e.escala != null) st.escala = e.escala;
    if (e.cifras != null) _cifras(e.cifras, tl, t);
    if (e.orden) t += _ordenar(e.orden, tl, t) * .9;
    if (e.color) _color(e.color, tl, t);
    if (e.valores) _valores(e.valores, tl, t);
    else if (e.decimales != null || e.escala != null) _repintar(tl, t);
    if (e.elegir !== undefined) _elegir(e.elegir, tl, t);
    if (e.base === false) _base(false, tl, t + (e.valores ? .05 : 0));
  };

  /* ---------- el controlador ---------- */
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = Object.assign({}, inicial, { pos: inicial.pos.slice() });
      svg.classList.toggle('sin-cifras', !st.cifras);
      svg.classList.toggle('color-grupos', st.color === 'grupos');
      pintar(st.V, vista());
      colocar(st.pos);
      const s = lugarSel(st.eleg, st.pos) || { x: x0, y: y0 };
      sel.setAttribute('x', r1(s.x)); sel.setAttribute('y', r1(s.y));
      marcarEjes(st.eleg, st.pos);
      gsap.set([...celdas.map(c => c.p), ...rotF, ...rotC, sel], { opacity: 0 });
      if (BASE) { gsap.set(BASE.g, { opacity: 0 }); escalaBase(st.base ? 1 : BASE.s0); }
    },
    /* la matriz se dibuja fila por fila (en el orden de la pantalla), con su rótulo; después las columnas y la elegida.
       Con la base a la vista entra la base, de arriba abajo, con los rótulos de las columnas */
    entrada(tl, at) {
      if (st.base) {
        const o = { s: 0 };
        tl.fromTo(BASE.g, { opacity: 0 }, { opacity: 1, duration: .2, immediateRender: false }, at);
        tl.fromTo(o, { s: BASE.s0 }, { s: 1, duration: .8, ease: MOV.cambio, immediateRender: false, onUpdate: () => escalaBase(o.s), onComplete: () => escalaBase(1) }, at);
        rotC.forEach((t, j) => tl.fromTo(t, { opacity: 0 }, { opacity: lugarRotC(j, st.pos).o, duration: .45, immediateRender: false }, at));
        return;
      }
      const filas = porFilas(st.pos).map(z => z[0]), porFila = new Map(porFilas(st.pos));
      filas.forEach((f, k) => tl.fromTo(porFila.get(f), { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power1.out', immediateRender: false }, at + k * .07));
      rotF.forEach((t, i) => {
        const q = lugarRotF(i, st.pos), k = Math.max(0, filas.indexOf(Math.round((q.y - S / 2 - y0) / S)));
        tl.fromTo(t, { opacity: 0 }, { opacity: q.o, duration: .45, immediateRender: false }, at + k * .07);
      });
      const fin = at + filas.length * .07;
      rotC.forEach((t, j) => tl.fromTo(t, { opacity: 0 }, { opacity: lugarRotC(j, st.pos).o, duration: .45, immediateRender: false }, fin));
      if (st.eleg) tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, fin + .2);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _aplicar(e, tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    /* API */
    aplicar(e, tl, at) { const n = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _aplicar(n, t, a)); },
    valores(v, tl, at) { const B = Array.isArray(v) ? matrizDe(v) : valoresDe(v); correr(x, tl, at, (t, a) => _valores(B, t, a)); },
    mezclar(a, b, t) {
      const Aa = Array.isArray(a) ? matrizDe(a) : valoresDe(a), B = Array.isArray(b) ? matrizDe(b) : valoresDe(b);
      if (!Aa || !B) return;
      pararLibre(x);
      st.V = Aa.map((f, i) => f.map((v, j) => lerp(v, B[i][j], Math.max(0, Math.min(1, t)))));
      pintar(st.V, vista());
    },
    ordenar(v, tl, at) { const P = ordenDe(v); correr(x, tl, at, (t, a) => _ordenar(P, t, a)); },
    color(modo, tl, at) { const m = colorDe(modo); correr(x, tl, at, (t, a) => _color(m, t, a)); },
    cifras(on, tl, at) { correr(x, tl, at, (t, a) => _cifras(si(on, true), t, a)); },
    elegir(fila, col, tl, at) { const e = fila == null ? null : eleccionDe(`${fila} ${col}`); correr(x, tl, at, (t, a) => _elegir(e, t, a)); },
    detalle: () => detalleDe(st.eleg, st.pos, st.V),
    detalleInicial: () => detalleDe(inicial.eleg, inicial.pos, inicial.V),
    estado: () => ({ valores: st.V, orden: st.pos.map((p, i) => [p, clF[i]]).sort((a, b) => a[0] - b[0]).map(z => z[1]), color: st.color, cifras: st.cifras, base: !!st.base, elegida: detalleDe(st.eleg, st.pos, st.V) }),
    enlazar(otro) { if (otro && !enlazados.includes(otro)) enlazados.push(otro); }
  });
  return x;
});

/* ======================= G. nube de puntos ======================= */
M.componente('.nube', fig => {
  const op = base(fig, 'nube');
  if (!op) return null;
  const quien = quienEs('nube', fig);
  const P = op('puntos') != null ? matrizDe(op('puntos')) : null;
  let cl = null, nV = 0, vecX = null, vecY = null;
  if (P) {
    if (!P.length || !P[0].length) { avisar(`${quien}: data-puntos está vacío`); return null; }
    nV = P[0].length; cl = clavesDe(op('claves'), nV);
  } else {
    vecX = numeros(op('x')); vecY = numeros(op('y'));
    if (!vecX.length || vecX.length !== vecY.length) { avisar(`${quien}: faltan data-puntos, o data-x y data-y del mismo largo`); return null; }
  }
  const n = P ? P.length : vecX.length;
  const col = P ? k => P.map(f => f[k]) : null;
  const nombres = P ? textosDe(op('nombres'), cl) || cl : null;
  const idx = k => { if (!P || k == null) return -1; const s = String(k).trim(); let i = cl.indexOf(s); if (i < 0 && /^\d+$/.test(s)) i = +s - 1; return i >= 0 && i < nV ? i : -1; };
  const Z = op('z') != null ? numeros(op('z')) : null;
  if (Z && Z.length !== n) avisar(`${quien}: data-z tiene ${Z.length} valores y hay ${n} personas`);
  const enlace = op('enlace');
  const explicito = P && op('x') != null && op('y') != null;
  let par0 = P ? [Math.max(0, idx(op('x') ?? 1)), Math.max(0, idx(op('y') ?? (nV > 1 ? 2 : 1)))] : null;
  const conRecta = si(op('recta'), true), conR = si(op('r'), true);
  const dec = Math.max(0, Math.round(num(op('decimales'), 2)));

  /* los estados */
  const parDe = v => { const t = String(v).trim().split(/[\s|]+/); const a = idx(t[0]), b = idx(t[1]); if (a < 0 || b < 0) { avisar(`${quien}: par «${v}» no nombra dos columnas de data-puntos`); return null; } return [a, b]; };
  const franjaDe = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return null;
    const f = numeros(s);
    if (f.length !== 2 || !Z) { avisar(`${quien}: franja «${s}» necesita dos números y data-z`); return null; }
    return [Math.min(f[0], f[1]), Math.max(f[0], f[1])];
  };
  const normal = e => {
    const o = {};
    for (const k in e) {
      if (k === 'par') o.par = P ? parDe(e.par) : (avisar(`${quien}: par= necesita data-puntos`), null);
      else if (k === 'franja') o.franja = franjaDe(e.franja);
      else avisar(`${quien}: estado con «${k}» desconocido (par, franja)`);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const franja0 = op('franja') != null ? franjaDe(op('franja')) : null;

  /* la escala: con data-puntos, común a todas las columnas (cambiar de par solo mueve los puntos) */
  const rango = a => [Math.min(...a), Math.max(...a)];
  const comun = P || String(op('escala') || '').trim() === 'comun';
  const todos = P ? rango(P.flat()) : comun ? rango([...vecX, ...vecY]) : null;
  const dom = (k, datos) => { const d = numeros(op(k)); return d.length === 2 ? d : todos || rango(datos); };
  const mX = marcas(...dom('dominioX', vecX || [])), mY = marcas(...dom('dominioY', vecY || []));

  /* las medidas: el área de datos (w × h) y sus márgenes, con la letra medida */
  const w = num(op('ancho'), 640), h = num(op('alto'), 440), rad = num(op('radio'), 6);
  const tX = mX.lista.map(v => M.fmt(v, mX.dec)), tY = mY.lista.map(v => M.fmt(v, mY.dec));
  const left = 6 + Math.max(...tY.map(s => ancho(s, MONO(26)))) + 26;
  const nomX = s => M.t(op('ejeX') ?? (P ? nombres[s.par[0]] : '')), nomY = s => M.t(op('ejeY') ?? (P ? nombres[s.par[1]] : ''));
  const posiblesY = P ? (op('ejeY') != null ? [M.t(op('ejeY'))] : nombres.map(s => M.t(s))) : [M.t(op('ejeY') ?? '')];
  const wNY = Math.max(0, ...posiblesY.map(s => ancho(s, SANS(28, 600))));
  const wR = conR ? ancho('r = −0,00' + (Z ? ' · n = ' + '0'.repeat(String(n).length) : ''), MONO(30)) : 0;
  const dos = wNY + wR + 40 > w;
  const top = 6 + (dos ? 88 : 46);
  const right = 6 + Math.max(...tX.map(s => ancho(s, MONO(26)))) / 2;
  const W = left + w + right, H = top + h + 84;
  const px = v => left + (v - mX.ini) / (mX.fin - mX.ini) * w;
  const py = v => top + h - (v - mY.ini) / (mY.fin - mY.ini) * h;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-nube');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gE = M.svg('g', { class: 'ejes' }, raiz);
  const ejeX = M.svg('line', { class: 'eje', x1: r1(left), y1: r1(top + h), x2: r1(left + w), y2: r1(top + h) }, gE);
  const ejeY = M.svg('line', { class: 'eje', x1: r1(left), y1: r1(top), x2: r1(left), y2: r1(top + h) }, gE);
  const finos = [];
  mX.lista.forEach((v, k) => {
    finos.push(M.svg('line', { class: 'marca-eje', x1: r1(px(v)), y1: r1(top + h), x2: r1(px(v)), y2: r1(top + h + 10) }, gE));
    finos.push(texto(gE, px(v), top + h + 32, tX[k], 'numero'));
  });
  mY.lista.forEach((v, k) => {
    finos.push(M.svg('line', { class: 'marca-eje', x1: r1(left - 10), y1: r1(py(v)), x2: r1(left), y2: r1(py(v)) }, gE));
    finos.push(texto(gE, left - 16, py(v), tY[k], 'numero fin'));
  });
  const eX = texto(raiz, left + w, top + h + 70, '', 'nombre-x fin');
  const eY = texto(raiz, left, top - (dos ? 66 : 24), '', 'nombre-y inicio');
  const gP = M.svg('g', { class: 'puntos' }, raiz);
  const puntos = Array.from({ length: n }, (_, k) => M.svg('circle', { class: 'punto p' + (k + 1), r: rad, cx: 0, cy: 0 }, gP));
  const recta = M.svg('line', { class: 'recta' }, raiz);
  if (!conRecta) recta.style.display = 'none';
  const vr = M.svg('text', { class: 'valor-r fin', x: r1(left + w), y: r1(top - 24) }, raiz);
  M.svg('tspan', { class: 'sim' }, vr).textContent = 'r';
  const vrNum = M.svg('tspan', {}, vr), vrN = M.svg('tspan', {}, vr);
  if (!conR) vr.style.display = 'none';

  /* ---------- el cálculo de un estado y su dibujo ---------- */
  let st = {};
  const calculo = s => {
    const xs = P ? col(s.par[0]) : vecX, ys = P ? col(s.par[1]) : vecY;
    const I = s.franja && Z ? Z.map((z, k) => z >= s.franja[0] && z <= s.franja[1] ? k : -1).filter(k => k >= 0) : null;
    const r = correlacion(xs, ys, I), f = ajuste(xs, ys, I);
    const L = f ? { x1: px(f.lo), y1: py(f.a + f.b * f.lo), x2: px(f.hi), y2: py(f.a + f.b * f.hi) } : { x1: 0, y1: 0, x2: 0, y2: 0 };
    return { xs, ys, I, r, n: I ? I.length : n, L };
  };
  const ponerR = (r, c) => {
    vrNum.textContent = ' = ' + (Number.isFinite(r) ? M.fmt(r, dec) : '—');
    vrN.textContent = c.I ? ' · n = ' + entero(c.n) : '';
  };
  const ponerRecta = L => { for (const k in L) recta.setAttribute(k, r1(L[k])); };
  const ponerFranja = c => {
    const dentro = c.I ? new Set(c.I) : null;
    puntos.forEach((p, k) => { p.classList.toggle('dentro', !!dentro && dentro.has(k)); p.classList.toggle('afuera', !!dentro && !dentro.has(k)); });
  };
  const pintar = s => {
    const c = calculo(s);
    puntos.forEach((p, k) => { p.setAttribute('cx', r1(px(c.xs[k]))); p.setAttribute('cy', r1(py(c.ys[k]))); });
    ponerRecta(c.L); ponerR(c.r, c); ponerFranja(c);
    eX.textContent = nomX(s); eY.textContent = nomY(s);
  };
  const avisarCambio = c => fig.dispatchEvent(new CustomEvent('nube:cambio', { bubbles: true, detail: { r: c.r, n: c.n, x: P ? cl[st.par[0]] : null, y: P ? cl[st.par[1]] : null, figura: fig } }));

  /* de un estado a otro: los mismos puntos se mueven, la recta y la r los siguen, los nombres cambian con un fundido */
  const _ir = (s1, tl, at) => {
    const s0 = st, c0 = calculo(s0), c1 = calculo(s1);
    st = s1;
    const mueve = c0.xs !== c1.xs || c0.ys !== c1.ys, o = { t: 0 };
    tl.call(ponerFranja, [c1], at);
    tl.fromTo(o, { t: 0 }, { t: 1, duration: .9, ease: MOV.cambio, immediateRender: false, onUpdate: () => {
      const t = o.t;
      if (mueve) puntos.forEach((p, k) => {
        p.setAttribute('cx', r1(lerp(px(c0.xs[k]), px(c1.xs[k]), t)));
        p.setAttribute('cy', r1(lerp(py(c0.ys[k]), py(c1.ys[k]), t)));
      });
      const L = {};
      for (const k in c1.L) L[k] = lerp(c0.L[k], c1.L[k], t);
      ponerRecta(L);
      ponerR(Number.isFinite(c0.r) && Number.isFinite(c1.r) ? lerp(c0.r, c1.r, t) : c1.r, t >= 1 ? c1 : (c1.I ? c1 : c0));
    } }, at);
    [[eX, nomX(s0), nomX(s1)], [eY, nomY(s0), nomY(s1)]].forEach(([e, a, b]) => {
      if (a === b) return;
      tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: .2, immediateRender: false }, at);
      tl.call(() => { e.textContent = b; }, null, at + .2);
      tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, at + .2);
    });
    tl.call(avisarCambio, [c1], at + .9);
  };

  const x = { libre: null };
  let matriz = null;
  const enlazar = () => {
    if (matriz || !enlace) return;
    const el = buscarCerca(fig, enlace), m = el && M.controlador(el);
    if (!m || !m.enlazar) { avisar(`${quien}: data-enlace="${enlace}" no encuentra una matriz`); return; }
    matriz = m; m.enlazar(x);
    const d = m.detalleInicial && m.detalleInicial();
    if (d && P && !explicito) { const a = idx(d.columna), b = idx(d.fila); par0 = [a >= 0 ? a : d.j, b >= 0 ? b : d.i]; }
  };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      enlazar();
      st = { par: par0 && par0.slice(), franja: franja0 };
      pintar(st);
      A.ocultarTrazo(ejeX); A.ocultarTrazo(ejeY);
      gsap.set([...finos, eX, eY, ...puntos, recta, vr], { opacity: 0 });
    },
    entrada(tl, at) {
      A.dibujar(ejeX, tl, at, .7); A.dibujar(ejeY, tl, at, .7);
      tl.fromTo(finos, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .3);
      tl.fromTo([eX, eY], { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .4);
      tl.fromTo(puntos, { opacity: 0 }, { opacity: 1, duration: .3, stagger: Math.min(.004, .6 / n), immediateRender: false }, at + .5);
      const L = calculo(st).L;
      tl.set(recta, { opacity: 1 }, at + 1.1);
      tl.fromTo(recta, { attr: { x2: r1(L.x1), y2: r1(L.y1) } }, { attr: { x2: r1(L.x2), y2: r1(L.y2) }, duration: .7, ease: MOV.cambio, immediateRender: false }, at + 1.1);
      tl.fromTo(vr, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + 1.4);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(Object.assign({}, st, e.par ? { par: e.par } : {}, 'franja' in e ? { franja: e.franja } : {}), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    /* API */
    aplicar(e, tl, at) {
      const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e);
      correr(x, tl, at, (t, a) => _ir(Object.assign({}, st, nn.par ? { par: nn.par } : {}, 'franja' in nn ? { franja: nn.franja } : {}), t, a));
    },
    par(a, b, tl, at) { const p = parDe(`${a} ${b}`); if (p) correr(x, tl, at, (t, z) => _ir(Object.assign({}, st, { par: p }), t, z)); },
    franja(a, b, tl, at) { const f = a == null ? null : franjaDe(`${a} ${b}`); correr(x, tl, at, (t, z) => _ir(Object.assign({}, st, { franja: f }), t, z)); },
    calculo() { const c = calculo(st); return { r: c.r, n: c.n }; },
    /* la matriz enlazada llama esto al elegir una celda: la columna va al eje X y la fila al Y */
    seguir(det, tl, at) {
      if (!P) return;
      const a = idx(det.columna), b = idx(det.fila), p = [a >= 0 ? a : det.j, b >= 0 ? b : det.i];
      if (p[0] < nV && p[1] < nV) _ir(Object.assign({}, st, { par: p }), tl, at);
    }
  });
  return x;
});

/* ======================= G. serie de puntos con línea ======================= */
M.componente('.serie', fig => {
  const op = base(fig, 'serie');
  if (!op) return null;
  const quien = quienEs('serie', fig);
  /* las series: «nombre=valores; nombre=valores», o data-series en JSON */
  let crudo = op('series') ?? op('y'), lista = [];
  if (Array.isArray(crudo)) lista = crudo.map(s => s && typeof s === 'object' && !Array.isArray(s) ? s : { y: s });
  else if (typeof crudo === 'string') {
    const v = /^\s*\[/.test(crudo) || RUTA.test(crudo.trim()) ? leer(crudo) : null;
    if (Array.isArray(v)) lista = Array.isArray(v[0]) ? v.map(y => ({ y })) : v.length && typeof v[0] === 'object' ? v : [{ y: v }];
    else lista = crudo.split(';').map(p => { const i = p.indexOf('='); return i > 0 ? { nombre: p.slice(0, i).trim(), y: p.slice(i + 1).trim() } : { y: p.trim() }; }).filter(s => s.y);
  }
  const estilos = String(op('estilos') || '').split(';').map(s => s.trim());
  const DEF = ['principal', 'tinta punteada', 'secundario', 'tenue'];
  const series = lista.map((s, k) => ({ nombre: s.nombre != null ? String(s.nombre) : '', Y: numeros(s.y), estilo: s.estilo || estilos[k] || DEF[k % 4] }));
  if (!series.length || series.some(s => !s.Y.length)) { avisar(`${quien}: faltan las series (data-y="nombre=valores; …")`); return null; }
  const nP = Math.max(...series.map(s => s.Y.length));
  const X = op('x') != null ? numeros(op('x')) : Array.from({ length: nP }, (_, i) => i + 1);
  if (X.length < nP) { avisar(`${quien}: data-x tiene menos valores que las series`); return null; }
  const rad = num(op('radio'), 8);

  const normal = e => {
    const o = {};
    for (const k in e) {
      if (k === 'entra' || k === 'sale') o[k] = numeros(e[k]).map(v => Math.round(v) - 1).filter(v => v >= 0 && v < series.length);
      else if (k === 'hasta') o.hasta = Math.max(0, Math.min(nP, Math.round(num(e[k], nP))));
      else if (/^y\d*$/.test(k)) {
        const s = k === 'y' ? 0 : +k.slice(1) - 1, v = numeros(e[k]);
        if (!series[s] || v.length !== series[s].Y.length) avisar(`${quien}: ${k}= necesita ${series[s] ? series[s].Y.length : '?'} valores`);
        else (o.y = o.y || {})[s] = v;
      } else avisar(`${quien}: estado con «${k}» desconocido (entra, sale, hasta, y1, y2…)`);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const esperan = new Set(estados.flatMap(e => e.entra || []));

  /* escala de y: la misma para todos los valores que va a mostrar (series y estados) */
  const todos = [...series.flatMap(s => s.Y), ...estados.flatMap(e => e.y ? Object.values(e.y).flat() : [])];
  const dY = numeros(op('dominioY'));
  const mY = marcas(...(dY.length === 2 ? dY : [Math.min(...todos), Math.max(...todos)]));
  const enteros = X.every(v => Number.isInteger(v)) && nP <= 15;
  const xs0 = X.slice(0, nP), dX = numeros(op('dominioX'));
  const mX = enteros ? { lista: xs0, ini: Math.min(...xs0) - .5, fin: Math.max(...xs0) + .5, dec: 0 } : marcas(...(dX.length === 2 ? dX : [Math.min(...xs0), Math.max(...xs0)]));

  const w = num(op('ancho'), 600), h = num(op('alto'), 420);
  const tX = mX.lista.map(v => M.fmt(v, mX.dec)), tY = mY.lista.map(v => M.fmt(v, mY.dec));
  const tN = series.map(s => M.t(s.nombre));
  const left = 6 + Math.max(...tY.map(s => ancho(s, MONO(26)))) + 26;
  const right = 6 + Math.max(Math.max(...tX.map(s => ancho(s, MONO(26)))) / 2, ...tN.map(s => s ? ancho(s, SANS(28, 600)) + 18 + rad : 0));
  const top = 6 + 46, W = left + w + right, H = top + h + 84;
  const px = v => left + (v - mX.ini) / (mX.fin - mX.ini) * w;
  const py = v => top + h - (v - mY.ini) / (mY.fin - mY.ini) * h;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-serie');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gE = M.svg('g', { class: 'ejes' }, raiz);
  const finos = [];
  if (mY.ini < 0 && mY.fin > 0) finos.push(M.svg('line', { class: 'cero', x1: r1(left), y1: r1(py(0)), x2: r1(left + w), y2: r1(py(0)) }, gE));
  const ejeX = M.svg('line', { class: 'eje', x1: r1(left), y1: r1(top + h), x2: r1(left + w), y2: r1(top + h) }, gE);
  const ejeY = M.svg('line', { class: 'eje', x1: r1(left), y1: r1(top), x2: r1(left), y2: r1(top + h) }, gE);
  mX.lista.forEach((v, k) => {
    finos.push(M.svg('line', { class: 'marca-eje', x1: r1(px(v)), y1: r1(top + h), x2: r1(px(v)), y2: r1(top + h + 10) }, gE));
    finos.push(texto(gE, px(v), top + h + 32, tX[k], 'numero'));
  });
  mY.lista.forEach((v, k) => {
    finos.push(M.svg('line', { class: 'marca-eje', x1: r1(left - 10), y1: r1(py(v)), x2: r1(left), y2: r1(py(v)) }, gE));
    finos.push(texto(gE, left - 16, py(v), tY[k], 'numero fin'));
  });
  if (op('ejeX') != null) finos.push(texto(raiz, left + w, top + h + 70, M.t(op('ejeX')), 'nombre-x fin'));
  if (op('ejeY') != null) finos.push(texto(raiz, left, top - 24, M.t(op('ejeY')), 'nombre-y inicio'));
  const trazos = series.map((s, k) => {
    const g = M.svg('g', { class: `trazo-serie s${k + 1} ${s.estilo.split(/\s+/).map(c => /^(principal|secundario|tinta|tenue)$/.test(c) ? 'tono-' + c : c).join(' ')}` }, raiz);
    const linea = M.svg('path', { class: 'linea', d: '' }, g);
    const pts = s.Y.map((_, i) => M.svg('circle', { class: 'punto p' + (i + 1), r: rad, cx: 0, cy: 0 }, g));
    const et = tN[k] ? texto(g, 0, 0, tN[k], 'nombre-serie inicio') : null;
    return { g, linea, pts, et };
  });

  /* ---------- el estado: series a la vista, cuántos puntos y sus valores ---------- */
  let st = {};
  const coords = Y => Y.map((v, i) => ({ x: px(X[i]), y: py(v) }));
  const dParcial = (c, p) => {
    if (p < 0 || !c.length) return '';
    const k = Math.min(Math.floor(p), c.length - 1);
    let d = `M${r1(c[0].x)} ${r1(c[0].y)}`;
    for (let i = 1; i <= k; i++) d += ` L${r1(c[i].x)} ${r1(c[i].y)}`;
    if (p > k && k + 1 < c.length) { const a = c[k], b = c[k + 1], f = p - k; d += ` L${r1(a.x + (b.x - a.x) * f)} ${r1(a.y + (b.y - a.y) * f)}`; }
    return d;
  };
  /* etiqueta directa al final de cada serie a la vista, sin chocar (34 de separación) */
  const etiquetas = s => {
    const out = series.map((_, k) => { const Y = s.Y[k], u = Math.max(0, Math.min(Y.length, s.hasta) - 1); return { x: px(X[u]) + rad + 14, y: py(Y[u]), k }; });
    const vis = out.filter(e => s.vis[e.k]).sort((a, b) => a.y - b.y);
    for (let i = 1; i < vis.length; i++) if (vis[i].y - vis[i - 1].y < 34) vis[i].y = vis[i - 1].y + 34;
    const exceso = vis.length ? vis[vis.length - 1].y - (top + h) : 0;
    if (exceso > 0) vis.forEach(e => { e.y -= exceso; });
    return out;
  };
  const ponerEt = (k, q) => { const e = trazos[k].et; if (e) { e.setAttribute('x', r1(q.x)); e.setAttribute('y', r1(q.y)); } };
  const pintar = s => {
    const E = etiquetas(s);
    trazos.forEach((t, k) => {
      const c = coords(s.Y[k]);
      t.pts.forEach((p, i) => { p.setAttribute('cx', r1(c[i].x)); p.setAttribute('cy', r1(c[i].y)); });
      t.linea.setAttribute('d', s.vis[k] ? dParcial(c, Math.min(c.length, s.hasta) - 1) : '');
      ponerEt(k, E[k]);
    });
  };
  const verPuntos = s => trazos.forEach((t, k) => t.pts.forEach((p, i) => opac(p, s.vis[k] && i < s.hasta ? 1 : 0)));

  /* un estado: series que entran o salen, puntos que se suman y valores que cambian */
  const _aplicar = (e, tl, at) => {
    const s0 = st, s1 = { vis: s0.vis.slice(), hasta: e.hasta != null ? e.hasta : s0.hasta, Y: s0.Y.map((Y, k) => e.y && e.y[k] ? e.y[k] : Y) };
    (e.entra || []).forEach(k => { s1.vis[k] = true; });
    (e.sale || []).forEach(k => { s1.vis[k] = false; });
    st = s1;
    const E0 = etiquetas(s0), E1 = etiquetas(s1), o = { t: 0 }, d = .9;
    trazos.forEach((t, k) => {
      const v0 = s0.vis[k], v1 = s1.vis[k];
      const p0 = v0 ? Math.min(t.pts.length, s0.hasta) - 1 : -1, p1 = v1 ? Math.min(t.pts.length, s1.hasta) - 1 : -1;
      if (v1 && !v0) tl.set(t.linea, { opacity: 1 }, at);
      /* los puntos que aparecen lo hacen cuando la línea llega a ellos; los que se van, al comienzo */
      t.pts.forEach((p, i) => {
        const a = v0 && i < s0.hasta, b = v1 && i < s1.hasta;
        if (a === b) return;
        const desde = v1 && !v0 ? 0 : Math.max(0, p0);
        const cuando = b ? at + (p1 > desde ? (i - desde) / (p1 - desde) * d : 0) : at;
        tl.fromTo(p, { opacity: a ? 1 : 0, scale: b ? .3 : 1, transformOrigin: '50% 50%' }, { opacity: b ? 1 : 0, scale: 1, duration: b ? .3 : .25, immediateRender: false }, cuando);
      });
      if (t.et && v0 !== v1) tl.fromTo(t.et, { opacity: v0 ? 1 : 0 }, { opacity: v1 ? 1 : 0, duration: .35, immediateRender: false }, v1 ? at + d * .8 : at);
      if (!v1 && v0) tl.to(t.linea, { opacity: 0, duration: .3 }, at);
      t._d = { Y0: s0.Y[k], Y1: s1.Y[k], p0: v1 && !v0 ? 0 : p0, p1: v1 ? p1 : p0, v1 };
    });
    tl.fromTo(o, { t: 0 }, { t: 1, duration: d, ease: MOV.cambio, immediateRender: false, onUpdate: () => {
      const u = o.t;
      trazos.forEach((t, k) => {
        const z = t._d, Y = z.Y0 === z.Y1 ? z.Y1 : z.Y0.map((v, i) => lerp(v, z.Y1[i], u)), c = coords(Y);
        if (z.Y0 !== z.Y1) t.pts.forEach((p, i) => p.setAttribute('cy', r1(c[i].y)));
        if (z.v1 || u < 1) t.linea.setAttribute('d', dParcial(c, lerp(z.p0, z.p1, u)));
        ponerEt(k, { x: lerp(E0[k].x, E1[k].x, u), y: lerp(E0[k].y, E1[k].y, u) });
      });
    } }, at);
    tl.call(() => trazos.forEach((t, k) => { if (!s1.vis[k]) t.linea.setAttribute('d', ''); }), null, at + d);
  };

  const x = { libre: null };
  const inicial = () => ({ vis: series.map((_, k) => !esperan.has(k)), hasta: Math.max(0, Math.min(nP, Math.round(num(op('hasta'), nP)))), Y: series.map(s => s.Y) });
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = inicial();
      pintar(st);
      A.ocultarTrazo(ejeX); A.ocultarTrazo(ejeY);
      gsap.set([...finos, ...trazos.flatMap(t => [t.linea, ...t.pts, t.et].filter(Boolean))], { opacity: 0, scale: 1 });
      trazos.forEach(t => t.linea.setAttribute('d', ''));
    },
    /* los ejes se dibujan; cada serie a la vista traza su línea de punto en punto y su nombre llega al final */
    entrada(tl, at) {
      A.dibujar(ejeX, tl, at, .7); A.dibujar(ejeY, tl, at, .7);
      tl.fromTo(finos, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .3);
      const s = st, hasta = s.hasta;
      st = Object.assign({}, s, { vis: s.vis.map(() => false) });
      _aplicar({ entra: s.vis.map((v, k) => v ? k : -1).filter(k => k >= 0), hasta }, tl, at + .6);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _aplicar(e, tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _aplicar(nn, t, a)); },
    hasta(m, tl, at) { x.aplicar({ hasta: m }, tl, at); },
    estado: () => ({ visibles: st.vis.slice(), hasta: st.hasta })
  });
  return x;
});

/* ======================= I. campo de marcas ======================= */
/* Una marca por persona. Desde el 11 dic 2026 (GAP D de la Clase 2 de Estadística PUJ 2027-1) el campo tiene además
   posiciones dadas (data-posiciones), dos zonas a los lados de una línea (data-lados), los estados caer, ocultar,
   exponer, recinto, flecha y foco, y una versión 3D (data-3d, con Tres.escena) con la misma disposición: lo que se ve
   sale de unos números (px, py, vis, alt…) que mueven las tweens, y los dibuja el SVG o la escena 3D. */
const PLANO = new URLSearchParams(location.search).has('plano');
M.componente('.campo', fig => {
  const op = base(fig, 'campo');
  if (!op) return null;
  const quien = quienEs('campo', fig);
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- posiciones dadas y lados ---------- */
  const ladosN = String(op('lados') ?? '').trim().split(/[\s|]+/).filter(Boolean);
  const conLados = ladosN.length === 2;
  if (op('lados') != null && !conLados) avisar(`${quien}: data-lados lleva los nombres de las dos zonas («izquierda derecha»)`);
  const fijas = (() => {
    if (op('posiciones') == null) return null;
    const v = leer(op('posiciones'));
    const punto = p => Array.isArray(p) ? [Number(p[0]), Number(p[1])] : p && typeof p === 'object' ? [Number(p.x), Number(p.y)] : [NaN, NaN];
    const esLista = l => Array.isArray(l) && l.length > 0 && (Array.isArray(l[0]) ? typeof l[0][0] === 'number' : !!l[0] && typeof l[0] === 'object' && 'x' in l[0]);
    /* de cada zona: la clave con su nombre («izquierda») o «pos» y su nombre («posIzquierda») */
    const deLado = (o, l) => esLista(o[l]) ? o[l] : o['pos' + l[0].toUpperCase() + l.slice(1)];
    const out = [];
    const tandas = esLista(v) || !Array.isArray(v) ? [v] : v;
    tandas.forEach((t, ti) => {
      if (esLista(t)) t.forEach(p => { const [a, b] = punto(p); out.push({ u: a, v: b, lado: conLados ? (a < .5 ? 0 : 1) : -1, zona: false, tanda: ti }); });
      else if (t && typeof t === 'object' && conLados) ladosN.forEach((l, li) => { const L = deLado(t, l); if (esLista(L)) L.forEach(p => { const [a, b] = punto(p); out.push({ u: a, v: b, lado: li, zona: true, tanda: ti }); }); });
    });
    if (!out.length || out.some(p => !Number.isFinite(p.u) || !Number.isFinite(p.v))) {
      avisar(`${quien}: data-posiciones no tiene posiciones (pares [x, y] de 0 a 1; con data-lados, un objeto con una lista por zona; varias tandas, en una lista)`);
      return null;
    }
    out.nT = tandas.length;
    return out;
  })();

  let G = op('grupos') != null ? leer(op('grupos')) : null;
  if (typeof G === 'string') G = G.includes('|') ? G.split('|') : G.trim().split(/\s+/);
  const gval = Array.isArray(G) ? G.map(String) : null;
  const n = fijas ? fijas.length : gval ? gval.length : Math.round(num(op('n'), 100));
  if (!(n > 0)) { avisar(`${quien}: falta data-n, data-grupos o data-posiciones`); return null; }
  if (fijas && gval && gval.length !== n) avisar(`${quien}: data-grupos tiene ${gval.length} valores y data-posiciones, ${n}`);
  const gord = gval ? [...new Set(gval)] : [];
  const gi = gval ? gval.map(v => gord.indexOf(v)) : null;
  const nomG = {};
  { const v = leer(op('nombresGrupos'));
    if (v && typeof v === 'object') Object.assign(nomG, v);
    else if (typeof v === 'string') v.split('|').forEach(p => { const i = p.indexOf('='); if (i > 0) nomG[p.slice(0, i).trim()] = p.slice(i + 1).trim(); }); }
  const sp = num(op('separacion'), 32), rad = num(op('radio'), Math.round(sp * .32));
  const cols = Math.max(1, Math.round(num(op('columnas'), Math.ceil(Math.sqrt(n * 1.6)))));
  const semilla = num(op('semilla'), 1);
  const dispersa = String(op('forma') || '').trim() === 'dispersa';
  const rango = [...Array(n).keys()];

  /* selecciones: «muestra 30», «grupo P», «tanda 2», «lado izquierda», «1 5 9», «todas», «no»; y las que dependen del
     estado (solo en caer, ocultar, recinto y acercar): «encendidas» (o «muestra» a secas) y «resto» */
  const muestra = (k, extra) => {
    const rnd = azar(semilla * 7919 + 17 + extra), a = rango.slice();
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return new Set(a.slice(0, Math.min(n, k)));
  };
  const seleccion = v => {
    const s = String(v ?? '').trim();
    if (!s || /^(no|ninguna|nada)$/i.test(s)) return new Set();
    if (/^todas?$/i.test(s)) return new Set(rango);
    let m = s.match(/^muestra\s+(\d+)(?:\s+(\d+))?$/i);
    if (m) return muestra(+m[1], m[2] ? +m[2] : 0);
    m = s.match(/^grupos?\s+(.+)$/i);
    if (m) {
      if (!gval) { avisar(`${quien}: «${s}» necesita data-grupos`); return new Set(); }
      const vs = m[1].split(/[\s|]+/);
      return new Set(rango.filter(k => vs.includes(gval[k])));
    }
    m = s.match(/^tandas?\s+(.+)$/i);
    if (m) {
      if (!fijas) { avisar(`${quien}: «${s}» necesita data-posiciones con varias tandas`); return new Set(); }
      const vs = numeros(m[1]).map(v => Math.round(v) - 1);
      return new Set(rango.filter(k => vs.includes(fijas[k].tanda)));
    }
    m = s.match(/^lados?\s+(.+)$/i);
    if (m) {
      if (!fijas || !conLados) { avisar(`${quien}: «${s}» necesita data-lados y data-posiciones`); return new Set(); }
      const vs = m[1].split(/[\s|]+/).map(x => ladosN.indexOf(x));
      return new Set(rango.filter(k => vs.includes(fijas[k].lado)));
    }
    const l = numeros(s).map(v => Math.round(v) - 1).filter(k => k >= 0 && k < n);
    if (!l.length) avisar(`${quien}: selección «${s}» no válida (muestra N, grupo X, tanda N, lado X, números desde 1, todas o no)`);
    return new Set(l);
  };
  const VIVA = /^(encendidas|muestra|resto|poblaci[oó]n)$/i;
  const selViva = v => { const s = String(v ?? '').trim(); return VIVA.test(s) ? { viva: /^(resto|poblaci)/i.test(s) ? 'resto' : 'encendidas' } : seleccion(s); };
  const resolver = (sel, lit) => !sel ? new Set() : sel.viva === 'encendidas' ? new Set(lit) : sel.viva === 'resto' ? new Set(rango.filter(k => !lit.has(k))) : sel;

  const txtRec = op('recinto') != null ? String(op('recinto')).trim() : '', txtFle = op('flecha') != null ? String(op('flecha')).trim() : '';
  const CLAVES_E = ['encender', 'contrastar', 'separar', 'agrupar', 'rotulos', 'caer', 'ocultar', 'exponer', 'recinto', 'flecha', 'foco', 'acercar'];
  const normal = e => {
    const o = {};
    for (const k in e) {
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      const v = e[k];
      if (k === 'encender' || k === 'contrastar') o[k] = v instanceof Set ? v : seleccion(v);
      else if (k === 'caer' || k === 'ocultar') o[k] = v instanceof Set || (v && v.viva) ? v : selViva(v);
      else if (k === 'acercar') o[k] = v == null || /^(no|)$/i.test(String(v).trim()) ? null : v instanceof Set || v.viva ? v : selViva(v);
      else if (k === 'exponer') o[k] = Math.max(0, num(v, 2));
      else if (k === 'recinto') {
        /* «encendidas», «resto» o una selección, con «:texto» para su rótulo (sin él, las encendidas llevan data-recinto) */
        if (v && typeof v === 'object') { o[k] = v; continue; }
        const s = String(v ?? '').trim(), i = s.indexOf(':'), a = (i < 0 ? s : s.slice(0, i)).trim();
        if (!a || /^no$/i.test(a)) { o[k] = null; continue; }
        const sel = selViva(/^si$/i.test(a) ? 'encendidas' : a);
        o[k] = { sel, clave: a.toLowerCase(), txt: i >= 0 ? s.slice(i + 1).trim() : sel.viva === 'encendidas' ? txtRec : '' };
      }
      else if (k === 'foco') { const s = String(v ?? '').trim().toLowerCase(); o[k] = s === 'recinto' || s === 'flecha' ? s : ''; if (s && !o[k] && s !== 'no') avisar(`${quien}: foco=${s} no válido (recinto, flecha o no)`); }
      else o[k] = si(v, true);
    }
    if (o.separar && !gval) avisar(`${quien}: separar necesita data-grupos`);
    return o;
  };
  const estados = estadosDe(op).map(normal);
  /* data-inicio: un estado que ya está puesto cuando la figura entra («encender=muestra 15; agrupar=si; recinto=encendidas») */
  const inicio = op('inicio') != null && String(op('inicio')).trim() ? normal(cambios(String(op('inicio')))) : null;
  const todos = inicio ? [inicio, ...estados] : estados;
  const lit0 = op('encender') != null ? seleccion(op('encender')) : new Set();
  const usaAgr = todos.some(e => e.agrupar);
  const usaRot = !!gval && (todos.some(e => e.rotulos) || si(op('rotulos'), false));
  const usaRec = todos.some(e => e.recinto) || txtRec !== '', usaFle = todos.some(e => e.flecha) || txtFle !== '';
  const kmax = Math.max(lit0.size, ...todos.filter(e => e.encender).map(e => e.encender.size), 1);
  /* lo que cae en un estado empieza oculto (como lo que entra en la serie); data-ocultas suma lo que maneje el JS */
  const ocu0 = op('ocultas') != null ? seleccion(op('ocultas')) : new Set();
  { let lit = lit0; const visto = new Set(ocu0);
    estados.forEach(e => {
      if (e.encender) lit = e.encender;
      if (e.ocultar) resolver(e.ocultar, lit).forEach(k => visto.add(k));
      if (e.caer) resolver(e.caer, lit).forEach(k => { if (!visto.has(k)) { visto.add(k); ocu0.add(k); } });
    }); }

  /* ---------- la geometría: cuadrícula (o dispersa, o las posiciones dadas), bloques por grupo y el lado de la muestra ---------- */
  const letraR = Math.max(LETRA_MIN, num(op('letra'), 30));
  const borde = conLados ? 18 : 0;                                    /* la superficie sobresale de las zonas */
  const MG = Math.max(rad + 4, 8) + borde, top = MG + (usaRot || usaRec ? letraR + 22 : 0);
  const filas = Math.ceil(n / cols);
  const medio = conLados ? Math.max(2 * rad + 8, 28) : 0;             /* el paso de la línea entre las dos zonas */
  const fw = fijas ? num(op('ancho'), conLados ? 960 : 720) : cols * sp;
  const fh0 = fijas ? num(op('alto'), conLados ? Math.round((fw - medio) / 2) : Math.round(fw * .6)) : filas * sp;
  const nG = Math.max(1, gord.length), hueco = 2 * sp;
  const gc = Math.max(1, Math.floor((fw - (nG - 1) * hueco) / (nG * sp)));
  const tam = gord.map((_, g) => gi.filter(v => v === g).length);
  const fh = Math.max(fh0, gval ? Math.max(...tam.map(t => Math.ceil(t / gc))) * sp : 0);
  const pc = Math.max(1, Math.ceil(Math.sqrt(kmax * 1.2))), pf = Math.ceil(kmax / pc);
  const pasoP = usaFle && txtFle ? Math.max(3 * sp, ancho(M.t(txtFle), SANS(letraR, 600)) + 2 * rad + 44) : 3 * sp;
  const panelX = MG + fw + pasoP;
  const W = MG + fw + (usaAgr ? pasoP + pc * sp : 0) + MG, H = top + fh + MG;
  const zw = (fw - medio) / 2;
  const basePos = (() => {
    if (fijas) return fijas.map(p => {
      const x0 = p.zona ? MG + p.lado * (zw + medio) : MG, w = p.zona ? zw : fw;
      return { x: x0 + rad + lim(p.u) * (w - 2 * rad), y: top + rad + lim(p.v) * (fh0 - 2 * rad) };
    });
    if (!dispersa) return rango.map(k => ({ x: MG + (k % cols) * sp + sp / 2, y: top + Math.floor(k / cols) * sp + sp / 2 }));
    /* dispersa: dardos al azar con semilla y una distancia mínima (no se tocan); si no caben, la cuadrícula con temblor */
    const rnd = azar(semilla), out = [], dmin = sp * .78, d2 = dmin * dmin;
    for (let k = 0, intentos = 0; k < n && intentos < n * 400; intentos++) {
      const p = { x: MG + rad + rnd() * (fw - 2 * rad), y: top + rad + rnd() * (fh0 - 2 * rad) };
      if (out.every(q => (q.x - p.x) ** 2 + (q.y - p.y) ** 2 >= d2)) { out.push(p); k++; }
    }
    if (out.length === n) return out;
    return rango.map(k => ({ x: MG + (k % cols) * sp + sp / 2 + (rnd() - .5) * sp * .4, y: top + Math.floor(k / cols) * sp + sp / 2 + (rnd() - .5) * sp * .4 }));
  })();
  const bloqueX = g => MG + g * (gc * sp + hueco);
  const sepPos = gval ? (() => { const cuenta = gord.map(() => 0); return rango.map(k => { const g = gi[k], j = cuenta[g]++; return { x: bloqueX(g) + (j % gc) * sp + sp / 2, y: top + Math.floor(j / gc) * sp + sp / 2 }; }); })() : basePos;
  const panelPos = r => ({ x: panelX + (r % pc) * sp + sp / 2, y: top + (fh - pf * sp) / 2 + Math.floor(r / pc) * sp + sp / 2 });
  const tono = String(op('color') || 'tinta').trim();
  const clasesM = k => `marca m${k + 1}${gval ? ' g-' + nombreClase(gval[k]) : ''}${fijas && fijas.nT > 1 ? ' t-' + (fijas[k].tanda + 1) : ''}${fijas && fijas[k].lado >= 0 ? ' l-' + nombreClase(ladosN[fijas[k].lado]) : ''}`;
  const rotG = usaRot ? gord.map((v, g) => ({ x: bloqueX(g), y: top - 22, txt: `${M.t(nomG[v] ?? v)} · ${entero(tam[g])}`, cls: `rotulo-grupo inicio g-${nombreClase(v)}` })) : [];

  /* ---------- los números que se ven (los mueven las tweens; los dibuja el SVG o la escena 3D) ---------- */
  const px = new Float32Array(n), py = new Float32Array(n);          /* dónde está cada marca */
  const vis = new Float32Array(n), alt = new Float32Array(n);        /* cuánto se ve (0 a 1) y a qué altura va cayendo (1 a 0) */
  const hue = new Float32Array(n);                                    /* el hueco que deja al agruparse */
  const R = { x: 0, y: 0, w: 0, h: 0, a: 0, f: 0, txt: '', ta: 0 };   /* el recinto, su rótulo y su foco */
  const F = { x0: 0, x1: 0, y: 0, a: 0, f: 0 };                       /* la flecha y su foco */
  const C = { a: null, b: null, t: 1, rot: 0 };                       /* los tonos (de a hacia b) y los rótulos de grupo */
  let rev = 0;
  let st = {};
  const posiciones = s => {
    const rango_lit = [...s.lit].sort((a, b) => a - b), rk = new Map(rango_lit.map((k, r) => [k, r]));
    return rango.map(k => s.agr && rk.has(k) ? panelPos(rk.get(k)) : s.sep ? sepPos[k] : basePos[k]);
  };
  /* el tono de cada marca: 0 base, 1 encendida, 2 contraste; +3 si baja al 60 % (hay encendidas y no es una de ellas) */
  const tonos = s => { const hay = s.lit.size + s.con.size > 0; return Uint8Array.from(rango, k => s.lit.has(k) ? 1 : s.con.has(k) ? 2 : hay ? 3 : 0); };
  const caja = (ks, P) => {
    if (!ks.length) return null;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    ks.forEach(k => { x0 = Math.min(x0, P[k].x); y0 = Math.min(y0, P[k].y); x1 = Math.max(x1, P[k].x); y1 = Math.max(y1, P[k].y); });
    const m = rad + 12;
    return { x: x0 - m, y: y0 - m, w: x1 - x0 + 2 * m, h: y1 - y0 + 2 * m };
  };
  const cajaRec = (s, P) => s.rec ? caja([...resolver(s.rec.sel, s.lit)].filter(k => !(s.rec.sel.viva === 'resto' && s.agr && s.lit.has(k))), P) : null;
  /* la flecha va de la muestra agrupada a la nube, por el paso que las separa */
  const flechaDe = (s, P) => {
    if (!s.fle || !s.agr || !s.lit.size) return null;
    const b = caja([...s.lit], P);
    return { x0: b.x - 10, x1: MG + fw + 10, y: b.y + b.h / 2 };
  };
  /* la caída: suelta, toca y da dos rebotes cortos */
  const caida = u => u <= 0 ? 1 : u < .62 ? 1 - (u / .62) ** 2 : u < .86 ? .07 * 4 * ((u - .62) / .24) * (1 - (u - .62) / .24) : u < 1 ? .02 * 4 * ((u - .86) / .14) * (1 - (u - .86) / .14) : 0;

  /* ---------- quién dibuja: la escena 3D (data-3d) o el SVG, que también es su respaldo ---------- */
  const quiere3d = op('3d') != null && si(op('3d'), true);
  let V = null;
  if (quiere3d && !PLANO && window.Tres && window.Tres.soporta()) {
    try { V = vista3D(); }
    catch (err) { console.warn('campo: sin 3D, va la versión SVG.', err); fig.querySelectorAll(':scope > canvas, :scope > svg.rotulos').forEach(e => e.remove()); fig.classList.remove('tres', 'd-campo3d'); fig.removeAttribute('data-interactivo'); fig.style.aspectRatio = ''; V = null; }
  }
  if (!V) V = vistaSVG();
  if (quiere3d && !V.esc) fig.classList.add('plano');

  function vistaSVG() {
    const svg = lienzoSVG(fig, W, H, 'd-campo');
    if (tono !== 'tinta') svg.classList.add('marcas-' + nombreClase(tono));
    const raiz = M.svg('g', { class: 'd-raiz' }, svg);
    if (conLados) {
      M.svg('rect', { class: 'superficie', x: r1(MG - borde), y: r1(top - borde), width: r1(fw + 2 * borde), height: r1(fh0 + 2 * borde), rx: 10 }, raiz);
      M.svg('line', { class: 'linea-lados', x1: r1(MG + fw / 2), x2: r1(MG + fw / 2), y1: r1(top), y2: r1(top + fh0) }, raiz);
    }
    const huecos = usaAgr ? (() => { const g = M.svg('g', { class: 'huecos' }, raiz); return basePos.map(p => M.svg('circle', { class: 'hueco', r: rad, cx: r1(p.x), cy: r1(p.y) }, g)); })() : [];
    const gM = M.svg('g', { class: 'marcas' }, raiz);
    const marcasEl = rango.map(k => M.svg('circle', { class: clasesM(k), r: rad, cx: 0, cy: 0 }, gM));
    const rotulos = rotG.map(r => texto(raiz, r.x, r.y, r.txt, r.cls));
    let rec = null, recT = null, fle = null, fleL = null, fleP = null;
    if (usaRec) {
      rec = M.svg('rect', { class: 'recinto-campo', rx: 16 }, raiz);
      recT = texto(raiz, 0, 0, '', 'rotulo-recinto');
      recT.style.fontSize = letraR + 'px';
    }
    if (usaFle) {
      fle = M.svg('g', { class: 'flecha-campo' }, raiz);
      fleL = M.svg('path', { class: 'linea-flecha' }, fle);
      fleP = M.svg('path', { class: 'punta' }, fle);
      if (txtFle) { const t = texto(fle, 0, 0, M.t(txtFle), 'rotulo-flecha'); t.style.fontSize = letraR + 'px'; }
    }
    const CAE = Math.min(120, fh0 * .3);
    let txtPuesto = null;
    return {
      svg,
      marca(k) { const m = marcasEl[k]; m.setAttribute('cx', r1(px[k])); m.setAttribute('cy', r1(py[k] - alt[k] * CAE)); opac(m, vis[k]); },
      hueco(k) { if (huecos[k]) opac(huecos[k], hue[k]); },
      tonos(s) {
        marcasEl.forEach((m, k) => { m.classList.toggle('encendida', s.lit.has(k)); m.classList.toggle('contraste', !s.lit.has(k) && s.con.has(k)); });
        svg.classList.toggle('hay-encendidas', s.lit.size + s.con.size > 0);
      },
      rotulos() { rotulos.forEach(t => opac(t, C.rot)); },
      recinto() {
        if (!rec) return;
        rec.setAttribute('x', r1(R.x)); rec.setAttribute('y', r1(R.y)); rec.setAttribute('width', r1(Math.max(0, R.w))); rec.setAttribute('height', r1(Math.max(0, R.h)));
        opac(rec, R.a); rec.classList.toggle('en-foco', R.f > .5);
        if (R.txt !== txtPuesto) { recT.textContent = R.txt ? M.t(R.txt) : ''; txtPuesto = R.txt; }
        recT.setAttribute('x', r1(R.x + R.w / 2)); recT.setAttribute('y', r1(R.y - letraR * .62));
        opac(recT, R.a * R.ta); recT.classList.toggle('en-foco', R.f > .5);
      },
      flecha() {
        if (!fle) return;
        const d = F.x1 < F.x0 ? -1 : 1, p = 18;
        fleL.setAttribute('d', `M${r1(F.x0)} ${r1(F.y)}L${r1(F.x1 - d * p * .8)} ${r1(F.y)}`);
        fleP.setAttribute('d', `M${r1(F.x1)} ${r1(F.y)}L${r1(F.x1 - d * p)} ${r1(F.y - p * .55)}L${r1(F.x1 - d * p)} ${r1(F.y + p * .55)}Z`);
        const t = fle.querySelector('text');
        if (t) { t.setAttribute('x', r1((F.x0 + F.x1) / 2)); t.setAttribute('y', r1(F.y - letraR * .85)); }
        opac(fle, F.a); fle.classList.toggle('en-foco', F.f > .5);
      },
      cerca() {},
      reiniciar() {},
      entrada() {},
      paso: fn => (tl, at) => fn(tl, at),
      detener() { revisarLetra(fig, svg, quien); }
    };
  }

  /* la escena 3D: las mismas posiciones sobre un piso inclinado hacia la cámara; esferas con la luz de estudio */
  function vista3D() {
    const T = window.Tres, { THREE } = T;
    const inc = lim(num(op('inclinacion'), 55), 20, 90) * Math.PI / 180;
    const u = 12 / W, Wu = 12, Hu = H * u, r3 = rad * u, ALTO = Math.max(1.6, Hu * .45);
    const esc = T.escena(fig, { margen: .3 });
    fig.classList.add('d-campo3d');
    /* la caja que encuadra la vista: el piso inclinado se ve más ancho cerca de la cámara */
    const alto = Hu * Math.sin(inc) + 4 * r3 + .3;
    const asp = (fig.offsetWidth && fig.offsetHeight) ? fig.offsetWidth / fig.offsetHeight : (Wu * 1.1 + .6) / (alto + .6);
    const tg = Math.tan(14 * Math.PI / 180), zc = Hu / 2 * Math.cos(inc) + r3;
    let anchoC = Wu;
    for (let i = 0; i < 3; i++) { const d = Math.max((alto / 2 + .3) / tg, (anchoC / 2 + .3) / (tg * asp)); anchoC = Wu * d / Math.max(1, d - zc) + .25; }
    if (!fig.closest('.escenario')) {
      fig.style.aspectRatio = `${r1((anchoC + .6) * 100)} / ${r1((alto + .6) * 100)}`;
      if (!fig.style.width) fig.style.width = `var(--ancho, ${Math.round(Math.min(W, 1640))}px)`;
    }
    const dentro = new THREE.Group();
    dentro.rotation.x = inc;
    dentro.updateMatrix();
    esc.grupo.add(dentro);
    const en3 = (x, y, h = 0) => new THREE.Vector3((x - W / 2) * u, h, (y - H / 2) * u);
    const P = {}, tabla = [0, 1, 2, 3].map(() => new THREE.Color());
    const plano = (geo, mat) => { const m = new THREE.Mesh(geo, mat); dentro.add(m); return m; };
    const basico = () => new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });

    /* el piso: con data-lados, una superficie con su línea; si no, solo recoge las sombras */
    let losa = null, linea = null;
    if (conLados) {
      losa = plano(new THREE.BoxGeometry((fw + 2 * borde) * u, .14, (fh0 + 2 * borde) * u), new THREE.MeshStandardMaterial({ roughness: .92, metalness: 0 }));
      losa.position.copy(en3(MG + fw / 2, top + fh0 / 2, -.07));
      losa.receiveShadow = true; losa.castShadow = true;
      linea = plano(new THREE.BoxGeometry(Math.max(.035, 4 * u), .012, fh0 * u), new THREE.MeshBasicMaterial({ toneMapped: false }));
      linea.position.copy(en3(MG + fw / 2, top + fh0 / 2, .008));
    }
    const piso = plano(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .16 }));
    piso.rotation.x = -Math.PI / 2; piso.position.y = conLados ? -.14 : 0; piso.receiveShadow = true;

    /* las esferas: una malla con instancias (una llamada de dibujo) */
    const bolas = new THREE.InstancedMesh(new THREE.SphereGeometry(1, n > 300 ? 18 : 24, n > 300 ? 12 : 16), new THREE.MeshStandardMaterial({ roughness: .42, metalness: 0 }), n);
    bolas.castShadow = true; bolas.receiveShadow = true; bolas.frustumCulled = false;
    bolas.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    dentro.add(bolas);
    const m4 = new THREE.Matrix4(), col = new THREE.Color(), cb = new THREE.Color();
    rango.forEach(k => { m4.makeScale(r3, r3, r3); m4.setPosition((basePos[k].x - W / 2) * u, r3, (basePos[k].y - H / 2) * u); bolas.setMatrixAt(k, m4); bolas.setColorAt(k, col.set(0x888888)); });
    /* los huecos que deja la muestra: aros planos sobre el piso */
    let aros = null;
    if (usaAgr) {
      const g = new THREE.RingGeometry(r3 * .8, r3, 28);
      g.rotateX(-Math.PI / 2);
      aros = new THREE.InstancedMesh(g, basico(), n);
      aros.frustumCulled = false;
      rango.forEach(k => { m4.makeScale(1, 1, 1); m4.setPosition((basePos[k].x - W / 2) * u, .012, (basePos[k].y - H / 2) * u); aros.setMatrixAt(k, m4); });
      dentro.add(aros);
    }
    /* el recinto (cuatro lados y cuatro esquinas, sobre el piso) y la flecha */
    const g3 = Math.max(.035, 4 * u), rc = 16 * u;
    let rec = null, fle = null;
    if (usaRec) {
      const mat = basico();
      const lado = () => plano(new THREE.BoxGeometry(1, .01, 1), mat);
      const esq = k => { const g = new THREE.RingGeometry(rc - g3, rc, 10, 1, k * Math.PI / 2, Math.PI / 2); g.rotateX(-Math.PI / 2); return plano(g, mat); };
      rec = { mat, lados: [lado(), lado(), lado(), lado()], esq: [esq(0), esq(1), esq(2), esq(3)], rot: esc.rotulo('', 'rotulo-recinto', [0, 0, 0], () => R.a * R.ta), txt: null };
      rec.rot.e.style.fontSize = letraR + 'px';
    }
    if (usaFle) {
      const mat = basico(), tri = new THREE.Shape();
      tri.moveTo(0, 0); tri.lineTo(1, .55); tri.lineTo(1, -.55); tri.closePath();
      const gp = new THREE.ShapeGeometry(tri);
      gp.rotateX(-Math.PI / 2);
      fle = { mat, asta: plano(new THREE.BoxGeometry(1, .01, 1), mat), punta: plano(gp, mat), rot: txtFle ? esc.rotulo(M.t(txtFle), 'rotulo-flecha', [0, 0, 0], () => F.a) : null };
      if (fle.rot) fle.rot.e.style.fontSize = letraR + 'px';
    }
    const rotulos = rotG.map(r => esc.rotulo(r.txt, r.cls, en3(r.x, r.y, .05).applyMatrix4(dentro.matrix), () => C.rot));
    const aGrupo = (v, x, y, h) => v.set((x - W / 2) * u, h, (y - H / 2) * u).applyMatrix4(dentro.matrix);

    /* el acercamiento sigue el centro de lo que se nombra (acercar=<sel>) */
    const mira = new THREE.Vector3(), cerca = { x: W / 2, y: H / 2 };
    let hecha = -1;
    esc.figura({
      caja: { x: 0, y: 0, ancho: anchoC, alto },
      foco: () => ({ mira: aGrupo(mira, cerca.x, cerca.y, r3), nitido: mira }),
      sombra: { objetivo: [0, 0, 0] },
      pintar() {
        ['fondo', 'tinta', 'tinta-2', 'linea', 'principal', 'secundario'].forEach(c => { P[c] = esc.color(c); });
        const b = tono === 'tenue' ? P['tinta-2'] : tono === 'linea' ? P.linea : P.tinta;
        tabla[0].copy(b); tabla[1].copy(P.principal); tabla[2].copy(P.secundario); tabla[3].copy(b).lerp(P.fondo, M.lectura ? 0 : .4);   /* en la lectura nada queda atenuado */
        if (losa) { losa.material.color.copy(P.fondo).lerp(P.tinta, esc.oscuro() ? .16 : .07); linea.material.color.copy(P.tinta); }
        if (aros) aros.material.color.copy(P['tinta-2']);
        hecha = -1;
      },
      actualizar() {
        if (hecha === rev) return false;
        hecha = rev;
        const a = C.a, b = C.b;
        for (let k = 0; k < n; k++) {
          const v = vis[k], s = v <= 0 ? 1e-4 : r3 * (v >= 1 ? 1 : 1 - (1 - v) * (1 - v));
          m4.makeScale(s, s, s);
          m4.setPosition((px[k] - W / 2) * u, r3 + alt[k] * ALTO, (py[k] - H / 2) * u);
          bolas.setMatrixAt(k, m4);
          col.copy(tabla[b ? b[k] : 0]);
          if (a && C.t < 1) col.copy(cb.copy(tabla[a[k]])).lerp(tabla[b[k]], C.t);
          bolas.setColorAt(k, col);
          if (aros) { const h = hue[k] <= 0 ? 1e-4 : hue[k]; m4.makeScale(h, 1, h); m4.setPosition((basePos[k].x - W / 2) * u, .012, (basePos[k].y - H / 2) * u); aros.setMatrixAt(k, m4); }
        }
        bolas.instanceMatrix.needsUpdate = true;
        if (bolas.instanceColor) bolas.instanceColor.needsUpdate = true;
        if (aros) aros.instanceMatrix.needsUpdate = true;
        if (rec) {
          const ve = R.a > .003 && R.w > 0, x0 = R.x, x1 = R.x + R.w, y0 = R.y, y1 = R.y + R.h, c = 16;
          rec.mat.opacity = R.a; rec.mat.color.copy(P['tinta-2']).lerp(P.principal, R.f);
          const pon = (m, xa, ya, xb, yb) => { m.visible = ve; m.scale.set(Math.max(1e-4, Math.abs(xb - xa) * u || g3), 1, Math.max(1e-4, Math.abs(yb - ya) * u || g3)); m.position.set(((xa + xb) / 2 - W / 2) * u, .014, ((ya + yb) / 2 - H / 2) * u); };
          const gp = g3 / u / 2;                                       /* medio grosor, en px del dibujo */
          pon(rec.lados[0], x0 + c, y0 + gp, x1 - c, y0 + gp); pon(rec.lados[1], x0 + c, y1 - gp, x1 - c, y1 - gp);
          pon(rec.lados[2], x0 + gp, y0 + c, x0 + gp, y1 - c); pon(rec.lados[3], x1 - gp, y0 + c, x1 - gp, y1 - c);
          /* las esquinas: el aro va de 0 a 90° desde +x hacia −z (arriba en el dibujo), y gira de a 90° */
          [[x1 - c, y0 + c], [x0 + c, y0 + c], [x0 + c, y1 - c], [x1 - c, y1 - c]].forEach((q, i) => { const m = rec.esq[i]; m.visible = ve; m.position.set((q[0] - W / 2) * u, .014, (q[1] - H / 2) * u); });
          if (R.txt !== rec.txt) { rec.rot.e.textContent = R.txt ? M.t(R.txt) : ''; rec.txt = R.txt; }
          aGrupo(rec.rot.p, R.x + R.w / 2, R.y - letraR * .62, .05);
          rec.rot.e.classList.toggle('en-foco', R.f > .5);
        }
        if (fle) {
          const ve = F.a > .003, d = F.x1 < F.x0 ? -1 : 1, p = 18;
          fle.mat.opacity = F.a; fle.mat.color.copy(P['tinta-2']).lerp(P.principal, F.f);
          fle.asta.visible = fle.punta.visible = ve;
          const xa = F.x0, xb = F.x1 - d * p * .8;
          fle.asta.scale.set(Math.max(1e-4, Math.abs(xb - xa) * u), 1, g3); fle.asta.position.set(((xa + xb) / 2 - W / 2) * u, .014, (F.y - H / 2) * u);
          fle.punta.scale.set(-d * p * u, 1, p * u); fle.punta.position.set((F.x1 - W / 2) * u, .015, (F.y - H / 2) * u);
          if (fle.rot) { aGrupo(fle.rot.p, (F.x0 + F.x1) / 2, F.y - letraR * .85, .05); fle.rot.e.classList.toggle('en-foco', F.f > .5); }
        }
        return false;
      },
      firma: () => rev
    });
    let vivo = false;
    if (window.ResizeObserver) new ResizeObserver(() => { if (vivo || M.lectura) esc.activar(); }).observe(fig);
    const nada = () => {};
    return {
      esc, svg: fig.querySelector(':scope > svg.rotulos'),
      marca: nada, hueco: nada, tonos: nada, rotulos: nada, recinto: nada, flecha: nada,
      cerca(tl, at, ks, P1) {
        if (ks) { const b = caja(ks, P1); if (b) tl.set(cerca, { x: b.x + b.w / 2, y: b.y + b.h / 2 }, at); }
        tl.to(esc.vista, { zoom: ks ? 1 : 0, duration: 1.4, ease: 'power2.inOut' }, at);
      },
      reiniciar() { cerca.x = W / 2; cerca.y = H / 2; esc.reiniciar(); },
      entrada(tl, at) { esc.entrada(tl, at); vivo = true; esc.activar(); },
      paso: fn => (tl, at) => esc.paso(sub => fn(sub, 0))(tl, at),
      detener() { vivo = false; esc.pausar(); revisarLetra(fig, this.svg, quien); }
    };
  }

  /* ---------- el estado ---------- */
  const huecoVisible = (s, k) => s.agr && s.lit.has(k) ? 1 : 0;
  const rotVisible = s => s.rot && s.sep ? 1 : 0;
  /* una tween sobre un número de 0 a 1 que escribe los números de la figura; al dibujar, la vista toma lo que cambió */
  const mover = (tl, at, dur, ease, fn) => { const o = { t: 0 }; tl.fromTo(o, { t: 0 }, { t: 1, duration: dur, ease, immediateRender: false, onUpdate: () => { fn(o.t); rev++; } }, at); };
  const _aplicar = (e, tl, at) => {
    const s0 = st, lit = e.encender || s0.lit;
    const s1 = {
      lit, con: e.contrastar || s0.con,
      sep: e.separar != null ? e.separar : s0.sep, agr: e.agrupar != null ? e.agrupar : s0.agr, rot: e.rotulos != null ? e.rotulos : s0.rot,
      ocu: s0.ocu, rec: e.recinto !== undefined ? e.recinto : s0.rec, fle: e.flecha != null ? e.flecha : s0.fle,
      foco: e.foco != null ? e.foco : s0.foco
    };
    /* quién se oculta y quién cae (solo lo que estaba oculto); con exponer, lo que cayó se vuelve a ocultar */
    const seVan = e.ocultar ? [...resolver(e.ocultar, lit)].filter(k => !s0.ocu.has(k)) : [];
    const ocuM = new Set(s0.ocu);
    seVan.forEach(k => ocuM.add(k));
    const caen = e.caer ? [...resolver(e.caer, lit)].filter(k => ocuM.has(k)) : [];
    caen.forEach(k => ocuM.delete(k));
    const expone = e.exponer != null && caen.length > 0;
    if (expone) caen.forEach(k => ocuM.add(k));
    if (seVan.length || caen.length) s1.ocu = ocuM;
    st = s1;
    const P0 = posiciones(s0), P1 = posiciones(s1);
    const mueven = rango.filter(k => P0[k].x !== P1[k].x || P0[k].y !== P1[k].y);
    const colores = s1.lit !== s0.lit || s1.con !== s0.con;
    tl.call(V.tonos, [s1], at);
    if (colores) { const a = tonos(s0), b = tonos(s1); mover(tl, at, .45, 'none', t => { C.a = a; C.b = b; C.t = t; }); }
    if (seVan.length) mover(tl, at, .35, 'power1.in', t => seVan.forEach(k => { vis[k] = 1 - t; V.marca(k); }));
    let fin = at;
    if (caen.length) {
      const t0 = at + (seVan.length ? .25 : 0), dC = .62, sg = Math.min(.03, .7 / caen.length), dur = dC + sg * (caen.length - 1);
      mover(tl, t0, dur, 'none', t => caen.forEach((k, j) => { const w = lim((t * dur - j * sg) / dC); vis[k] = lim(w * 6); alt[k] = caida(w); V.marca(k); }));
      fin = t0 + dur;
      if (expone) mover(tl, fin + e.exponer, .35, 'power1.in', t => caen.forEach(k => { vis[k] = 1 - t; V.marca(k); }));
    }
    const t1 = at + (colores && mueven.length ? .45 : 0);
    if (mueven.length) mover(tl, t1, 1, MOV.cambio, t => mueven.forEach(k => { px[k] = lerp(P0[k].x, P1[k].x, t); py[k] = lerp(P0[k].y, P1[k].y, t); V.marca(k); }));
    { const ks = rango.filter(k => huecoVisible(s0, k) !== huecoVisible(s1, k));
      if (ks.length) { const sube = ks.some(k => huecoVisible(s1, k)); mover(tl, sube ? t1 + .3 : at, .4, 'none', t => ks.forEach(k => { hue[k] = lerp(huecoVisible(s0, k), huecoVisible(s1, k), t); V.hueco(k); })); } }
    const r0 = rotVisible(s0), r1v = rotVisible(s1);
    if (r0 !== r1v && rotG.length) mover(tl, r1v ? t1 + .7 : at, .4, 'none', t => { C.rot = lerp(r0, r1v, t); V.rotulos(); });
    /* el recinto: aparece, pasa de un grupo a otro (o lo sigue si se mueve) o se va; su rótulo cambia a mitad de camino */
    { const b0 = cajaRec(s0, P0), b1 = cajaRec(s1, P1), x0 = s0.rec && b0 ? s0.rec.txt : '', x1 = s1.rec && b1 ? s1.rec.txt : '';
      if (s1.rec && !b1) avisar(`${quien}: recinto=${s1.rec.clave} no tiene marcas que rodear`);
      const igual = !!b0 === !!b1 && (!b0 || (b0.x === b1.x && b0.y === b1.y && b0.w === b1.w && b0.h === b1.h)) && x0 === x1;
      if (!igual) {
        const d = b0 && b1 ? (mueven.length ? 1 : .7) : .5, cuando = b0 && b1 ? t1 : b1 ? t1 + (mueven.length ? 1 : 0) : at;
        mover(tl, cuando, d, b0 && b1 ? MOV.cambio : 'none', t => {
          const a = b0 || b1, b = b1 || b0;
          R.x = lerp(a.x, b.x, t); R.y = lerp(a.y, b.y, t); R.w = lerp(a.w, b.w, t); R.h = lerp(a.h, b.h, t);
          R.a = b0 && b1 ? 1 : b1 ? t : 1 - t;
          if (x0 === x1) { R.txt = x1; R.ta = x1 ? 1 : 0; }
          else if (t < .5) { R.txt = x0; R.ta = x0 ? 1 - 2 * t : 0; }
          else { R.txt = x1; R.ta = x1 ? 2 * t - 1 : 0; }
          V.recinto();
        });
        fin = Math.max(fin, cuando + d);
      } }
    { const f0 = flechaDe(s0, P0), f1 = flechaDe(s1, P1);
      if (s1.fle && !f1) avisar(`${quien}: flecha=si necesita la muestra agrupada (encender=… y agrupar=si)`);
      if (!!f0 !== !!f1 || (f0 && (f0.x0 !== f1.x0 || f0.y !== f1.y))) {
        const cuando = f1 ? t1 + (mueven.length ? 1 : 0) : at;
        mover(tl, cuando, .5, 'none', t => { const a = f0 || f1, b = f1 || f0; F.x0 = lerp(a.x0, b.x0, t); F.x1 = lerp(a.x1, b.x1, t); F.y = lerp(a.y, b.y, t); F.a = f0 && f1 ? 1 : f1 ? t : 1 - t; V.flecha(); });
      } }
    if (s1.foco !== s0.foco) { const a = [s0.foco === 'recinto' ? 1 : 0, s0.foco === 'flecha' ? 1 : 0], b = [s1.foco === 'recinto' ? 1 : 0, s1.foco === 'flecha' ? 1 : 0];
      mover(tl, at, .45, 'none', t => { R.f = lerp(a[0], b[0], t); F.f = lerp(a[1], b[1], t); V.recinto(); V.flecha(); }); }
    if (e.acercar !== undefined) V.cerca(tl, at, e.acercar ? [...resolver(e.acercar, lit)] : null, P1);
  };

  const x = { libre: null }, ini = { ra: 0, fa: 0, hue: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = { lit: lit0, con: new Set(), sep: false, agr: false, rot: si(op('rotulos'), false), ocu: ocu0, rec: null, fle: false, foco: '' };
      const P = posiciones(st);
      rango.forEach(k => { px[k] = P[k].x; py[k] = P[k].y; vis[k] = 0; alt[k] = 0; hue[k] = 0; });
      Object.assign(R, { x: 0, y: 0, w: 0, h: 0, a: 0, f: 0, txt: '', ta: 0 });
      Object.assign(F, { x0: 0, x1: 0, y: 0, a: 0, f: 0 });
      Object.assign(C, { a: null, b: tonos(st), t: 1, rot: 0 });
      V.reiniciar();
      /* el estado de inicio se pone de una; lo que trae a la vista (huecos, recinto, flecha) entra con la figura */
      if (inicio) { const t = gsap.timeline({ paused: true }); _aplicar(inicio, t, 0); t.progress(1); t.kill(); }
      ini.ra = R.a; ini.fa = F.a; ini.hue = inicio ? Float32Array.from(hue) : null;
      R.a = 0; F.a = 0; hue.fill(0); vis.fill(0); alt.fill(0);
      Object.assign(C, { a: null, b: tonos(st), t: 1, rot: 0 });
      rango.forEach(k => { V.marca(k); V.hueco(k); });
      V.tonos(st); V.rotulos(); V.recinto(); V.flecha();
      rev++;
    },
    /* las marcas aparecen en cascada rápida (en orden de la base), en un segundo; las que caen en un estado esperan */
    entrada(tl, at) {
      const ks = rango.filter(k => !st.ocu.has(k));
      if (ks.length) {
        const sg = Math.min(.02, .9 / n), dur = .3 + sg * (ks.length - 1);
        mover(tl, at, dur, 'none', t => ks.forEach((k, j) => { const w = lim((t * dur - j * sg) / .3); vis[k] = 1 - (1 - w) * (1 - w); V.marca(k); }));
      }
      if (ini.hue || ini.ra || ini.fa) { const h = ini.hue, ra = ini.ra, fa = ini.fa; mover(tl, at + .5, .4, 'none', t => { if (h) rango.forEach(k => { if (h[k]) { hue[k] = h[k] * t; V.hueco(k); } }); R.a = ra * t; F.a = fa * t; V.recinto(); V.flecha(); }); }
      if (rotG.length && rotVisible(st)) mover(tl, at + .6, .4, 'none', t => { C.rot = t; V.rotulos(); });
      V.entrada(tl, at);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => V.paso((t, a) => _aplicar(e, t, a))(tl, at)),
    detener() { V.detener(); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _aplicar(nn, t, a)); },
    encender(sel, tl, at) { x.aplicar({ encender: sel }, tl, at); },
    estado: () => ({ encendidas: [...st.lit].map(k => k + 1), separadas: st.sep, agrupadas: st.agr, ocultas: st.ocu.size,
      recinto: st.rec ? st.rec.clave : null, flecha: !!st.fle, foco: st.foco || null, en3d: !!V.esc }),
    /* para armar una figura al lado con la misma disposición: el tamaño del dibujo y dónde queda cada marca */
    medidas: () => ({ ancho: W, alto: H, radio: rad, campo: { x: MG, y: top, ancho: fw, alto: fh0 }, posiciones: basePos.map(p => [r1(p.x), r1(p.y)]) })
  });
  return x;
});

/* ======================= J. curva de distribución con áreas ======================= */
/* figure.curva (o svg.curva dentro de un svg.diagrama). No se registra como «.curva» a secas: hay figuras de clase con
   <path class="curva">. La probabilidad es un área (STYLE.md §4): el objeto calcula cada área desde los datos de la
   curva, así las cifras salen de la figura y no se escriben a mano. */
const ERF = x => {                                  /* Abramowitz y Stegun 7.1.26 (error < 1,5·10⁻⁷) */
  const s = x < 0 ? -1 : 1, a = Math.abs(x), t = 1 / (1 + .3275911 * a);
  return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-a * a));
};
const SERIF = px => `italic 400 ${px}px "Source Serif 4", Georgia, serif`;
M.componente('figure.curva, svg.curva', fig => {
  const op = base(fig, 'curva');
  if (!op) return null;
  const quien = quienEs('curva', fig);
  const PCT = M.idioma === 'en' ? '%' : ' %';
  const NaNs = v => Number.isNaN(v);

  /* ---------- las curvas: «h0=DATOS.valorp.h0; h1=normal 0,5 0,056» ---------- */
  const NORMAL = /^normal\s+(\S+)\s+(\S+)$/i;
  const entradas = (() => {
    const v = op('curvas');
    if (v == null) return [];
    if (typeof v === 'object') return Array.isArray(v) ? v.map((c, i) => ({ clave: String(c.clave ?? 'c' + (i + 1)), datos: c.datos ?? c.puntos }))
      : Object.entries(v).map(([k, d]) => ({ clave: k, datos: d }));
    const s = String(v).trim();
    if (/^\[/.test(s) || RUTA.test(s)) return [{ clave: 'c1', datos: s }];
    return s.split(';').map((p, i) => { const j = p.indexOf('='); return j > 0 ? { clave: p.slice(0, j).trim(), datos: p.slice(j + 1).trim() } : { clave: 'c' + (i + 1), datos: p.trim() }; })
      .filter(c => c.datos !== '');
  })();
  const leidas = entradas.map(c => {
    const m = typeof c.datos === 'string' && c.datos.trim().match(NORMAL);
    if (m) {
      const mu = M.numero(m[1]), de = M.numero(m[2]);
      if (Number.isFinite(mu) && de > 0) return { clave: c.clave, normal: [mu, de] };
    }
    const v = leer(c.datos);
    let P = null;
    if (Array.isArray(v) && Array.isArray(v[0])) P = v.map(p => [Number(p[0]), Number(p[1])]);
    else if (v && typeof v === 'object' && Array.isArray(v.x) && Array.isArray(v.y)) P = v.x.map((x, i) => [Number(x), Number(v.y[i])]);
    P = P && P.filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1])).sort((a, b) => a[0] - b[0]);
    if (!P || P.length < 3) { avisar(`${quien}: la curva «${c.clave}» no tiene datos (pares [x, densidad] como DATOS.…, o «normal media de»)`); return null; }
    return { clave: c.clave, P };
  }).filter(Boolean);
  if (!leidas.length) { avisar(`${quien}: faltan las curvas (data-curvas="h0=DATOS.…; h1=normal 0,5 0,056")`); return null; }
  const claves = leidas.map(c => c.clave);

  /* el dominio del eje: data-dominio, o el de los datos (± 4 DE en una normal) */
  let dom = numeros(op('dominio'));
  if (dom.length !== 2 || !(dom[1] > dom[0])) {
    const xs = leidas.flatMap(c => c.P ? [c.P[0][0], c.P[c.P.length - 1][0]] : [c.normal[0] - 4 * c.normal[1], c.normal[0] + 4 * c.normal[1]]);
    dom = [Math.min(...xs), Math.max(...xs)];
  }
  const [d0, d1] = dom;

  /* opciones por curva: «h0=tinta; h1=secundario» o en orden «tinta; secundario» */
  const porClave = v => {
    const out = {};
    v = leer(v);
    if (v == null) return out;
    if (Array.isArray(v)) { v.forEach((x, i) => { if (claves[i] != null) out[claves[i]] = String(x); }); return out; }
    if (typeof v === 'object') return Object.assign(out, v);
    const s = String(v);
    if (s.includes('=')) return Object.assign(out, pares(s));
    s.split(/[;|]/).map(x => x.trim()).forEach((x, i) => { if (claves[i] != null && x) out[claves[i]] = x; });
    return out;
  };
  const estilosOp = porClave(op('estilos')), nombresOp = porClave(op('nombres')), ladosOp = porClave(op('ladoNombres'));
  /* data-relleno: «si» (todas) o las claves de las curvas con su área bajo la curva en un tono suave */
  const rellenoOp = String(op('relleno') ?? '').trim();
  const conRelleno = k => /^(si|sí|true|todas)$/i.test(rellenoOp) || rellenoOp.split(/[\s;|,]+/).includes(k);
  const ESTILOS = ['tinta', 'secundario', 'principal', 'tenue'];

  /* cada curva: su tabla, su densidad y su área acumulada (normalizada a 1) */
  const curvas = leidas.map((c, i) => {
    let X, Y, cdf = null;
    if (c.normal) {
      const [mu, de] = c.normal, n = 480;
      X = []; Y = [];
      for (let k = 0; k <= n; k++) { const x = d0 + (d1 - d0) * k / n; X.push(x); Y.push(Math.exp(-(((x - mu) / de) ** 2) / 2) / (de * Math.sqrt(2 * Math.PI))); }
      cdf = x => .5 * (1 + ERF((x - mu) / (de * Math.SQRT2)));
    } else { X = c.P.map(p => p[0]); Y = c.P.map(p => Math.max(0, p[1])); }
    const F = [0];
    for (let k = 1; k < X.length; k++) F.push(F[k - 1] + (X[k] - X[k - 1]) * (Y[k] + Y[k - 1]) / 2);
    const tot = c.normal ? 1 : (F[F.length - 1] || 1);
    const idx = x => { let lo = 0, hi = X.length - 1; while (hi - lo > 1) { const md = (lo + hi) >> 1; if (X[md] <= x) lo = md; else hi = md; } return lo; };
    const y = x => {
      if (x < X[0] || x > X[X.length - 1]) return 0;
      const j = idx(x), dx = X[j + 1] - X[j];
      return dx > 0 ? Y[j] + (Y[j + 1] - Y[j]) * (x - X[j]) / dx : Y[j];
    };
    if (!cdf) cdf = x => {
      if (x <= X[0]) return 0;
      if (x >= X[X.length - 1]) return 1;
      const j = idx(x);
      return Math.min(1, Math.max(0, (F[j] + (x - X[j]) * (Y[j] + y(x)) / 2) / tot));
    };
    const q = p => { let lo = Math.min(d0, X[0]), hi = Math.max(d1, X[X.length - 1]); for (let k = 0; k < 64; k++) { const md = (lo + hi) / 2; if (cdf(md) < p) lo = md; else hi = md; } return (lo + hi) / 2; };
    let media = 0;
    if (c.normal) media = c.normal[0];
    else { for (let k = 1; k < X.length; k++) media += (X[k] - X[k - 1]) * (X[k] * Y[k] + X[k - 1] * Y[k - 1]) / 2; media /= tot; }
    let ip = 0;
    Y.forEach((v, k) => { if (v > Y[ip]) ip = k; });
    const estilo = (estilosOp[c.clave] || ESTILOS[i % ESTILOS.length]).trim();
    return { clave: c.clave, cls: nombreClase(c.clave), X, Y, y, cdf, q, tot, media, pico: [X[ip], Y[ip]], estilo,
      nombre: nombresOp[c.clave] != null ? M.t(String(nombresOp[c.clave])) : '', lado: String(ladosOp[c.clave] || 'arriba').trim(), relleno: conRelleno(c.clave) };
  });
  const porK = Object.fromEntries(curvas.map(c => [c.clave, c]));
  const AREA = porK[String(op('area') ?? '').trim()] || curvas[0];
  const POT = porK[String(op('curvaPotencia') ?? '').trim()] || curvas[1] || null;
  const centro = op('centro') != null ? num(op('centro'), AREA.media) : (Math.abs(AREA.media) < 1e-9 ? 0 : AREA.media);

  /* ---------- el montón: [x, nivel] por muestra, o valores sueltos con data-clase (el ancho de cada casilla) ---------- */
  let monton = null;
  if (op('monton') != null) {
    const v = leer(op('monton'));
    let clase = num(op('clase'), NaN), pts = [];
    if (Array.isArray(v) && v.length && Array.isArray(v[0])) {
      pts = v.map(p => [Number(p[0]), Math.max(0, Math.round(Number(p[1])))]).filter(p => Number.isFinite(p[0]));
      if (!(clase > 0)) {
        const xs = [...new Set(pts.map(p => p[0]))].sort((a, b) => a - b);
        let m = Infinity;
        for (let k = 1; k < xs.length; k++) m = Math.min(m, xs[k] - xs[k - 1]);
        clase = Number.isFinite(m) && m > 0 ? m : (d1 - d0) / 60;
      }
    } else {
      const vals = numeros(v);
      if (!(clase > 0)) clase = (d1 - d0) / 60;
      const cuenta = new Map();
      pts = vals.filter(Number.isFinite).map(x => { const b = Math.round(x / clase), l = cuenta.get(b) || 0; cuenta.set(b, l + 1); return [b * clase, l]; });
    }
    if (pts.length) monton = { pts, clase, n: pts.length, unidad: AREA.tot / (pts.length * clase), bin: pts.map(p => Math.round(p[0] / clase)) };
    else avisar(`${quien}: data-monton no tiene valores`);
  }

  /* ---------- opciones de las áreas ---------- */
  const alfa0 = num(op('alfa'), .05);
  const fijos = (() => { const o = {}, p = op('criticos') != null ? pares(String(op('criticos'))) : {}; for (const k in p) { const t = tipoDe(k); if (t) o[t] = num(p[k], NaN); } return o; })();
  const dec = Math.max(0, Math.round(num(op('decimales'), 2)));
  const decArea = op('decimalesArea') != null ? Math.max(0, Math.round(num(op('decimalesArea'), 2))) : null;
  const simbolo = op('simbolo') != null ? String(op('simbolo')) : '';
  const comoColas = /^porcentaje$/i.test(String(op('formatoColas') || '').trim()) ? 'porcentaje' : 'decimal';
  const simboloArea = op('simboloArea') != null ? String(op('simboloArea')) : comoColas === 'decimal' ? 'p' : '';

  /* ---------- los estados ---------- */
  function tipoDe(v) {
    const k = nombreClase(v);
    if (/^(dos|bilateral|sin|sin-direccion|2|dos-colas)$/.test(k)) return 'dos';
    if (/^(derecha|unilateral|con|con-direccion|mayor|1)$/.test(k)) return 'derecha';
    if (/^(izquierda|menor)$/.test(k)) return 'izquierda';
    return null;
  }
  const PARTES = ['monton', 'marca', 'colas', 'zona', 'entre', 'potencia'];
  const parteDe = k => porK[k] ? k : PARTES.includes(nombreClase(k)) ? nombreClase(k) : null;
  const listaPartes = v => {
    const l = String(v ?? '').trim().split(/[\s,|]+/).filter(Boolean);
    if (l.some(k => /^tod[oa]s?$/i.test(k))) return [...claves, ...PARTES];
    return l.map(k => { const p = parteDe(k); if (!p) avisar(`${quien}: «${k}» no es una curva (${claves.join(', ')}) ni una parte (${PARTES.join(', ')})`); return p; }).filter(Boolean);
  };
  const CLAVES_E = ['entra', 'sale', 'atenuar', 'realzar', 'monton', 'marca', 'espejo', 'colas', 'zona', 'alfa', 'entre', 'potencia', 'cifras', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'entra' || k === 'sale' || k === 'atenuar' || k === 'realzar') o[k] = listaPartes(v);
      else if (k === 'monton') o.monton = /^no$/i.test(v) ? 0 : /^tod[oa]s?$/i.test(v) || v === '' ? Infinity : Math.max(0, Math.round(num(v, 0)));
      else if (k === 'marca') o.marca = /^no$/i.test(v) ? 'no' : /^perilla$/i.test(v) ? 'perilla' : Number.isFinite(num(v, NaN)) ? num(v, NaN) : (avisar(`${quien}: marca=«${v}» no es un número, «perilla» ni «no»`), undefined);
      else if (k === 'espejo') o.espejo = /^auto$/i.test(v) ? 'auto' : si(v, true) ? 'si' : 'no';
      else if (k === 'colas') o.colas = /^no$/i.test(v) ? 'no' : tipoDe(v) || (avisar(`${quien}: colas=«${v}» (dos, derecha, izquierda o no)`), undefined);
      else if (k === 'zona') {
        const t = v.split(/\s+/);
        if (/^no$/i.test(v)) o.zona = { no: true };
        else if (/^perilla$/i.test(t[0])) o.zona = { perilla: true, tipo: t[1] ? tipoDe(t[1]) || 'dos' : null };
        else if (tipoDe(v)) o.zona = { tipo: tipoDe(v) };
        else avisar(`${quien}: zona=«${v}» (dos, derecha, izquierda, perilla o no)`);
      }
      else if (k === 'alfa') { const a = num(v, NaN); if (a > 0 && a < 1) o.alfa = a; else avisar(`${quien}: alfa=«${v}» debe estar entre 0 y 1`); }
      else if (k === 'entre') {
        if (/^no$/i.test(v)) o.entre = 'no';
        else { const ab = numeros(v); if (ab.length === 2) o.entre = [Math.min(...ab), Math.max(...ab)]; else avisar(`${quien}: entre=«${v}» necesita dos números («−1,96 1,96») o «no»`); }
      }
      else if (k === 'potencia' || k === 'cifras' || k === 'ver') o[k] = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const tocaMonton = estados.some(e => 'monton' in e || (e.entra || []).includes('monton'));
  const entranCurvas = new Set(estados.flatMap(e => (e.entra || []).filter(k => porK[k])));
  const clon = s => JSON.parse(JSON.stringify(s, (k, v) => v === Infinity ? 'Infinity' : v), (k, v) => v === 'Infinity' ? Infinity : v);

  /* el estado inicial: las curvas que entran en un estado empiezan ocultas; lo demás, con los data-* del mismo nombre */
  const inicial = (() => {
    const s = {
      ver: true, cifras: si(op('cifras'), true),
      curvas: Object.fromEntries(claves.map(k => [k, { ver: !entranCurvas.has(k), aten: false }])),
      monton: { ver: !!monton && !tocaMonton, aten: false, k: monton && !tocaMonton ? monton.n : 0 },
      marca: { ver: false, aten: false, v: centro, perilla: false }, espejo: 'auto',
      colas: { ver: false, aten: false, tipo: 'dos' },
      zona: { ver: false, aten: false, tipo: 'dos', perilla: false, alfa: alfa0 },
      entre: { ver: false, aten: false, a: AREA.q(.025), b: AREA.q(.975) },
      potencia: { ver: false, aten: false }
    };
    const e = {};
    ['marca', 'espejo', 'colas', 'zona', 'entre', 'potencia'].forEach(k => { if (op(k) != null) e[k] = op(k); });
    return siguiente(s, normal(e));
  })();
  /* un estado más los cambios de un paso (absolutos: el mismo paso da siempre lo mismo) */
  function siguiente(s0, e) {
    const s = clon(s0);
    (e.entra || []).forEach(k => { if (porK[k]) s.curvas[k].ver = true; else if (k === 'monton') { s.monton.ver = true; s.monton.k = monton ? monton.n : 0; } else s[k].ver = true; });
    (e.sale || []).forEach(k => { if (porK[k]) s.curvas[k].ver = false; else s[k].ver = false; });
    (e.atenuar || []).forEach(k => { (porK[k] ? s.curvas[k] : s[k]).aten = true; });
    (e.realzar || []).forEach(k => { (porK[k] ? s.curvas[k] : s[k]).aten = false; });
    if ('monton' in e) { const k = Math.min(monton ? monton.n : 0, e.monton); s.monton.k = k; s.monton.ver = k > 0; }
    if (e.marca === 'no') s.marca.ver = false;
    else if (e.marca === 'perilla') { s.marca.ver = true; s.marca.perilla = true; }
    else if (e.marca != null) { s.marca.ver = true; s.marca.perilla = false; s.marca.v = e.marca; }
    if (e.espejo) s.espejo = e.espejo;
    if (e.colas === 'no') s.colas.ver = false; else if (e.colas) { s.colas.ver = true; s.colas.tipo = e.colas; }
    if (e.zona) {
      if (e.zona.no) s.zona.ver = false;
      else { s.zona.ver = true; s.zona.perilla = !!e.zona.perilla; if (e.zona.tipo) s.zona.tipo = e.zona.tipo; }
    }
    if (e.alfa) s.zona.alfa = e.alfa;
    if (e.entre === 'no') s.entre.ver = false; else if (e.entre) { s.entre.ver = true; s.entre.a = e.entre[0]; s.entre.b = e.entre[1]; }
    if (e.potencia != null) s.potencia.ver = e.potencia;
    if (e.cifras != null) s.cifras = e.cifras;
    if (e.ver != null) s.ver = e.ver;
    if (s.monton.ver && !monton) { avisar(`${quien}: monton sin data-monton`); s.monton.ver = false; }
    if (s.potencia.ver && !POT) { avisar(`${quien}: potencia necesita una segunda curva (data-curva-potencia)`); s.potencia.ver = false; }
    return s;
  }
  /* lo que se usa en algún momento decide el espacio de la figura (la banda de rótulos y la fila de los críticos) */
  const todos = [inicial];
  estados.reduce((s, e) => { const n = siguiente(s, e); todos.push(n); return n; }, inicial);
  const usa = k => todos.some(s => s[k].ver);
  const conBanda = usa('marca') || usa('colas') || usa('zona') || usa('entre') || usa('potencia');
  const conCriticos = usa('zona') || usa('entre');
  const usaPerilla = todos.some(s => (s.zona.ver && s.zona.perilla) || (s.marca.ver && s.marca.perilla));

  /* ---------- medidas ---------- */
  const w = num(op('ancho'), 960), h = num(op('alto'), 340), MG = 6;
  /* las marcas del eje: data-marcas (texto o ruta) o «redondas»; sus decimales, los escritos (o los de los números) */
  let marcasEje = op('marcas') != null ? numeros(op('marcas')) : null, decEje;
  if (marcasEje && marcasEje.length) {
    const txt = typeof op('marcas') === 'string' && !RUTA.test(op('marcas').trim()) ? op('marcas').trim().split(/\s+/) : marcasEje.map(v => String(v));
    decEje = Math.min(3, Math.max(0, ...txt.map(M.decimales)));
  } else { const mk = marcas(d0, d1, 7); marcasEje = mk.lista; decEje = mk.dec; }
  marcasEje = marcasEje.filter(v => v >= d0 - 1e-9 && v <= d1 + 1e-9);
  const px = v => (v - d0) / (d1 - d0) * w;          /* sin el margen izquierdo: se suma en el grupo */
  const tX = marcasEje.map(v => M.fmt(v, decEje)), anchosX = tX.map(s => ancho(s, MONO(26)));
  /* las marcas del eje se ralean solas si sus números no caben (queda la más cercana al centro) */
  let salto = 1;
  const caben = s => { const l = marcasEje.map((v, i) => i).filter(i => (i - i0) % s === 0); for (let k = 1; k < l.length; k++) if (px(marcasEje[l[k]]) - px(marcasEje[l[k - 1]]) < (anchosX[l[k]] + anchosX[l[k - 1]]) / 2 + 14) return false; return true; };
  const i0 = marcasEje.reduce((b, v, i) => Math.abs(v - centro) < Math.abs(marcasEje[b] - centro) ? i : b, 0);
  while (salto < marcasEje.length && !caben(salto)) salto++;
  const conNumero = i => (((i - i0) % salto) + salto) % salto === 0;
  const left = MG + Math.max(20, anchosX[0] / 2);
  const right = MG + Math.max(20, anchosX[anchosX.length - 1] / 2);
  const W0 = left + w + right;
  const fila1 = MG + 20, fila2 = MG + 60;
  const nombresArriba = curvas.some(c => c.nombre && c.lado === 'arriba');
  /* con banda y nombres arriba del pico, la curva baja: el nombre de la más alta no comparte la fila 2 con las cifras */
  const top = MG + (conBanda ? 84 + (nombresArriba ? 40 : 0) : nombresArriba ? 50 : 10);
  const piso = top + h;
  const yNum = piso + 32, yCrit = piso + 72;
  const ymax = Math.max(...curvas.map(c => c.pico[1]), monton ? (Math.max(...monton.pts.map(p => p[1])) + 1) * monton.unidad : 0) * 1.03 || 1;
  const py = v => piso - v / ymax * h;
  const X = v => left + px(v);
  /* el nombre del eje: centrado; en dos líneas si no cabe en el ancho */
  const nombreEje = op('ejeX') != null ? M.t(String(op('ejeX'))) : '';
  let lineasEje = nombreEje ? [nombreEje] : [];
  if (nombreEje && ancho(nombreEje, SANS(28, 600)) > W0 - 2 * MG) {
    const pal = nombreEje.split(' ');
    let mejor = null;
    for (let k = 1; k < pal.length; k++) { const a = pal.slice(0, k).join(' '), b = pal.slice(k).join(' '), m = Math.max(ancho(a, SANS(28, 600)), ancho(b, SANS(28, 600))); if (!mejor || m < mejor.m) mejor = { a, b, m }; }
    if (mejor) { lineasEje = [mejor.a, mejor.b]; if (mejor.m > W0 - 2 * MG) avisar(`${quien}: el nombre del eje no cabe ni en dos líneas (${Math.round(mejor.m)} de ${Math.round(W0 - 2 * MG)}); acórtelo o agrande data-ancho`); }
  }
  const yNombre = (conCriticos ? yCrit : yNum) + 46;
  const W = W0, H = (lineasEje.length ? yNombre + 34 * (lineasEje.length - 1) + 18 : (conCriticos ? yCrit : yNum) + 16) + MG;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-curva');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const capa = (cls, padre = raiz) => { const g = M.svg('g', { class: cls }, padre); const v = M.svg('g', { class: 'ver' }, g); return [g, v]; };
  /* texto con <sub> y <i> (los nombres: «H<sub>0</sub>») */
  const rico = (el, html) => {
    el.textContent = '';
    String(html).split(/(<sub>.*?<\/sub>|<i>.*?<\/i>)/).filter(Boolean).forEach(p => {
      const m = p.match(/^<(sub|i)>(.*)<\/\1>$/);
      const t = M.svg('tspan', m ? { class: m[1] === 'sub' ? 'sub' : 'sim' } : {}, el);
      t.textContent = (m ? m[2] : p).replace(/<[^>]+>/g, '');
    });
  };
  const anchoRico = (html, fuente) => ancho(String(html).replace(/<[^>]+>/g, ''), fuente);
  /* un rótulo con su símbolo en itálica («r = 0,10»): dos tspan */
  const rotulo = (padre, cls) => { const t = M.svg('text', { class: cls, x: 0, y: 0 }, padre); const s = M.svg('tspan', { class: 'sim' }, t), r = M.svg('tspan', {}, t); return { t, s, r }; };

  const gE = M.svg('g', { class: 'ejes' }, raiz);
  const ejeX = M.svg('line', { class: 'eje', x1: r1(X(d0)), y1: r1(piso), x2: r1(X(d1)), y2: r1(piso) }, gE);
  const finos = [];
  marcasEje.forEach((v, i) => {
    finos.push(M.svg('line', { class: 'marca-eje', x1: r1(X(v)), y1: r1(piso), x2: r1(X(v)), y2: r1(piso + 10) }, gE));
    if (conNumero(i)) finos.push(texto(gE, X(v), yNum, tX[i], 'numero'));
  });
  lineasEje.forEach((l, k) => finos.push(texto(gE, left + w / 2, yNombre + 34 * k, l, 'nombre-eje')));

  /* trazos: la curva entera y la región bajo la curva entre a y b */
  const trazo = c => { let d = ''; c.X.forEach((x, k) => { if (x < d0 - 1e-9 || x > d1 + 1e-9) return; d += (d ? ' L' : 'M') + r1(X(x)) + ' ' + r1(py(c.Y[k])); }); return d; };
  const region = (c, a, b) => {
    a = Math.max(a, d0); b = Math.min(b, d1);
    if (!(b > a)) return '';
    const n = Math.max(2, Math.ceil((b - a) / (d1 - d0) * 180));
    let d = `M${r1(X(a))} ${r1(piso)}`;
    for (let k = 0; k <= n; k++) { const x = a + (b - a) * k / n; d += ` L${r1(X(x))} ${r1(py(c.y(x)))}`; }
    return d + ` L${r1(X(b))} ${r1(piso)} Z`;
  };

  /* capas, de atrás hacia adelante: rellenos, montón, entre, zona, potencia, colas, curvas, marca */
  const gFondos = M.svg('g', { class: 'fondos' }, raiz);
  const fondos = curvas.map(c => {
    if (!c.relleno) return null;
    const [g, v] = capa(`fondo k-${c.cls} tono-${c.estilo}`, gFondos);
    M.svg('path', { class: 'bajo', d: trazo(c) + ` L${r1(X(Math.min(d1, c.X[c.X.length - 1])))} ${r1(piso)} L${r1(X(Math.max(d0, c.X[0])))} ${r1(piso)} Z` }, v);
    return { g, v };
  });
  let gMon = null, vMon = null, ladrillos = [], yLad = [];
  if (monton) {
    [gMon, vMon] = capa('monton');
    const bw = monton.clase / (d1 - d0) * w, bh = monton.unidad / ymax * h;
    const aw = Math.max(1.5, bw - Math.min(2, bw * .2)), ah = Math.max(1.5, bh - Math.min(2, bh * .2));
    ladrillos = monton.pts.map((p, k) => {
      const y = piso - (p[1] + 1) * bh + (bh - ah) / 2;
      yLad.push(r1(y));
      return M.svg('rect', { class: 'muestra m' + (k + 1), x: r1(X(p[0]) - aw / 2), y: r1(y), width: r1(aw), height: r1(ah), rx: r1(Math.min(aw, ah) / 2) }, vMon);
    });
  }
  const [gEn, vEn] = capa('entre');
  const enArea = M.svg('path', { class: 'entre' }, vEn);
  const enBordes = [M.svg('line', { class: 'borde a' }, vEn), M.svg('line', { class: 'borde b' }, vEn)];
  const enCrit = [texto(vEn, 0, yCrit, '', 'critico a'), texto(vEn, 0, yCrit, '', 'critico b')];
  const enCifraV = M.svg('g', { class: 'cifra-ver' }, vEn), enCifra = texto(enCifraV, 0, 0, '', 'cifra dentro cifra-entre');
  const [gZo, vZo] = capa('zona');
  const zoArea = { L: M.svg('path', { class: 'zona izquierda' }, vZo), R: M.svg('path', { class: 'zona derecha' }, vZo) };
  const zoBorde = { L: M.svg('line', { class: 'borde izquierda' }, vZo), R: M.svg('line', { class: 'borde derecha' }, vZo) };
  const zoCrit = { L: texto(vZo, 0, yCrit, '', 'critico izquierda'), R: texto(vZo, 0, yCrit, '', 'critico derecha') };
  const zoCifraV = M.svg('g', { class: 'cifra-ver' }, vZo);
  const zoCifra = { L: texto(zoCifraV, 0, 0, '', 'cifra cifra-zona izquierda'), R: texto(zoCifraV, 0, 0, '', 'cifra cifra-zona derecha') };
  const [gPo, vPo] = capa('potencia');
  const poArea = M.svg('path', { class: 'potencia' }, vPo);
  const poCifraV = M.svg('g', { class: 'cifra-ver' }, vPo), poCifra = texto(poCifraV, 0, 0, '', 'cifra dentro cifra-potencia');
  const [gCo, vCo] = capa('colas');
  const coArea = { L: M.svg('path', { class: 'cola izquierda' }, vCo), R: M.svg('path', { class: 'cola derecha' }, vCo) };
  const coCifraV = M.svg('g', { class: 'cifra-ver' }, vCo), coCifra = rotulo(coCifraV, 'cifra cifra-colas');
  const gCurvas = M.svg('g', { class: 'curvas' }, raiz);
  curvas.forEach((c, i) => {
    [c.g, c.v] = capa(`distribucion k-${c.cls} tono-${c.estilo}`, gCurvas);
    c.linea = M.svg('path', { class: 'linea', d: trazo(c) }, c.v);
    if (c.nombre) { c.tNombre = M.svg('text', { class: 'nombre-curva', x: 0, y: 0 }, c.v); rico(c.tNombre, c.nombre); }
    c.fondo = fondos[i];
  });
  const [gMa, vMa] = capa('marca');
  const tope = MG + 40;
  const gEsp = M.svg('g', { class: 'espejo' }, vMa);
  const esLinea = M.svg('path', { class: 'linea-marca' }, gEsp), esRot = rotulo(gEsp, 'valor-marca');
  const maLinea = M.svg('path', { class: 'linea-marca' }, vMa), maRot = rotulo(vMa, 'valor-marca');

  /* los nombres de las curvas: arriba del pico, o a un lado sobre el flanco (al 55 % de su altura) */
  curvas.forEach(c => {
    if (!c.tNombre) return;
    const anc = anchoRico(c.nombre, SANS(34, 600));
    let x = X(c.pico[0]), y = py(c.pico[1]) - 30, lado = 0;
    if (c.lado === 'izquierda' || c.lado === 'derecha') {
      const s = c.lado === 'derecha' ? 1 : -1, objetivo = c.pico[1] * .55;
      let xv = c.pico[0];
      for (let k = 0; k < 400 && c.y(xv) > objetivo && xv > d0 && xv < d1; k++) xv += s * (d1 - d0) / 400;
      x = X(xv) + s * 14; y = py(c.y(xv)); lado = s;
    }
    c.tNombre.setAttribute('x', r1(x)); c.tNombre.setAttribute('y', r1(y));
    c.tNombre.classList.toggle('inicio', lado > 0); c.tNombre.classList.toggle('fin', lado < 0);
    c.cajaNombre = { x0: lado > 0 ? x : lado < 0 ? x - anc : x - anc / 2, x1: lado > 0 ? x + anc : lado < 0 ? x : x + anc / 2, top: y - 22 };
  });

  /* ---------- las zonas: geometría numérica, para mezclar dos estados (o los dos valores vecinos de una perilla) ----------
     lo, hi: hasta dónde llega el área de cada cola · oL, oR: cuánto se ve cada lado · kL, kR: dónde va el crítico de cada
     lado (NaN si ese lado no existe: al mezclar, queda donde estaba) · aL, aR: el área de cada lado · vL, vR: 1 si el lado
     existe en los dos extremos de la mezcla (su cifra y su crítico siguen al área en vivo) */
  const geoZona = (tipo, alfa) => {
    const fijo = Math.abs(alfa - alfa0) < 1e-9 ? fijos[tipo] : NaN;
    if (tipo === 'derecha') { const hi = Number.isFinite(fijo) ? fijo : AREA.q(1 - alfa); return { lo: d0, hi, oL: 0, oR: 1, kL: NaN, kR: hi, aL: NaN, aR: 1 - AREA.cdf(hi), vL: 0, vR: 1 }; }
    if (tipo === 'izquierda') { const lo = Number.isFinite(fijo) ? fijo : AREA.q(alfa); return { lo, hi: d1, oL: 1, oR: 0, kL: lo, kR: NaN, aL: AREA.cdf(lo), aR: NaN, vL: 1, vR: 0 }; }
    const dd = Number.isFinite(fijo) ? Math.abs(fijo - centro) : NaN;
    const lo = Number.isFinite(dd) ? centro - dd : AREA.q(alfa / 2), hi = Number.isFinite(dd) ? centro + dd : AREA.q(1 - alfa / 2);
    return { lo, hi, oL: 1, oR: 1, kL: lo, kR: hi, aL: AREA.cdf(lo), aR: 1 - AREA.cdf(hi), vL: 1, vR: 1 };
  };
  const lerpN = (a, b, t) => NaNs(a) ? b : NaNs(b) ? a : lerp(a, b, t);
  const mezclaZona = (a, b, t) => ({ lo: lerp(a.lo, b.lo, t), hi: lerp(a.hi, b.hi, t), oL: lerp(a.oL, b.oL, t), oR: lerp(a.oR, b.oR, t),
    kL: lerpN(a.kL, b.kL, t), kR: lerpN(a.kR, b.kR, t), aL: lerpN(a.aL, b.aL, t), aR: lerpN(a.aR, b.aR, t),
    vL: a.vL && b.vL ? 1 : 0, vR: a.vR && b.vR ? 1 : 0 });

  /* la perilla (interaccion.js): un selector de tipos (dos | derecha | izquierda) o un deslizador (alfa, o la marca) */
  const per = { pos: 0, valores: null, sel: false, hay: false };
  const valoresDe = el => {
    const b = [...el.querySelectorAll('button[data-valor]')].map(x => x.dataset.valor);
    return b.length ? b : el.dataset.valores ? el.dataset.valores.trim().split(/[;\s]+/) : null;
  };
  const zonaPerilla = s => {
    if (!per.hay) return geoZona(s.zona.tipo, s.zona.alfa);
    if (!per.sel) return geoZona(s.zona.tipo || 'dos', Math.min(.999, Math.max(.0001, per.pos)));
    const n = per.valores.length, p = Math.max(0, Math.min(n - 1, per.pos)), i = Math.floor(p), t = p - i;
    const tipo = k => tipoDe(per.valores[Math.min(n - 1, k)]) || 'dos';
    return mezclaZona(geoZona(tipo(i), s.zona.alfa), geoZona(tipo(i + 1), s.zona.alfa), t);
  };
  const marcaPerilla = s => {
    if (!per.hay) return s.marca.v;
    if (!per.sel) return per.pos;
    const n = per.valores.length, p = Math.max(0, Math.min(n - 1, per.pos)), i = Math.floor(p), t = p - i;
    const v = k => num(per.valores[Math.min(n - 1, k)], s.marca.v);
    return lerp(v(i), v(i + 1), t);
  };

  /* ---------- la vista: lo que se dibuja, en números ---------- */
  const visible = s => ({ m: s.marca.ver, c: s.colas.ver, z: s.zona.ver, e: s.entre.ver, p: s.potencia.ver });
  const espejoDe = s => s.marca.ver && (s.espejo === 'si' || (s.espejo === 'auto' && s.colas.ver && s.colas.tipo === 'dos')) ? 1 : 0;
  const vistaDe = s => ({
    ver: visible(s),
    marca: s.marca.perilla ? marcaPerilla(s) : s.marca.v,
    espejo: espejoDe(s),
    cL: s.colas.tipo !== 'derecha' ? 1 : 0, cR: s.colas.tipo !== 'izquierda' ? 1 : 0, tipoColas: s.colas.tipo,
    zona: s.zona.perilla ? zonaPerilla(s) : geoZona(s.zona.tipo, s.zona.alfa),
    entre: [s.entre.a, s.entre.b],
    f: { c: s.colas.ver && s.cifras ? 1 : 0, z: s.zona.ver && s.cifras ? 1 : 0, e: s.entre.ver && s.cifras ? 1 : 0, p: s.potencia.ver && s.cifras ? 1 : 0 },
    pres: Object.fromEntries(claves.map(k => [k, s.curvas[k].ver ? 1 : 0])),
    nombres: Object.fromEntries(claves.map(k => [k, s.curvas[k].ver ? 1 : 0])),
    montonK: s.monton.ver ? s.monton.k : 0
  });
  /* mezcla de dos vistas: lo que no se veía al comienzo salta a su lugar (no viaja); lo que se va queda donde estaba */
  const mezcla = (a, b, t) => {
    if (t >= 1) return b;
    const vis = (k, x, y, f) => !b.ver[k] ? x : !a.ver[k] ? y : f(x, y);
    const L = (x, y) => lerp(x, y, t);
    const F = k => b.f[k] === 0 ? a.f[k] : a.f[k] === 0 && b.f[k] === 1 ? t : L(a.f[k], b.f[k]);
    return {
      ver: b.ver,
      marca: vis('m', a.marca, b.marca, L), espejo: L(a.espejo, b.espejo),
      cL: vis('c', a.cL, b.cL, L), cR: vis('c', a.cR, b.cR, L), tipoColas: t < .5 && a.ver.c ? a.tipoColas : b.tipoColas,
      zona: vis('z', a.zona, b.zona, (x, y) => mezclaZona(x, y, t)),
      entre: vis('e', a.entre, b.entre, (x, y) => [L(x[0], y[0]), L(x[1], y[1])]),
      f: { c: F('c'), z: F('z'), e: F('e'), p: F('p') },
      pres: Object.fromEntries(claves.map(k => [k, Math.max(a.pres[k], b.pres[k])])),
      nombres: Object.fromEntries(claves.map(k => [k, Math.max(a.nombres[k], b.nombres[k])])),
      montonK: Math.max(a.montonK, b.montonK)
    };
  };

  /* ---------- formato de las cifras ---------- */
  const fmtDec = (a, f) => {
    const d = decArea ?? (a < .01 ? 3 : 2);
    if (f < 1) return ['=', M.fmt(a * f, d)];
    return a < .001 ? ['<', M.fmt(.001, 3)] : ['=', M.fmt(a, d)];
  };
  const fmtPct = (a, f) => {
    const p = a * f * 100, r = Math.round(p * 10) / 10;
    if (f >= 1 && a > 0 && p < .1) return '< ' + M.fmt(.1, 1) + PCT;
    return M.fmt(r, Number.isInteger(r) ? 0 : 1) + PCT;
  };

  /* ---------- dónde va un rótulo: al lado pedido de x, y se voltea si no cabe en la figura ---------- */
  const lugar = (el, x, y, lado, anc) => {
    let s = lado;
    if (s > 0 && x + 10 + anc > W - MG) s = -1; else if (s < 0 && x - 10 - anc < MG) s = 1;
    let ax = x + s * 10;
    if (s > 0) ax = Math.min(ax, W - MG - anc); else ax = Math.max(ax, MG + anc);
    el.setAttribute('x', r1(ax)); el.setAttribute('y', r1(y));
    el.classList.toggle('inicio', s > 0); el.classList.toggle('fin', s < 0);
    return s > 0 ? [ax, ax + anc] : [ax - anc, ax];
  };
  /* el techo de lo que se ve entre dos x de pantalla (curvas, montón y nombres): la cifra va encima, nunca sobre un trazo */
  const pila = new Map();
  let pilaK = -1;
  const techo = (v, xa, xb) => {
    const a = d0 + (xa - left) / w * (d1 - d0), b = d0 + (xb - left) / w * (d1 - d0);
    let alto = 0;
    curvas.forEach(c => {
      if (!v.pres[c.clave]) return;
      for (let k = 0; k <= 24; k++) alto = Math.max(alto, c.y(a + (b - a) * k / 24));
    });
    let y = py(alto);
    if (monton && v.montonK > 0) {
      if (pilaK !== v.montonK) { pila.clear(); for (let k = 0; k < v.montonK; k++) pila.set(monton.bin[k], (pila.get(monton.bin[k]) || 0) + 1); pilaK = v.montonK; }
      pila.forEach((n, bn) => { const x = bn * monton.clase; if (x >= a - monton.clase / 2 && x <= b + monton.clase / 2) y = Math.min(y, py(n * monton.unidad)); });
    }
    curvas.forEach(c => { if (c.cajaNombre && v.nombres[c.clave] && c.cajaNombre.x1 > xa && c.cajaNombre.x0 < xb) y = Math.min(y, c.cajaNombre.top); });
    return Math.max(fila2, y - 10 - 18);
  };
  const ponerCifraTexto = (rt, sim, resto) => { rt.s.textContent = sim; rt.r.textContent = (sim ? ' ' : '') + resto; };
  const anchoCifra = (sim, resto) => (sim ? ancho(sim, SERIF(32)) + ancho(' ', MONO(30)) : 0) + ancho(resto, MONO(30));

  /* ---------- pintar una vista ---------- */
  let actual = null;
  const opa = (e, v) => { e.style.opacity = String(Math.round(Math.max(0, Math.min(1, v)) * 100) / 100); };
  const pintar = v => {
    actual = v;
    /* entre */
    const [ea, eb] = v.entre;
    enArea.setAttribute('d', region(AREA, ea, eb));
    [ea, eb].forEach((x, i) => {
      const xc = Math.max(d0, Math.min(d1, x));
      Object.entries({ x1: X(xc), x2: X(xc), y1: piso, y2: py(AREA.y(xc)) }).forEach(([k, n]) => enBordes[i].setAttribute(k, r1(n)));
      enCrit[i].setAttribute('x', r1(X(xc))); enCrit[i].textContent = M.fmt(x, dec);
    });
    const mid = (Math.max(d0, ea) + Math.min(d1, eb)) / 2;
    enCifra.textContent = fmtPct(AREA.cdf(eb) - AREA.cdf(ea), v.f.e);
    enCifra.setAttribute('x', r1(X(mid))); enCifra.setAttribute('y', r1(piso - (piso - py(AREA.y(mid))) * .42));
    /* zona */
    const z = v.zona;
    zoArea.L.setAttribute('d', region(AREA, d0, z.lo)); zoArea.R.setAttribute('d', region(AREA, z.hi, d1));
    opa(zoArea.L, z.oL); opa(zoArea.R, z.oR);
    [['L', z.lo], ['R', z.hi]].forEach(([s, x]) => {
      const xc = Math.max(d0, Math.min(d1, x));
      Object.entries({ x1: X(xc), x2: X(xc), y1: piso, y2: py(AREA.y(xc)) }).forEach(([k, n]) => zoBorde[s].setAttribute(k, r1(n)));
      opa(zoBorde[s], s === 'L' ? z.oL : z.oR);
    });
    [['L', z.kL, z.oL, z.vL ? AREA.cdf(z.lo) : z.aL, -1], ['R', z.kR, z.oR, z.vR ? 1 - AREA.cdf(z.hi) : z.aR, 1]].forEach(([s, k, o, a, lado]) => {
      const t = zoCrit[s], c = zoCifra[s];
      opa(t, NaNs(k) ? 0 : o); opa(c, NaNs(k) ? 0 : o);
      if (NaNs(k)) return;
      t.setAttribute('x', r1(X(k))); t.textContent = M.fmt(k, dec);
      c.textContent = fmtPct(NaNs(a) ? 0 : a, v.f.z);
      const anc = ancho(c.textContent, MONO(30)), r = lugar(c, X(k), 0, lado, anc);
      c.setAttribute('y', r1(techo(v, r[0], r[1])));
    });
    /* potencia: el área bajo la segunda curva más allá de los críticos */
    if (POT) {
      const dR = z.oR > 0 ? region(POT, z.hi, d1) : '', dL = z.oL > 0 ? region(POT, d0, z.lo) : '';
      poArea.setAttribute('d', (dL + ' ' + dR).trim());
      const a = (z.oR > 0 ? 1 - POT.cdf(z.hi) : 0) + (z.oL > 0 ? POT.cdf(z.lo) : 0);
      poCifra.textContent = fmtPct(a, v.f.p);
      /* la cifra, dentro del área más grande, en su centro de masa y al 40 % de la altura */
      const lado = z.oR > 0 && (1 - POT.cdf(z.hi)) >= (z.oL > 0 ? POT.cdf(z.lo) : 0) ? [Math.max(z.hi, d0), d1] : [d0, Math.min(z.lo, d1)];
      let sw = 0, sx = 0;
      for (let k = 0; k <= 60; k++) { const x = lado[0] + (lado[1] - lado[0]) * k / 60, f = POT.y(x); sw += f; sx += f * x; }
      const xc = sw > 0 ? sx / sw : (lado[0] + lado[1]) / 2;
      poCifra.setAttribute('x', r1(X(xc))); poCifra.setAttribute('y', r1(piso - (piso - py(POT.y(xc))) * .4));
    }
    /* colas: más allá de la marca (y de su espejo, con dos colas) */
    const m = v.marca, dm = Math.abs(m - centro), tc = v.tipoColas;
    const bR = tc === 'dos' ? centro + dm : m, bL = tc === 'dos' ? centro - dm : m;
    coArea.R.setAttribute('d', region(AREA, bR, d1)); coArea.L.setAttribute('d', region(AREA, d0, bL));
    opa(coArea.R, v.cR); opa(coArea.L, v.cL);
    const areaC = tc === 'dos' ? (1 - AREA.cdf(centro + dm)) + AREA.cdf(centro - dm) : tc === 'derecha' ? 1 - AREA.cdf(m) : AREA.cdf(m);
    if (comoColas === 'porcentaje') ponerCifraTexto(coCifra, simboloArea, (simboloArea ? '= ' : '') + fmtPct(areaC, v.f.c));
    else { const [sg, n] = fmtDec(areaC, v.f.c); ponerCifraTexto(coCifra, simboloArea, sg + ' ' + n); }
    {
      const lado = tc === 'izquierda' ? -1 : tc === 'derecha' ? 1 : (m >= centro ? 1 : -1);
      const r = lugar(coCifra.t, X(m), 0, lado, anchoCifra(coCifra.s.textContent, coCifra.r.textContent));
      coCifra.t.setAttribute('y', r1(techo(v, r[0], r[1])));
    }
    /* marca y espejo: la línea va del eje a la banda; su rótulo, en la fila 1 */
    const xm = X(Math.max(d0, Math.min(d1, m)));
    maLinea.setAttribute('d', `M${r1(xm)} ${r1(piso)} V${r1(tope)}`);
    ponerCifraTexto(maRot, simbolo, (simbolo ? '= ' : '') + M.fmt(m, dec));
    const rm = lugar(maRot.t, xm, fila1, m >= centro ? 1 : -1, anchoCifra(simbolo, maRot.r.textContent));
    const me = 2 * centro - m, xe = X(Math.max(d0, Math.min(d1, me)));
    esLinea.setAttribute('d', `M${r1(xe)} ${r1(piso)} V${r1(tope)}`);
    ponerCifraTexto(esRot, '', M.fmt(me, dec));
    const re = lugar(esRot.t, xe, fila1, me >= centro ? 1 : -1, ancho(esRot.r.textContent, MONO(28)));
    opa(gEsp, v.espejo);
    opa(esRot.t, re[1] > rm[0] - 12 && re[0] < rm[1] + 12 ? 0 : 1);     /* si los rótulos chocan, el espejo va sin rótulo */
  };

  /* ---------- de un estado a otro ---------- */
  let st = null;
  const ATEN = () => (M.lectura || M.leyendo) ? 1 : (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--atenuado')) || .6);
  const nivel = (els, a, b, tl, at) => { if (a === b) return; const n = ATEN(); tl.fromTo(els, { opacity: a ? n : 1 }, { opacity: b ? n : 1, duration: .45, immediateRender: false }, at); };
  const presencia = (els, a, b, tl, at, dur = .45) => { if (!!a === !!b) return; tl.fromTo(els, { opacity: a ? 1 : 0 }, { opacity: b ? 1 : 0, duration: b ? dur : .35, immediateRender: false }, at); };
  const DUR = .9;
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    if (s0.ver !== s1.ver) tl.fromTo(raiz, { opacity: s0.ver ? 1 : 0 }, { opacity: s1.ver ? 1 : 0, duration: .45, immediateRender: false }, at);
    /* curvas: la que entra se dibuja; la que sale se funde */
    curvas.forEach(c => {
      const a = s0.curvas[c.clave], b = s1.curvas[c.clave], fv = c.fondo ? [c.fondo.v] : [];
      if (!a.ver && b.ver) {
        tl.set([c.v, ...fv], { opacity: 1 }, at);
        A.dibujar(c.linea, tl, at, DUR);
        if (c.fondo) tl.fromTo(c.fondo.v.firstChild, { opacity: 0 }, { opacity: 1, duration: .5, immediateRender: false }, at + .4);
        if (c.tNombre) tl.fromTo(c.tNombre, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + DUR * .8);
      } else presencia([c.v, ...fv], a.ver, b.ver, tl, at);
      nivel([c.g, ...(c.fondo ? [c.fondo.g] : [])], a.aten, b.aten, tl, at);
    });
    /* el montón (MULTIPLICAR): las muestras nuevas caen en orden y se apilan; las que sobran se funden */
    if (monton) {
      const k0 = s0.monton.ver ? s0.monton.k : 0, k1 = s1.monton.ver ? s1.monton.k : 0;
      if (s1.monton.ver && !s0.monton.ver) tl.set(vMon, { opacity: 1 }, at);
      if (s0.monton.ver && !s1.monton.ver) presencia(vMon, 1, 0, tl, at);
      else if (k1 > k0) {
        const nuevos = ladrillos.slice(k0, k1), ys = yLad.slice(k0, k1), cae = top - 30, paso = Math.min(.03, .8 / nuevos.length);
        tl.fromTo(nuevos, { attr: { y: cae }, opacity: 0 }, { attr: { y: i => ys[i] }, opacity: 1, duration: .5, ease: 'power2.in', stagger: paso, immediateRender: false }, at);
      } else if (k1 < k0) tl.fromTo(ladrillos.slice(k1, k0), { opacity: 1 }, { opacity: 0, duration: .35, immediateRender: false }, at);
      nivel(gMon, s0.monton.aten, s1.monton.aten, tl, at);
    }
    /* marca: aparece dibujándose desde el eje; el rótulo, al final */
    if (!s0.marca.ver && s1.marca.ver) {
      tl.set(vMa, { opacity: 1 }, at);
      A.dibujar(maLinea, tl, at + .05, .6);
      tl.fromTo(maRot.t, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .45);
    } else presencia(vMa, s0.marca.ver, s1.marca.ver, tl, at);
    nivel(gMa, s0.marca.aten, s1.marca.aten, tl, at);
    /* colas, zona, entre y potencia: el área se funde y su cifra cuenta desde 0 (ESCALAR) */
    [['colas', vCo, gCo, coCifraV], ['zona', vZo, gZo, zoCifraV], ['entre', vEn, gEn, enCifraV], ['potencia', vPo, gPo, poCifraV]].forEach(([k, v, g, cv]) => {
      presencia(v, s0[k].ver, s1[k].ver, tl, at, .5);
      nivel(g, s0[k].aten, s1[k].aten, tl, at);
      const c0 = s0[k].ver && s0.cifras, c1 = s1[k].ver && s1.cifras;
      if (c0 !== c1) tl.fromTo(cv, { opacity: c0 ? 1 : 0 }, { opacity: c1 ? 1 : 0, duration: c1 ? .3 : .3, immediateRender: false }, at + (c1 && !s0[k].ver ? .3 : 0));
    });
    /* la geometría: una sola tween que mezcla lo que se ve al comenzar con la vista del estado nuevo (la perilla, en vivo) */
    const v1 = vistaDe(s1), o = { t: 0 };
    let v0 = null, empezo = false;
    /* los verbos que se arman después en el mismo clic miden la figura ya en su estado nuevo; antes de que el navegador
       pinte (una microtarea), vuelve a lo que se veía y la tween anima desde ahí. Al reconstruir, la tween ya terminó. */
    const previa = actual;
    pintar(v1);
    queueMicrotask(() => { if (!empezo && previa && actual === v1) pintar(previa); });
    tl.fromTo(o, { t: 0 }, { t: 1, duration: DUR, ease: MOV.cambio, immediateRender: false, onUpdate: () => {
      empezo = true;
      if (!v0) v0 = actual || v1;
      const fin = s1.zona.perilla || s1.marca.perilla ? vistaDe(s1) : v1;
      pintar(mezcla(v0, fin, o.t));
    } }, at);
    tl.call(() => fig.dispatchEvent(new CustomEvent('curva:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) })), null, at + DUR);
  };

  /* la perilla manda en lo que el estado le entrega (zona=perilla, marca=perilla): la figura se dibuja en función de su valor */
  if (usaPerilla) {
    if (!M.perilla) avisar(`${quien}: zona=perilla o marca=perilla necesitan motor/interaccion.js`);
    else M.perilla.escuchar(fig, (val, d) => {
      per.hay = true; per.pos = d.posicion; per.valores = valoresDe(d.perilla); per.sel = !!per.valores;
      if (!st || !actual) return;
      const z = st.zona.ver && st.zona.perilla, mk = st.marca.ver && st.marca.perilla;
      if (!z && !mk) return;
      const v = Object.assign({}, actual);
      if (z) v.zona = zonaPerilla(st); if (mk) v.marca = marcaPerilla(st);
      pintar(v);
    });
  }

  const x = { libre: null };
  const oculto = s => { const o = clon(s); claves.forEach(k => { o.curvas[k].ver = false; }); o.monton.ver = false; o.monton.k = 0; PARTES.slice(1).forEach(k => { o[k].ver = false; }); return o; };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = oculto(inicial);
      A.ocultarTrazo(ejeX);
      gsap.set(finos, { opacity: 0 });
      gsap.set([raiz, gMa, gCo, gZo, gEn, gPo, ...curvas.map(c => c.g), ...fondos.filter(Boolean).map(f => f.g), ...(gMon ? [gMon] : [])], { opacity: 1 });
      gsap.set([vMa, vCo, vZo, vEn, vPo, coCifraV, zoCifraV, enCifraV, poCifraV, ...curvas.map(c => c.v), ...fondos.filter(Boolean).map(f => f.v), ...(vMon ? [vMon] : [])], { opacity: 0 });
      curvas.forEach(c => { A.ocultarTrazo(c.linea); if (c.tNombre) gsap.set(c.tNombre, { opacity: 0 }); });
      gsap.set(maLinea, { clearProps: 'strokeDasharray,strokeDashoffset' });     /* igual al ir que al volver */
      gsap.set(maRot.t, { clearProps: 'opacity' });
      if (monton) { ladrillos.forEach((l, k) => l.setAttribute('y', yLad[k])); gsap.set(ladrillos, { opacity: 0 }); }
      pintar(vistaDe(st));
    },
    /* el eje se dibuja; después entra lo que el estado inicial muestra */
    entrada(tl, at) {
      A.dibujar(ejeX, tl, at, .7);
      tl.fromTo(finos, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .3);
      _ir(clon(inicial), tl, at + .5);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    /* API */
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    marca(v, tl, at) { x.aplicar({ marca: v }, tl, at); },
    estado: () => clon(st),
    /* las áreas del estado actual (para una frase viva o un texto propio) */
    calculo() {
      const s = st, m = s.marca.perilla ? marcaPerilla(s) : s.marca.v, dm = Math.abs(m - centro), z = s.zona.perilla ? zonaPerilla(s) : geoZona(s.zona.tipo, s.zona.alfa);
      const t = s.colas.tipo;
      return {
        marca: m, centro,
        colas: s.colas.ver ? (t === 'dos' ? (1 - AREA.cdf(centro + dm)) + AREA.cdf(centro - dm) : t === 'derecha' ? 1 - AREA.cdf(m) : AREA.cdf(m)) : null,
        zona: s.zona.ver ? { izquierda: z.oL > 0 ? AREA.cdf(z.lo) : 0, derecha: z.oR > 0 ? 1 - AREA.cdf(z.hi) : 0, criticos: [z.oL > 0 ? z.lo : null, z.oR > 0 ? z.hi : null] } : null,
        entre: s.entre.ver ? AREA.cdf(s.entre.b) - AREA.cdf(s.entre.a) : null,
        potencia: s.potencia.ver && POT ? (z.oR > 0 ? 1 - POT.cdf(z.hi) : 0) + (z.oL > 0 ? POT.cdf(z.lo) : 0) : null
      };
    },
    /* la densidad acumulada de una curva (para JavaScript propio) */
    area(clave, a, b) { const c = porK[clave] || AREA; return c.cdf(b ?? d1) - c.cdf(a ?? d0); }
  });
  return x;
});

/* ======================= utilidades de los esquemas de la meta (K y L) ======================= */
/* texto con <sub> e <i> dentro de un <text> de SVG (los demás tags se quitan) */
function ricoSVG(el, html) {
  el.textContent = '';
  String(html).split(/(<sub>.*?<\/sub>|<i>.*?<\/i>)/).filter(Boolean).forEach(p => {
    const m = p.match(/^<(sub|i)>(.*)<\/\1>$/);
    const t = M.svg('tspan', m ? { class: m[1] === 'sub' ? 'sub' : 'sim' } : {}, el);
    t.textContent = (m ? m[2] : p).replace(/<[^>]+>/g, '');
  });
}
const sinTags = s => String(s).replace(/<[^>]+>/g, '');
/* lista con «|» (o un arreglo, o una ruta) */
const listaBarra = v => { v = leer(v); if (v == null) return []; if (Array.isArray(v)) return v.map(x => String(x).trim()); return String(v).split('|').map(s => s.trim()); };
/* «a=1; b=2», o un objeto (desde un esquema o el JSON) */
const paresDe = v => { v = leer(v); if (v == null) return {}; if (typeof v === 'object' && !Array.isArray(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, String(x)])); return pares(String(v)); };
/* números con los decimales con que se escribieron: «0,05 0,10» → [{v: 0.05, d: 2}, {v: 0.1, d: 2}] */
const conDecimales = v => {
  v = leer(v);
  if (v == null) return [];
  const l = Array.isArray(v) ? v.map(String) : typeof v === 'number' ? [String(v)] : String(v).trim().split(/\s+/);
  return l.filter(Boolean).map(s => ({ v: M.numero(s), d: M.decimales(s) })).filter(o => Number.isFinite(o.v));
};
const ATEN_D = () => (M.lectura || M.leyendo) ? 1 : (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--atenuado')) || .6);
/* una tween absoluta sobre un objeto: pinta ya el final (los verbos del mismo clic miden la figura en su estado nuevo) y,
   antes de que el navegador pinte, vuelve al comienzo para animar desde ahí. Al reconstruir, la tween ya terminó. */
function moverDatos(tl, at, desde, hasta, pinta, dur = .8) {
  const o = Object.assign({}, desde);
  let empezo = false;
  pinta(hasta);
  queueMicrotask(() => { if (!empezo) pinta(desde); });
  tl.fromTo(o, Object.assign({}, desde), Object.assign({}, hasta, { duration: dur, ease: MOV.cambio, immediateRender: false,
    onUpdate: () => { empezo = true; pinta(o); } }), at);
}

/* ======================= K. recta de decisión (esquema de la meta) ======================= */
/* figure.decision (o svg.decision dentro de un svg.diagrama). 3 dic 2026: una recta con cortes que la dividen en zonas,
   cada zona con su veredicto, y puntos o tramos que caen en ellas (p contra α, KMO, RMSEA, cargas, asimetría…). La
   geometría es fija, así la misma recta vuelve igual en cada recorrido de la meta (con data-esquema). */
M.componente('figure.decision, svg.decision', fig => {
  const op = base(fig, 'decision');
  if (!op) return null;
  const quien = quienEs('decision', fig);
  const deTxt = String(op('de') ?? '0'), aTxt = String(op('a') ?? '1');
  const de = num(deTxt, 0), a = num(aTxt, 1);
  if (!(a > de)) { avisar(`${quien}: data-a (${aTxt}) debe ser mayor que data-de (${deTxt})`); return null; }
  const cortes = conDecimales(op('cortes')).filter(c => c.v > de && c.v < a).sort((p, q) => p.v - q.v);
  const extra = conDecimales(op('marcas')).filter(c => c.v >= de && c.v <= a);
  const nZ = cortes.length + 1;
  const nombres = listaBarra(op('zonas')), subs = listaBarra(op('subzonas')), tonos = listaBarra(op('tonos'));
  if (nombres.length > nZ) avisar(`${quien}: hay ${nombres.length} nombres de zona y solo ${nZ} zonas (${cortes.length} cortes)`);
  const TONOS = ['principal', 'secundario', 'tenue', 'fuerte', 'no'];
  const tonoDe = k => { const t = (tonos[k] || (k === 0 && nZ > 1 ? 'principal' : 'tenue')).toLowerCase(); if (!TONOS.includes(t)) { avisar(`${quien}: tono «${t}» (${TONOS.join(', ')})`); return 'tenue'; } return t; };
  const eje = op('eje') != null ? M.t(String(op('eje'))) : '';
  const simbolo = op('simbolo') != null ? String(op('simbolo')) : '';
  const simCorte = op('simboloCorte') != null ? String(op('simboloCorte')) : '';
  const fuente = op('fuente') != null ? M.t(String(op('fuente'))) : '';
  const decFijo = op('decimales') != null ? Math.max(0, Math.round(num(op('decimales'), 2))) : null;
  const partida = conDecimales(op('partida'));
  const [pv, pf] = partida.length === 2 && partida[0].v > de && partida[0].v < a && partida[1].v > 0 && partida[1].v < 1 ? [partida[0].v, partida[1].v] : [NaN, NaN];
  if (partida.length && !Number.isFinite(pv)) avisar(`${quien}: data-partida="${op('partida')}" necesita «valor fracción», con el valor dentro de la recta y la fracción entre 0 y 1`);

  /* los puntos («a=0,035») y los tramos («ic=0,04 0,07») */
  const puntos = Object.entries(paresDe(op('puntos'))).map(([k, s]) => { const c = conDecimales(s)[0]; if (!c) { avisar(`${quien}: el punto «${k}» no tiene un número`); return null; } return { k, cls: nombreClase(k), v: c.v, d: c.d }; }).filter(Boolean);
  const tramos = Object.entries(paresDe(op('tramos'))).map(([k, s]) => { const c = numeros(s); if (c.length !== 2) { avisar(`${quien}: el tramo «${k}» necesita dos números`); return null; } return { k, cls: nombreClase(k), a: Math.min(...c), b: Math.max(...c) }; }).filter(Boolean);
  const porP = Object.fromEntries(puntos.map(p => [p.k, p])), porT = Object.fromEntries(tramos.map(t => [t.k, t]));
  /* GAP C de la Clase 15 (6 dic): el tono de cada punto, los puntos sin cifra y la segunda línea que cambia de papel */
  const TONOS_P = ['principal', 'secundario', 'tinta'];
  Object.entries(paresDe(op('tonosPuntos'))).forEach(([k, t]) => {
    t = String(t).trim().toLowerCase();
    if (!porP[k]) avisar(`${quien}: data-tonos-puntos nombra «${k}», que no es un punto`);
    else if (!TONOS_P.includes(t)) avisar(`${quien}: tono de punto «${t}» (${TONOS_P.join(', ')})`);
    else porP[k].tono = t;
  });
  const sinCifra = String(op('sinCifra') ?? '').trim().split(/[\s,|]+/).filter(Boolean);
  if (sinCifra.some(k => /^tod[oa]s?$/i.test(k))) puntos.forEach(p => { p.sinCifra = true; });
  else sinCifra.forEach(k => { if (porP[k]) porP[k].sinCifra = true; else avisar(`${quien}: data-sin-cifra nombra «${k}», que no es un punto`); });
  /* subzonas=… en un estado: una referencia a DATOS (con «|») o los textos separados con «/» (el «|» separa estados) */
  const leerSubs = v => { v = String(v ?? '').trim(); return /^DATOS\./.test(v) || v.includes('|') ? listaBarra(v) : v.split('/').map(x => x.trim()); };
  const subsAlt = estadosDe(op).flatMap(e => Object.entries(e).filter(([k]) => k.trim() === 'subzonas').map(([, v]) => leerSubs(v)));

  /* ---------- la escala: lineal o partida (hasta pv ocupa la fracción pf del eje) ---------- */
  const W = num(op('ancho'), 960), MG = 8, izq = MG + 18, Wa = W - 2 * izq;
  const fr = v => { v = Math.max(de, Math.min(a, v)); return Number.isFinite(pv) ? (v <= pv ? (v - de) / (pv - de) * pf : pf + (v - pv) / (a - pv) * (1 - pf)) : (v - de) / (a - de); };
  const X = v => izq + fr(v) * Wa;
  const limites = [de, ...cortes.map(c => c.v), a];
  const zonaDe = v => { for (let k = 0; k < nZ; k++) if (v < limites[k + 1] || k === nZ - 1) return k; return nZ - 1; };
  const fmtN = (v, d) => (Math.abs(v) < 1e-12 ? '0' : M.fmt(v, d));

  /* ---------- los nombres de las zonas: centrados en su zona; si chocan con el vecino, el de la zona más angosta sube ---------- */
  const FN = SANS(28, 600), FS = SANS(26);
  const zonas = Array.from({ length: nZ }, (_, k) => {
    const x0 = X(limites[k]), x1 = X(limites[k + 1]);
    const nombre = nombres[k] ? M.t(nombres[k]) : '', sub = subs[k] ? M.t(subs[k]) : '';
    const w = Math.max(nombre ? ancho(sinTags(nombre), FN) : 0, sub ? ancho(sinTags(sub), FS) : 0,
      ...subsAlt.map(l => l[k] ? ancho(sinTags(M.t(l[k])), FS) : 0));
    const c = Math.max(MG + w / 2, Math.min(W - MG - w / 2, (x0 + x1) / 2));
    return { k, x0, x1, nombre, sub, w, c, tono: tonoDe(k), arriba: false };
  });
  for (let k = 0; k + 1 < nZ; k++) {
    const p = zonas[k], q = zonas[k + 1];
    if (!p.w || !q.w || p.arriba || q.arriba) continue;
    if (p.c + p.w / 2 + 16 > q.c - q.w / 2) { const n = (p.x1 - p.x0) <= (q.x1 - q.x0) ? p : q; n.arriba = true; }
  }
  zonas.forEach(z => { if (z.arriba && z.sub) avisar(`${quien}: la zona ${z.k + 1} es muy angosta para su nombre y su segunda línea; la segunda línea no se muestra`); });

  /* ---------- las rayas y sus números: los cortes primero, después los extremos, el valor de la partida y las marcas ---------- */
  const rayas = [];
  const agregar = (v, d, prio, corte) => { if (!rayas.some(r => Math.abs(r.v - v) < 1e-9)) rayas.push({ v, d, prio, corte }); else if (corte) Object.assign(rayas.find(r => Math.abs(r.v - v) < 1e-9), { corte: true, prio, d }); };
  cortes.forEach(c => agregar(c.v, c.d, 3, true));
  agregar(de, M.decimales(deTxt), 2, false); agregar(a, M.decimales(aTxt), 2, false);
  if (Number.isFinite(pv)) agregar(pv, partida[0].d, 1, false);
  extra.forEach(c => agregar(c.v, c.d, 0, false));
  const FNUM = MONO(26);
  rayas.forEach(r => {
    r.x = X(r.v);
    r.txt = fmtN(r.v, r.d);
    r.sim = r.corte && simCorte ? simCorte : '';
    r.w = (r.sim ? ancho(r.sim, SERIF(30)) + ancho(' = ', FNUM) : 0) + ancho(r.txt, FNUM);
    r.ancla = Math.abs(r.v - de) < 1e-9 ? 'inicio' : Math.abs(r.v - a) < 1e-9 ? 'fin' : '';
    r.l = r.ancla === 'inicio' ? r.x : r.ancla === 'fin' ? r.x - r.w : r.x - r.w / 2;
  });
  const conNumero = [];
  [...rayas].sort((p, q) => q.prio - p.prio).forEach(r => { if (!conNumero.some(o => r.l < o.l + o.w + 14 && o.l < r.l + r.w + 14)) conNumero.push(r); });

  /* ---------- las filas, de arriba abajo ---------- */
  const conPuntos = puntos.length > 0 || tramos.length > 0, conArriba = zonas.some(z => z.arriba);
  let y = MG;
  const yEje = eje ? y + 16 : null; if (eje) y += 46;
  const yArr = (conPuntos || conArriba) ? y + 20 : null; if (conPuntos || conArriba) y += 52;
  const yB = y, yA = yB + 22; y = yB + 44;
  const yNum = y + 30; y = yNum + 18;
  const hayNombres = zonas.some(z => z.nombre && !z.arriba), haySubs = zonas.some(z => z.sub && !z.arriba);
  const yZ = hayNombres ? y + 34 : null; if (hayNombres) y += 50;
  const yS = haySubs ? y + 22 : null; if (haySubs) y += 44;
  const yF = fuente ? y + 26 : null; if (fuente) y += 44;
  const H = y + MG;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-decision');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const fijos = [];
  if (eje) { const t = texto(raiz, MG, yEje, '', 'nombre-eje inicio'); ricoSVG(t, eje); fijos.push(t); }
  const gZonas = zonas.map(z => {
    const g = M.svg('g', { class: `zona z${z.k + 1} tono-${z.tono}` }, raiz);
    if (z.tono !== 'no') z.banda = M.svg('rect', { class: 'banda', x: r1(z.x0), y: r1(yB), width: r1(Math.max(0, z.x1 - z.x0)), height: 44 }, g);
    if (z.nombre) {
      if (z.arriba) {
        const der = z.x0 + 8 + z.w > W - MG, gx = der ? z.x1 : z.x0;
        M.svg('path', { class: 'guia', d: `M${r1(gx)} ${r1(yB)} V${r1(yArr + 16)}` }, g);
        z.tNombre = texto(g, der ? gx - 8 : gx + 8, yArr, '', 'nombre-zona ' + (der ? 'fin' : 'inicio'));
      } else z.tNombre = texto(g, z.c, yZ, '', 'nombre-zona');
      ricoSVG(z.tNombre, z.nombre);
    }
    if (z.sub && !z.arriba) { z.tSub = texto(g, z.c, yS, '', 'subzona'); ricoSVG(z.tSub, z.sub); }
    z.g = g;
    return g;
  });
  const gEje = M.svg('g', { class: 'ejes' }, raiz);
  const linea = M.svg('line', { class: 'eje', x1: r1(izq), y1: r1(yA), x2: r1(izq + Wa), y2: r1(yA) }, gEje);
  rayas.forEach(r => {
    const raya = r.corte ? M.svg('line', { class: 'corte', x1: r1(r.x), y1: r1(yB - 10), x2: r1(r.x), y2: r1(yB + 54) }, gEje)
      : M.svg('line', { class: 'marca-eje', x1: r1(r.x), y1: r1(yA - 12), x2: r1(r.x), y2: r1(yA + 12) }, gEje);
    fijos.push(raya);
    if (!conNumero.includes(r)) return;
    const t = M.svg('text', { class: 'numero' + (r.corte ? ' cifra-corte' : '') + (r.ancla ? ' ' + r.ancla : ''), x: r1(r.x), y: r1(yNum) }, gEje);
    if (r.sim) { M.svg('tspan', { class: 'sim' }, t).textContent = r.sim; M.svg('tspan', {}, t).textContent = ' = ' + r.txt; }
    else t.textContent = r.txt;
    fijos.push(t);
  });
  if (Number.isFinite(pv)) {
    /* la marca del tramo partido: el eje se corta un poco a la derecha del valor y lleva dos barras */
    const xb = X(pv) + Math.min(18, (X(a) - X(pv)) / 4);
    fijos.push(M.svg('rect', { class: 'corte-eje', x: r1(xb - 7), y: r1(yA - 4), width: 14, height: 8 }, gEje));
    fijos.push(M.svg('path', { class: 'partida', d: `M${r1(xb - 13)} ${r1(yA + 11)} L${r1(xb - 3)} ${r1(yA - 11)} M${r1(xb + 3)} ${r1(yA + 11)} L${r1(xb + 13)} ${r1(yA - 11)}` }, gEje));
  }
  if (fuente) fijos.push(texto(raiz, MG, yF, fuente, 'fuente inicio'));
  zonas.forEach(z => { if (z.tNombre) fijos.push(z.tNombre); if (z.tSub) fijos.push(z.tSub); });
  const guias = [...svg.querySelectorAll('path.guia')];
  fijos.push(...guias);

  /* los tramos, debajo de los puntos */
  tramos.forEach(t => {
    t.g = M.svg('g', { class: `tramo k-${t.cls}` }, raiz);
    t.linea = M.svg('line', { class: 'tramo', y1: r1(yA), y2: r1(yA) }, t.g);
    t.bordes = [M.svg('line', { class: 'borde-tramo', y1: r1(yA - 16), y2: r1(yA + 16) }, t.g), M.svg('line', { class: 'borde-tramo', y1: r1(yA - 16), y2: r1(yA + 16) }, t.g)];
  });
  const FV = MONO(28);
  puntos.forEach(p => {
    p.g = M.svg('g', { class: `punto k-${p.cls}` + (p.tono ? ` tono-${p.tono}` : '') + (p.sinCifra ? ' sin-cifra' : '') }, raiz);
    p.c = M.svg('circle', { class: 'punto', cx: r1(X(p.v)), cy: r1(yA), r: 15 }, p.g);
    p.t = M.svg('text', { class: 'valor', x: 0, y: r1(yArr) }, p.g);
    p.ts = M.svg('tspan', { class: 'sim' }, p.t); p.tr = M.svg('tspan', {}, p.t);
  });
  /* ---------- el punto que se arrastra (ronda 2, 6 dic): la perilla y la recta en una sola línea ---------- */
  const arrK = op('arrastrar') != null ? String(op('arrastrar')).trim() : '', arrP = arrK ? porP[arrK] : null;
  if (arrK && !arrP) avisar(`${quien}: data-arrastrar="${arrK}" no es uno de sus puntos (${puntos.map(p => p.k).join(', ') || 'no hay'})`);
  const arr = { mano: null, clave: '', tween: null, arrastrando: false, libre: false, oyentes: new Set(), ultimo: null };
  const arrTxt = [String(op('arrastrarDe') ?? deTxt), String(op('arrastrarA') ?? aTxt)];
  const arrLim = [Math.max(de, num(arrTxt[0], de)), Math.min(a, num(arrTxt[1], a))];
  const arrDec = arrP ? Math.max(0, Math.round(num(op('arrastrarDecimales'), Math.max(arrP.d || 0, ...arrTxt.map(M.decimales))))) : 0;
  const limitar = v => Math.max(arrLim[0], Math.min(arrLim[1], v));
  /* de la fracción del eje al valor (la inversa de fr, con el tramo partido) */
  const inv = f => { f = Math.max(0, Math.min(1, f)); return Number.isFinite(pv) ? (f <= pf ? de + f / pf * (pv - de) : pv + (f - pf) / (1 - pf) * (a - pv)) : de + f * (a - de); };
  if (arrP) {
    arrP.g.classList.add('arrastrable');
    arrP.aro = M.svg('circle', { class: 'aro', cy: r1(yA), r: 24 }, arrP.g);
    arrP.toque = M.svg('circle', { class: 'toque', cy: r1(yA), r: 34 }, arrP.g);
    arrP.g.setAttribute('role', 'slider');
    arrP.g.setAttribute('aria-label', sinTags(eje || simbolo || M.t('valor')));
    arrP.g.setAttribute('aria-valuemin', String(arrLim[0])); arrP.g.setAttribute('aria-valuemax', String(arrLim[1]));
  }
  const pintarTramo = (t, o) => {
    const x1 = X(o.a), x2 = X(o.b);
    Object.entries({ x1, x2 }).forEach(([k, n]) => t.linea.setAttribute(k, r1(n)));
    [x1, x2].forEach((xx, i) => { t.bordes[i].setAttribute('x1', r1(xx)); t.bordes[i].setAttribute('x2', r1(xx)); });
  };
  const etiqueta = (p, v) => {
    const d = decFijo ?? p.d ?? 2;
    const resto = v >= 0 && v < .001 && de >= 0 && d >= 3 ? '< ' + M.fmt(.001, 3) : (simbolo ? '= ' : '') + fmtN(v, d);
    return { sim: simbolo, resto: (simbolo ? ' ' : '') + resto };
  };
  const cursiva = /^\p{L}[\d²]?$/u.test(simbolo);
  const anchoEt = e => (e.sim ? ancho(e.sim, cursiva ? SERIF(32) : SANS(28, 600)) : 0) + ancho(e.resto, FV);
  const pintarPunto = (p, o) => {
    const x = X(o.v), e = etiqueta(p, o.v), w = anchoEt(e);
    p.c.setAttribute('cx', r1(x));
    if (p.aro) { p.aro.setAttribute('cx', r1(x)); p.toque.setAttribute('cx', r1(x)); p.g.setAttribute('aria-valuenow', String(+o.v.toFixed(arrDec))); }
    p.ts.textContent = e.sim; p.tr.textContent = e.resto;
    p.ts.setAttribute('class', cursiva ? 'sim' : 'nom');
    p.t.setAttribute('x', r1(Math.max(MG + w / 2, Math.min(W - MG - w / 2, x))));
    p.lx = [Math.max(MG, Math.min(W - MG - w, x - w / 2)), w];
  };

  /* ---------- los estados ---------- */
  const claves = [...puntos.map(p => p.k), ...tramos.map(t => t.k)];
  const lista = v => {
    const l = String(v ?? '').trim().split(/[\s,|]+/).filter(Boolean);
    if (l.some(k => /^tod[oa]s?$/i.test(k))) return claves;
    return l.filter(k => { if (porP[k] || porT[k]) return true; avisar(`${quien}: «${k}» no es un punto ni un tramo (${claves.join(', ') || 'no hay'})`); return false; });
  };
  const CLAVES_E = ['entra', 'sale', 'atenuar', 'realzar', 'tramo', 'zona', 'subzonas', 'ver'];
  const normal = e => {
    const o = { mover: {} };
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (porP[k]) { const n = num(v, NaN); if (Number.isFinite(n)) o.mover[k] = n; else avisar(`${quien}: ${k}=«${v}» no es un número`); continue; }
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')} o el nombre de un punto)`); continue; }
      if (k === 'entra' || k === 'sale' || k === 'atenuar' || k === 'realzar') o[k] = lista(v);
      else if (k === 'tramo') { const p = v.split(/\s+/), c = numeros(p.slice(1).join(' ')); if (porT[p[0]] && c.length === 2) o.tramo = [p[0], Math.min(...c), Math.max(...c)]; else avisar(`${quien}: tramo=«${v}» (clave a b)`); }
      else if (k === 'zona') { if (/^(auto|no)$/i.test(v)) o.zona = v.toLowerCase(); else { const n = Math.round(num(v, NaN)); if (n >= 1 && n <= nZ) o.zona = n; else avisar(`${quien}: zona=«${v}» (auto, no o de 1 a ${nZ})`); } }
      else if (k === 'ver') o.ver = si(v, true);
      else if (k === 'subzonas') { const l = leerSubs(v); if (zonas.some(z => z.tSub)) o.subzonas = l; else avisar(`${quien}: subzonas=… necesita data-subzonas al construir (la fila de la segunda línea)`); }
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const entran = new Set(estados.flatMap(e => e.entra || []));
  const clon = s => JSON.parse(JSON.stringify(s));
  const valido = (s, k) => k && s.p[k] && s.p[k].ver && !s.p[k].aten;
  const inicial = {
    ver: true, zona: op('zona') != null ? String(op('zona')).trim().toLowerCase() : 'auto', ultimo: null, n: 0,
    subs: zonas.map(z => z.sub || ''),
    p: Object.fromEntries(puntos.map(p => [p.k, { ver: !entran.has(p.k), aten: false, v: p.v }])),
    t: Object.fromEntries(tramos.map(t => [t.k, { ver: !entran.has(t.k), aten: false, a: t.a, b: t.b }]))
  };
  if (/^\d+$/.test(inicial.zona)) inicial.zona = +inicial.zona;
  inicial.ultimo = puntos.map(p => p.k).filter(k => inicial.p[k].ver).pop() || null;
  function siguiente(s0, e) {
    const s = clon(s0);
    s.n = (s0.n || 0) + 1;
    /* un punto y un tramo pueden compartir clave (el RMSEA y su intervalo): entran, salen y se atenúan juntos */
    const ambos = (k, f) => [s.p[k], s.t[k]].filter(Boolean).forEach(f);
    (e.entra || []).forEach(k => { ambos(k, o => { o.ver = true; }); if (s.p[k]) s.ultimo = k; });
    (e.sale || []).forEach(k => ambos(k, o => { o.ver = false; }));
    (e.atenuar || []).forEach(k => ambos(k, o => { o.aten = true; }));
    (e.realzar || []).forEach(k => ambos(k, o => { o.aten = false; }));
    Object.entries(e.mover || {}).forEach(([k, v]) => { s.p[k].v = v; s.ultimo = k; });
    if (e.tramo) { const [k, x0, x1] = e.tramo; Object.assign(s.t[k], { a: x0, b: x1 }); }
    if (e.zona != null) s.zona = e.zona;
    if (e.subzonas) s.subs = zonas.map((z, k) => e.subzonas[k] != null ? M.t(e.subzonas[k]) : s.subs[k]);
    if (e.ver != null) s.ver = e.ver;
    if (!valido(s, s.ultimo)) s.ultimo = puntos.map(p => p.k).filter(k => valido(s, k)).pop() || null;
    return s;
  }
  /* la zona encendida: la del último punto (zona=auto), una fija o ninguna; las demás bajan al 60 % */
  const activa = s => s.zona === 'no' ? -1 : typeof s.zona === 'number' ? s.zona - 1 : s.ultimo ? zonaDe(s.p[s.ultimo].v) : -1;
  /* dos rótulos de valor que chocan: se queda el del punto que no está atenuado (o el último) */
  const tapados = s => {
    const vis = puntos.filter(p => s.p[p.k].ver && !p.sinCifra);
    const caja = p => { const e = etiqueta(p, s.p[p.k].v), w = anchoEt(e), x = X(s.p[p.k].v); const l = Math.max(MG, Math.min(W - MG - w, x - w / 2)); return [l, l + w]; };
    const out = new Set();
    vis.forEach((p, i) => vis.slice(i + 1).forEach(q => {
      const [a0, a1] = caja(p), [b0, b1] = caja(q);
      if (a0 < b1 + 12 && b0 < a1 + 12) out.add(s.p[p.k].aten && !s.p[q.k].aten ? p.k : s.p[q.k].aten && !s.p[p.k].aten ? q.k : (p.k === s.ultimo ? q.k : p.k));
    }));
    return out;
  };

  let st = null;
  const oculto = s => { const o = clon(s); puntos.forEach(p => { o.p[p.k].ver = false; }); tramos.forEach(t => { o.t[t.k].ver = false; }); o.ultimo = null; return o; };
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a === b) return; tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  /* ---------- arrastrar: guiado hasta el último estado que mueve el punto; después queda libre ---------- */
  const ultimoMov = arrP ? estados.reduce((u, e, i) => (e.mover && e.mover[arrK] != null ? i : u), -1) : -1;
  const libreDe = s => !!arrP && s.ver && s.p[arrK].ver && !s.p[arrK].aten && (s.n || 0) > ultimoMov;
  const ESTATICO_D = new URLSearchParams(location.search).has('estatico');
  const claveEst = () => { try { const e = M.estado(); return e.diapositiva + '.' + e.paso; } catch (err) { return ''; } };
  /* el estado con lo hecho a mano encima */
  const efectivo = () => { if (!arrP || arr.mano == null || !st) return st; const s = clon(st); s.p[arrK].v = arr.mano; if (valido(s, arrK)) s.ultimo = arrK; return s; };
  const zonasYa = s => { const n = ATEN_D(), k = activa(s); zonas.forEach(z => { gsap.set(z.g, { opacity: k >= 0 && z.k !== k ? n : 1 }); z.g.classList.toggle('activa', z.k === k); }); };
  /* el valor se emite como el de una perilla: a los oyentes de escuchar() y con el evento «motor:perilla» en la figura */
  const emitirArr = (v, origen, final) => {
    if (!arrP) return;
    const d = { valor: +v.toFixed(arrDec), indice: null, posicion: v, origen, final, instantaneo: !!M.instantaneo, perilla: fig, figura: fig, punto: arrK };
    arr.ultimo = d;
    arr.oyentes.forEach(fn => { try { fn(d.valor, d); } catch (err) { console.error(err); } });
    fig.dispatchEvent(new CustomEvent('motor:perilla', { detail: d, bubbles: true }));
  };
  const ponerLibre = (v, latir) => {
    if (!arrP) return;
    v = v && !(M.lectura || M.leyendo);
    arr.libre = v;
    arrP.g.classList.toggle('libre', v);
    if (v) { arrP.g.setAttribute('data-interactivo', ''); arrP.g.setAttribute('tabindex', '0'); } else { arrP.g.removeAttribute('data-interactivo'); arrP.g.removeAttribute('tabindex'); }
    /* el latido es solo para la clase en vivo (no es estado) */
    if (v && latir && !M.instantaneo && !PRUEBA && !ESTATICO_D && fig.closest('.diapositiva.on, section.secuencia.on')) {
      arrP.g.classList.add('recien');
      gsap.delayedCall(.7, () => arrP.g.classList.remove('recien'));
    }
  };
  const soltarArr = () => { if (arr.tween) { arr.tween.kill(); arr.tween = null; } };
  const ponerMano = (v, final) => {
    arr.mano = limitar(v); arr.clave = claveEst();
    pintarPunto(arrP, { v: arr.mano });
    zonasYa(efectivo());
    emitirArr(arr.mano, 'mano', final);
    if (final) fig.dispatchEvent(new CustomEvent('decision:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) }));
  };
  /* lo hecho a mano dura hasta el próximo cambio de paso: el punto vuelve a su valor */
  const volverArr = () => {
    soltarArr();
    if (arr.mano == null || !st) return;
    const fin = st.p[arrK].v, o = { v: arr.mano }, cerrar = () => { arr.tween = null; arr.mano = null; pintarPunto(arrP, { v: fin }); zonasYa(st); emitirArr(fin, 'vuelta', true); };
    if (M.instantaneo || !fig.closest('.diapositiva.on, section.secuencia.on')) { cerrar(); return; }
    arr.tween = gsap.to(o, { v: fin, duration: .6, ease: MOV.cambio, onUpdate: () => { arr.mano = o.v; pintarPunto(arrP, o); emitirArr(o.v, 'vuelta', false); }, onComplete: cerrar });
  };
  if (arrP) {
    const g = arrP.g;
    let dx = 0;
    const aValor = e => { const m = svg.getScreenCTM(); if (!m || !m.a) return null; return inv(((e.clientX - m.e) / m.a - dx - izq) / Wa); };
    g.addEventListener('pointerdown', e => {
      if (!arr.libre || e.button > 0) return;
      e.preventDefault(); e.stopPropagation();
      soltarArr(); pararLibre(x);
      const m = svg.getScreenCTM(), actual = arr.mano ?? st.p[arrK].v;
      dx = m && m.a ? (e.clientX - m.e) / m.a - X(actual) : 0;
      if (Math.abs(dx) > 34) dx = 0;
      arr.arrastrando = true; g.classList.add('arrastrando');
      try { g.setPointerCapture(e.pointerId); } catch (err) { /* sin captura, sigue con los eventos del elemento */ }
    });
    g.addEventListener('pointermove', e => { if (!arr.arrastrando) return; const v = aValor(e); if (v != null) ponerMano(v, false); });
    const soltar = e => {
      if (!arr.arrastrando) return;
      arr.arrastrando = false; g.classList.remove('arrastrando');
      const v = aValor(e);
      ponerMano(v != null ? v : (arr.mano ?? st.p[arrK].v), true);
      g.blur();
    };
    g.addEventListener('pointerup', soltar);
    g.addEventListener('pointercancel', soltar);
    g.addEventListener('click', e => e.stopPropagation());
    /* con el teclado: las flechas mueven el punto un 1 % de la recta (con Mayús, un 5 %); Inicio y Fin, a los límites */
    g.addEventListener('keydown', e => {
      if (!arr.libre) return;
      const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key], actual = arr.mano ?? st.p[arrK].v;
      let v = null;
      if (s) v = inv(fr(actual) + s * (e.shiftKey ? .05 : .01));
      else if (e.key === 'Home') v = arrLim[0];
      else if (e.key === 'End') v = arrLim[1];
      else if (e.key === 'Escape' || e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); g.blur(); return; }
      if (v == null) return;
      e.stopPropagation(); e.preventDefault();
      soltarArr();
      ponerMano(v, true);
    });
    document.addEventListener('motor:cambio', () => {
      if (arr.mano == null || arr.clave === claveEst()) return;
      /* si este cambio trae un estado de la figura, _ir ya partió de lo hecho a mano; si no, el punto vuelve solo */
      queueMicrotask(() => { if (arr.mano != null && !arr.arrastrando && arr.clave !== claveEst()) volverArr(); });
    });
  }
  const _ir = (s1, tl, at) => {
    let s0 = st;
    /* lo hecho a mano es el punto de partida del cambio */
    if (arrP && arr.mano != null) { s0 = efectivo(); soltarArr(); arr.mano = null; }
    st = s1;
    const n = ATEN_D();
    if (arrP) { const l0 = libreDe(s0), l1 = libreDe(s1); tl.call(ponerLibre, [l1, !l0], at + (l1 && !l0 ? .8 : 0)); }
    if (s0.ver !== s1.ver) fundir(raiz, s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    /* las zonas: la encendida queda entera y su nombre en negrilla; las demás bajan al 60 % */
    const z0 = activa(s0), z1 = activa(s1);
    zonas.forEach(z => {
      const a0 = z0 >= 0 && z.k !== z0 ? n : 1, a1 = z1 >= 0 && z.k !== z1 ? n : 1;
      fundir(z.g, a0, a1, tl, at);
      if ((z0 === z.k) !== (z1 === z.k)) tl.call(() => z.g.classList.toggle('activa', z1 === z.k), null, at + .2);
    });
    /* la segunda línea cambia de papel con un fundido (el mismo objeto en otro papel: «se cumple» o «es significativo») */
    zonas.forEach((z, k) => {
      if (!z.tSub || s0.subs[k] === s1.subs[k]) return;
      tl.to(z.tSub, { opacity: 0, duration: .2 }, at);
      tl.call(() => ricoSVG(z.tSub, s1.subs[k]), null, at + .2);
      tl.to(z.tSub, { opacity: 1, duration: .3 }, at + .22);
    });
    /* los tramos: el que entra crece desde su punto (o desde su centro); el que cambia viaja */
    tramos.forEach(t => {
      const a0 = s0.t[t.k], b = s1.t[t.k];
      if (!a0.ver && b.ver) {
        const p = porP[t.k], c = p && s1.p[t.k] && s1.p[t.k].ver ? s1.p[t.k].v : (b.a + b.b) / 2;
        tl.set(t.g, { opacity: 1 }, at);
        moverDatos(tl, at + .1, { a: c, b: c }, { a: b.a, b: b.b }, o => pintarTramo(t, o), .8);
      } else if (a0.ver && b.ver && (a0.a !== b.a || a0.b !== b.b)) moverDatos(tl, at, { a: a0.a, b: a0.b }, { a: b.a, b: b.b }, o => pintarTramo(t, o));
      else if (a0.ver && !b.ver) fundir(t.g, 1, 0, tl, at, .35);
      if (b.ver) fundir(t.g, a0.ver && a0.aten ? n : 1, b.aten ? n : 1, tl, at + (a0.ver ? 0 : .1));
    });
    /* los puntos: el que entra crece en su lugar; el que cambia viaja y su cifra cuenta (ESCALAR) */
    const tap0 = tapados(s0), tap1 = tapados(s1);
    puntos.forEach(p => {
      const a0 = s0.p[p.k], b = s1.p[p.k];
      if (!a0.ver && b.ver) {
        pintarPunto(p, { v: b.v });
        tl.call(() => { pintarPunto(p, { v: b.v }); if (p === arrP) emitirArr(b.v, 'paso', true); }, null, at);
        tl.fromTo(p.g, { opacity: 0 }, { opacity: b.aten ? n : 1, duration: .4, immediateRender: false }, at);
        tl.fromTo(p.c, { attr: { r: 4 } }, { attr: { r: 15 }, duration: .45, ease: 'power3.out', immediateRender: false }, at);
      } else if (a0.ver && !b.ver) fundir(p.g, a0.aten ? n : 1, 0, tl, at, .35);
      else if (b.ver) {
        if (a0.v !== b.v) {
          moverDatos(tl, at, { v: a0.v }, { v: b.v }, o => { pintarPunto(p, o); if (p === arrP) emitirArr(o.v, 'paso', false); });
          if (p === arrP) tl.call(() => emitirArr(b.v, 'paso', true), null, at + .8);
        }
        fundir(p.g, a0.aten ? n : 1, b.aten ? n : 1, tl, at);
      }
      const r0 = a0.ver && !tap0.has(p.k) && !p.sinCifra ? 1 : 0, r1_ = b.ver && !tap1.has(p.k) && !p.sinCifra ? 1 : 0;
      if (b.ver && r0 !== r1_) fundir(p.t, a0.ver ? r0 : 1, r1_, tl, at, .3);
    });
    tl.call(() => fig.dispatchEvent(new CustomEvent('decision:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) })), null, at + .8);
  };

  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      soltarArr(); arr.mano = null; arr.arrastrando = false;
      if (arrP) { arrP.g.classList.remove('arrastrando', 'recien'); ponerLibre(false, false); }
      st = oculto(inicial);
      A.ocultarTrazo(linea);
      gsap.set(fijos, { opacity: 0 });
      gsap.set([raiz, ...zonas.map(z => z.g)], { opacity: 1 });
      zonas.forEach(z => z.g.classList.remove('activa'));
      if (zonas.some(z => z.banda)) gsap.set(zonas.filter(z => z.banda).map(z => z.banda), { opacity: 0 });
      zonas.forEach(z => { if (z.tSub) { ricoSVG(z.tSub, z.sub); gsap.set(z.tSub, { opacity: 1 }); } });
      puntos.forEach(p => { gsap.set(p.g, { opacity: 0 }); gsap.set(p.t, { opacity: p.sinCifra ? 0 : 1 }); p.c.setAttribute('r', 15); pintarPunto(p, { v: p.v }); });
      tramos.forEach(t => { gsap.set(t.g, { opacity: 0 }); pintarTramo(t, { a: t.a, b: t.b }); });
      if (arrP) emitirArr(arrP.v, 'reinicio', true);
    },
    /* el eje se dibuja, las zonas se tiñen, después las rayas, los números y los nombres; al final, el estado inicial */
    entrada(tl, at) {
      A.dibujar(linea, tl, at, .7);
      const bandas = zonas.filter(z => z.banda).map(z => z.banda);
      if (bandas.length) tl.fromTo(bandas, { opacity: 0 }, { opacity: 1, duration: .5, stagger: .1, immediateRender: false }, at + .3);
      tl.fromTo(fijos, { opacity: 0 }, { opacity: 1, duration: .4, stagger: .02, immediateRender: false }, at + .4);
      _ir(clon(inicial), tl, at + .8);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); soltarArr(); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a2) => _ir(siguiente(st, nn), t, a2)); },
    estado: () => clon(st),
    /* el punto arrastrable, como una perilla: fn(valor, d) ya y en cada cambio (estado, arrastre, teclado, vuelta);
       d = { valor, posicion, origen: 'reinicio' | 'paso' | 'mano' | 'vuelta', final, instantaneo, perilla: la figura } */
    escuchar(fn) { arr.oyentes.add(fn); if (arr.ultimo) fn(arr.ultimo.valor, arr.ultimo); return () => arr.oyentes.delete(fn); },
    /* lleva el punto a un valor como si se arrastrara (dura hasta el próximo cambio de paso) */
    poner(v) { if (arrP && st) { soltarArr(); ponerMano(num(v, st.p[arrK].v), true); } },
    /* la zona encendida y la de cada punto (para una frase viva o un texto propio), con lo hecho a mano */
    calculo() {
      const s = efectivo(), k = s ? activa(s) : -1;
      return { zona: k >= 0 ? k + 1 : null, nombre: k >= 0 ? sinTags(zonas[k].nombre) : null,
        puntos: Object.fromEntries(puntos.map(p => [p.k, s ? { v: s.p[p.k].v, zona: zonaDe(s.p[p.k].v) + 1, ver: s.p[p.k].ver } : null])) };
    }
  });
  return x;
});

/* ======================= L. marco de hipótesis (esquema de la meta) ======================= */
/* figure.hipotesis (3 dic 2026): dos afirmaciones en competencia, H0 y H1, en dos cajas con su enunciado y su forma
   simbólica, y la decisión entre ellas. Sin tachar (decisión del docente, 3 dic): si se rechaza, H0 baja al 60 % con
   «se rechaza» y H1 toma el principal con «los datos la respaldan»; si no se rechaza, H0 queda con «no se rechaza» y H1
   baja al 60 % con «sin evidencia suficiente». Es HTML, así el texto se acomoda solo. */
M.componente('figure.hipotesis', fig => {
  const op = base(fig, 'hipotesis');
  if (!op) return null;
  const quien = quienEs('hipotesis', fig);
  const nombres = listaBarra(op('nombres') ?? 'H<sub>0</sub> | H<sub>1</sub>');
  const simbolos = listaBarra(op('simbolos') ?? '');
  const SELLOS = ['se rechaza', 'los datos la respaldan', 'no se rechaza', 'sin evidencia suficiente'];
  const sellosOp = listaBarra(op('sellos') ?? '');
  const sello = i => M.t(sellosOp[i] || SELLOS[i]);
  const forma = /^pila$/i.test(String(op('forma') ?? '').trim()) ? 'pila' : 'lado';
  fig.classList.add('d-hip', 'forma-' + forma);
  const textoIni = { h0: String(op('h0') ?? ''), h1: String(op('h1') ?? ''), s0: simbolos[0] || '', s1: simbolos[1] || '' };
  if (!textoIni.h0 || !textoIni.h1) avisar(`${quien}: faltan los enunciados (data-h0 y data-h1)`);
  const nuevo = (tag, cls, padre) => { const e = document.createElement(tag); e.className = cls; padre.append(e); return e; };
  [...fig.children].forEach(c => { if (!c.matches('script, figcaption')) c.remove(); });
  const cols = ['h0', 'h1'].map((h, i) => {
    const col = nuevo('div', `h-col ${h}`, fig);
    const caja = nuevo('div', 'h-caja', col);
    nuevo('p', 'h-nombre', caja).innerHTML = M.t(nombres[i] || (i ? 'H<sub>1</sub>' : 'H<sub>0</sub>'));
    const en = nuevo('p', 'h-enunciado', caja), si_ = nuevo('p', 'h-simbolo', caja), se = nuevo('p', 'h-sello', col);
    return { h, col, caja, en, si: si_, se };
  });
  const figcap = fig.querySelector(':scope > figcaption');
  if (figcap) fig.append(figcap);

  const CLAVES_E = ['foco', 'decision', 'h0', 'h1', 's0', 's1', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'foco') { if (/^(h0|h1|no)$/i.test(v)) o.foco = v.toLowerCase(); else avisar(`${quien}: foco=«${v}» (h0, h1 o no)`); }
      else if (k === 'decision') { if (/^(rechaza|mantiene|no)$/i.test(v)) o.decision = v.toLowerCase(); else avisar(`${quien}: decision=«${v}» (rechaza, mantiene o no)`); }
      else if (k === 'ver') o.ver = si(v, true);
      else o[k] = v;
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const inicial = Object.assign({ ver: true, foco: 'no', decision: 'no' }, textoIni);
  {
    const e = {};
    if (op('foco') != null) e.foco = op('foco');
    if (op('decision') != null) e.decision = op('decision');
    Object.assign(inicial, normal(e));
  }
  const siguiente = (s0, e) => Object.assign(clon(s0), e);
  /* lo que se ve en cada caja: atenuada, en foco y su sello */
  const vista = s => {
    const d = s.decision;
    return {
      h0: { aten: d === 'rechaza' || (d === 'no' && s.foco === 'h1'), foco: d === 'no' && s.foco === 'h0', sello: d === 'rechaza' ? sello(0) : d === 'mantiene' ? sello(2) : '' },
      h1: { aten: d === 'mantiene' || (d === 'no' && s.foco === 'h0'), foco: d === 'rechaza' || (d === 'no' && s.foco === 'h1'), sello: d === 'rechaza' ? sello(1) : d === 'mantiene' ? sello(3) : '' }
    };
  };
  const pintarTexto = (c, s) => {
    c.en.innerHTML = M.t(s[c.h]);
    const sim = s[c.h === 'h0' ? 's0' : 's1'];
    c.si.innerHTML = sim ? M.t(sim) : '';
    c.si.hidden = !sim;
  };
  let st = null;
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a === b) return; tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n = ATEN_D(), v0 = vista(s0), v1 = vista(s1);
    if (s0.ver !== s1.ver) fundir(fig, s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    cols.forEach(c => {
      const a0 = v0[c.h], b = v1[c.h];
      /* un caso nuevo con el mismo dibujo: el enunciado y el símbolo cambian con un fundido */
      const k = c.h === 'h0' ? 's0' : 's1';
      if (s0[c.h] !== s1[c.h] || s0[k] !== s1[k]) {
        tl.fromTo([c.en, c.si], { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, at);
        tl.call(() => pintarTexto(c, s1), null, at + .25);
        tl.fromTo([c.en, c.si], { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, at + .25);
      }
      fundir(c.caja, a0.aten ? n : 1, b.aten ? n : 1, tl, at);
      if (a0.foco !== b.foco) tl.call(() => c.caja.classList.toggle('es-foco', b.foco), null, at + .1);
      if (a0.sello !== b.sello) {
        if (a0.sello) fundir(c.se, 1, 0, tl, at, .25);
        tl.call(() => { c.se.textContent = b.sello; c.se.classList.toggle('gana', c.h === 'h1' && s1.decision === 'rechaza'); }, null, at + .25);
        if (b.sello) tl.fromTo(c.se, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out', immediateRender: false }, at + .3);
      }
    });
  };
  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = Object.assign(clon(inicial), { foco: 'no', decision: 'no' });
      gsap.set(fig, { opacity: 1 });
      cols.forEach(c => {
        pintarTexto(c, inicial);
        c.caja.classList.remove('es-foco');
        c.se.textContent = ''; c.se.classList.remove('gana');
        gsap.set([c.en, c.si, c.caja], { opacity: 1 });
        gsap.set(c.se, { opacity: 0, y: 0 });
        gsap.set(c.col, { opacity: 0, y: 0 });
      });
    },
    entrada(tl, at) {
      cols.forEach((c, i) => A.sube(c.col, tl, at + i * .15));
      _ir(clon(inicial), tl, at + .5);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a2) => _ir(siguiente(st, nn), t, a2)); },
    estado: () => clon(st)
  });
  return x;
});

/* ======================= M. grupos: una variable cuantitativa por grupo ======================= */
/* figure.grupos (6 dic 2026; GAP A de la Clase 15). Una marca por persona y tres vistas de los mismos datos (puntos,
   diagrama de caja clásico e histograma de barras con su curva de densidad; ronda 2, 6 dic), más la fila de rangos. Todo lo que se ve es una función del estado (y de la perilla, si
   la vista la sigue): cada cambio es una sola tween que mezcla la vista anterior con la nueva, así TRANSFORMAR mueve las
   mismas marcas y el estado se reconstruye igual al ir que al volver.
   17 dic 2026 (Clase 6 de Estadística PUJ 2027-1): data-densidad="no", el histograma sin la curva de densidad. */
M.componente('figure.grupos', conLetra(fig => {
  const op = base(fig, 'grupos');
  if (!op) return null;
  const quien = quienEs('grupos', fig);
  /* ---------- los datos: un vector de valores y otro con el grupo de cada uno, o «E=… ; C=…» ---------- */
  let vals = [], gk = [];
  {
    const V = leer(op('valores')), G = op('grupos') != null ? leer(op('grupos')) : null;
    const porGrupo = o => Object.entries(o).forEach(([k, l]) => numeros(l).forEach(v => { vals.push(v); gk.push(String(k).trim()); }));
    if (G != null) {
      numeros(V).forEach(v => vals.push(v));
      (Array.isArray(G) ? G : String(G).trim().split(/[\s|]+/)).forEach(g => gk.push(String(g).trim()));
    } else if (V && typeof V === 'object' && !Array.isArray(V)) porGrupo(V);
    else if (typeof V === 'string' && V.includes('=')) porGrupo(pares(V));
    else if (V != null && numeros(V).length) porGrupo({ '1': V });                 /* un solo vector, sin grupos (22 dic) */
  }
  let N = vals.length;
  if (!N || gk.length !== N || vals.some(v => !Number.isFinite(v))) { avisar(`${quien}: faltan data-valores y data-grupos (un valor y un grupo por persona), o «E=…; C=…» en data-valores`); return null; }
  let claves = [...new Set(gk)];
  if (op('orden') != null) { const o = String(op('orden')).trim().split(/[\s|]+/).filter(k => claves.includes(k)); claves = [...o, ...claves.filter(k => !o.includes(k))]; }
  const nG = claves.length; let gi = gk.map(k => claves.indexOf(k)), todos = [...Array(N).keys()];
  const nomG = {};
  { const v = leer(op('nombres'));
    if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(nomG, v);
    else if (Array.isArray(v)) claves.forEach((k, i) => { if (v[i] != null) nomG[k] = String(v[i]); });
    else if (typeof v === 'string') v.split('|').forEach((p, i) => { const j = p.indexOf('='); if (j > 0) nomG[p.slice(0, j).trim()] = p.slice(j + 1).trim(); else if (claves[i] && p.trim()) nomG[claves[i]] = p.trim(); }); }
  /* cuartiles tipo 7 (los de JAMOVI y R) y caja de Tukey: bigotes hasta el último dato a 1,5 RIC */
  const cuantil = (o, p) => { const h = (o.length - 1) * p, lo = Math.floor(h), hi = Math.min(o.length - 1, lo + 1); return o[lo] + (h - lo) * (o[hi] - o[lo]); };
  /* todo lo que sale de los valores, para poder cambiarlos (valor=, el arrastre y valores(); 22 dic): V son los que se ven */
  const analizar = V => {
    const GR = claves.map((k, g) => {
      const idx = todos.filter(i => gi[i] === g), o = idx.map(i => V[i]).sort((a, b) => a - b), n = o.length;
      const m = o.reduce((a, b) => a + b, 0) / n, de = n > 1 ? Math.sqrt(o.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)) : 0;
      const q1 = cuantil(o, .25), md = cuantil(o, .5), q3 = cuantil(o, .75), ric = q3 - q1;
      const lo = o.find(v => v >= q1 - 1.5 * ric), hi = [...o].reverse().find(v => v <= q3 + 1.5 * ric);
      return { k, g, idx, n, m, de, q1, md, q3, lo, hi, min: o[0], max: o[n - 1], nombre: M.t(nomG[k] ?? k) };
    });
    const atipico = todos.map(i => { const G = GR[gi[i]]; return V[i] < G.lo || V[i] > G.hi; });
    /* el orden de todos los datos (los rangos): la posición 0 es el menor; los empates, por su orden en la base */
    const orden = todos.slice().sort((a, b) => V[a] - V[b] || a - b), pos = []; orden.forEach((i, p) => { pos[i] = p; });
    return { V, GR, atipico, pos, medianaPos: GR.map(G => cuantil(G.idx.map(i => pos[i]).sort((a, b) => a - b), .5)) };
  };
  let base0 = analizar(vals), GR = base0.GR;
  const memo = new Map();
  /* los datos de un estado: los de siempre o, con valor= (o a mano), con esos valores cambiados */
  const datosEn = s => {
    const c = s.valor, k = c && Object.keys(c).length ? JSON.stringify(c) : '';
    if (!k) return base0;
    if (!memo.has(k)) { if (memo.size > 60) memo.clear(); const V = vals.slice(); for (const i in c) if (i < N) V[i] = c[i]; memo.set(k, analizar(V)); }
    return memo.get(k);
  };
  const grupoDe = v => { const s = String(v).trim(); let g = claves.indexOf(s); if (g < 0 && /^\d+$/.test(s)) g = +s - 1; return g >= 0 && g < nG ? g : -1; };

  /* ---------- el eje ---------- */
  const dom = numeros(op('dominio'));
  const lim = dom.length === 2 && dom[1] > dom[0] ? dom : null;
  const mk0 = marcas(lim ? lim[0] : Math.min(...vals), lim ? lim[1] : Math.max(...vals));
  const d0 = lim ? lim[0] : mk0.ini, d1 = lim ? lim[1] : mk0.fin;
  const ticks = op('marcas') != null ? numeros(op('marcas')) : mk0.lista.filter(v => v >= d0 - 1e-9 && v <= d1 + 1e-9);
  const decT = op('marcas') != null ? Math.max(0, ...String(op('marcas')).trim().split(/\s+/).map(M.decimales)) : mk0.dec;
  const clase = num(leer(op('clase')), ticks.length > 1 ? ticks[1] - ticks[0] : (d1 - d0) / 8);
  const dec = Math.max(0, Math.round(num(op('decimales'), 1)));
  const AW = num(op('ancho'), 960), hF = num(op('altoFranja'), 150), rad = num(op('radio'), 9);
  const nombreEje = op('eje') != null ? M.t(String(op('eje'))) : '';
  const rotBanda = M.t(String(op('rotuloBanda') ?? '±1 DE'));

  /* ---------- estados ---------- */
  const VISTAS = ['puntos', 'cajas', 'histograma', 'rangos'];
  const vistaDeTexto = v => { const s = String(v ?? '').trim().toLowerCase(); return /^punt/.test(s) ? 'puntos' : /^caj/.test(s) ? 'cajas' : /^hist/.test(s) ? 'histograma' : /^rang/.test(s) ? 'rangos' : /^perilla$/.test(s) ? 'perilla' : null; };
  /* «si», «no» o las claves de los grupos → lista de índices */
  const gruposSel = v => {
    const s = String(v ?? '').trim();
    if (s === '' || /^(si|sí|todos|todas)$/i.test(s)) return claves.map((_, g) => g);
    if (/^(no|ninguno|nada)$/i.test(s)) return [];
    const l = s.split(/[\s|,]+/).map(grupoDe);
    if (l.some(g => g < 0)) avisar(`${quien}: «${s}» no nombra grupos de la figura (${claves.join(', ')}, si o no)`);
    return [...new Set(l.filter(g => g >= 0))].sort();
  };
  /* «E 3,67» (o «E 3,67 C −1») → { g: valor }; «no» lo quita todo */
  const porGrupoNum = (v, neutro) => {
    const s = String(v ?? '').trim(), o = {};
    if (/^(no|)$/i.test(s)) return o;
    const t = s.split(/[\s|]+/);
    for (let i = 0; i + 1 < t.length; i += 2) { const g = grupoDe(t[i]), x = num(t[i + 1], NaN); if (g < 0 || !Number.isFinite(x)) { avisar(`${quien}: «${s}» debe ser «grupo valor» (por ejemplo «${claves[0]} 2,5») o «no»`); return o; } if (x !== neutro) o[g] = x; }
    return o;
  };
  const CLAVES_E = ['vista', 'puntos', 'media', 'mediana', 'bandas', 'tramo', 'cifras', 'desplazar', 'dispersar', 'converger', 'atenuar', 'numeros', 'rotulo', 'ver',
    'mitades', 'apoyo', 'moda', 'valor', 'arrastrar', 'dominio', 'resaltar', 'rotular'];
  /* ---------- la recta del centro (22 dic 2026; Clase 7 de Estadística PUJ 2027-1): lo que dice cada estado ---------- */
  /* «5:1» o «2:3,8 5:4» → { índice: valor } (la persona, por su lugar en los datos, desde 1); «no» devuelve todas */
  const valorDe = v => {
    const o = {};
    if (!v || /^no$/i.test(v)) return o;
    v.split(/\s+/).forEach(t => { const [p, x] = t.split(':'), i = +p - 1, y = num(x, NaN); if (Number.isInteger(i) && i >= 0 && i < N && Number.isFinite(y)) o[i] = y; else avisar(`${quien}: valor=«${t}» va como «persona:valor» (de 1 a ${N})`); });
    return o;
  };
  /* el apoyo de cada grupo: «media» o un valor. «media», «12», «E», «E:12 C:media»; «no» lo quita */
  const apoyoDe = v => {
    const o = {}, val = t => /^(media|si|sí|)$/i.test(t) ? 'media' : num(t, NaN);
    if (/^no$/i.test(v)) return o;
    if (/^(media|si|sí|)$/i.test(v)) { claves.forEach((_, g) => { o[g] = 'media'; }); return o; }
    v.split(/\s+/).forEach(t => {
      const i = t.indexOf(':'), g = claves.indexOf(i > 0 ? t.slice(0, i) : t), a = i > 0 ? val(t.slice(i + 1)) : g >= 0 ? 'media' : val(t);
      if (a !== 'media' && !Number.isFinite(a) || (i > 0 && g < 0)) { avisar(`${quien}: apoyo=«${t}» (media, un valor, un grupo o «grupo:valor»)`); return; }
      if (g >= 0) o[g] = a; else claves.forEach((_, h) => { o[h] = a; });
    });
    return o;
  };
  const personasDe = v => /^(no|)$/i.test(v) ? [] : /^(si|sí|tod[oa]s)$/i.test(v) ? 'todas' : v.split(/[\s,]+/).map(t => +t - 1).filter(i => Number.isInteger(i) && i >= 0 && i < N);
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'vista') { const t = vistaDeTexto(v); if (t) o.vista = t; else avisar(`${quien}: vista=«${v}» (puntos, cajas, histograma, rangos o perilla)`); }
      else if (k === 'media' || k === 'mediana' || k === 'bandas' || k === 'converger' || k === 'atenuar' || k === 'mitades' || k === 'moda') o[k] = gruposSel(v);
      else if (k === 'desplazar') o.desplazar = porGrupoNum(v, 0);
      else if (k === 'dispersar') o.dispersar = porGrupoNum(v, 1);
      else if (k === 'rotulo') o.rotulo = /^no$/i.test(v) ? '' : v;
      else if (k === 'valor') o.valor = valorDe(v);
      else if (k === 'apoyo') o.apoyo = apoyoDe(v);
      else if (k === 'arrastrar') o.arrastrar = personasDe(v);
      else if (k === 'dominio') { const l = numeros(v); if (l.length === 2 && l[1] > l[0]) o.dominio = l; else if (/^no$/i.test(v)) o.dominio = null; else avisar(`${quien}: dominio=«${v}» son dos números`); }
      else if (k === 'resaltar') o.resaltar = /^(media|mediana|moda)$/i.test(v) ? v.toLowerCase() : personasDe(v);
      else if (k === 'rotular') o.rotular = si(v, true);
      else o[k] = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const inicial = { entra: true, ver: true, vista: 'puntos', puntos: true, media: [], mediana: [], bandas: [], tramo: false, cifras: true, desplazar: {}, dispersar: {}, converger: [], atenuar: [], numeros: false, rotulo: '',
    mitades: [], apoyo: {}, moda: [], valor: {}, arrastrar: [], dominio: null, resaltar: [], rotular: false };
  { const e = {};
    CLAVES_E.forEach(k => { if (k !== 'dominio' && op(k) != null) e[k] = op(k); });
    Object.assign(inicial, normal(e)); }
  const siguiente = (s0, e) => Object.assign(clon(s0), e);
  const serie = [inicial]; estados.forEach(e => serie.push(siguiente(serie[serie.length - 1], e)));
  const usa = k => serie.some(s => s[k] && typeof s[k] === 'object' ? Object.keys(s[k]).length : s[k]);
  const usaTramo = nG >= 2 && usa('tramo'), usaPerilla = serie.some(s => s.vista === 'perilla'), usaRangos = usaPerilla || serie.some(s => s.vista === 'rangos');
  const usaRotulo = serie.some(s => s.rotulo);
  /* centro: la figura es la recta del centro (o el histograma con el centro) si usa alguna de sus opciones o lleva
     data-centro="si"; sin ellas, todo se dibuja como siempre. Con valores() desde JavaScript también cambian los datos */
  const colores = (v => { v = leer(v); return v && typeof v === 'object' ? v : v != null ? Object.fromEntries(String(v).trim().split(/[\s;|]+/).map(t => t.split('='))) : {}; })(op('colores'));
  const centro = si(op('centro'), false) || op('colores') != null || ['mitades', 'apoyo', 'moda', 'valor', 'arrastrar', 'dominio', 'resaltar', 'rotular'].some(usa);
  const TONOS_C = { principal: '--principal', secundario: '--secundario', tinta: '--tinta', tenue: '--tinta-2' };
  const tonoC = (t, def, donde) => { t = String(t ?? '').trim().toLowerCase(); if (!t) return def; if (t in TONOS_C) return t; avisar(`${quien}: tono «${t}» en ${donde} (${Object.keys(TONOS_C).join(', ')})`); return def; };
  const col = { media: tonoC(colores.media, 'principal', 'data-colores'), mediana: tonoC(colores.mediana, 'secundario', 'data-colores'), moda: tonoC(colores.moda, 'tinta', 'data-colores') };
  /* data-tonos="tinta" (todos), «principal | tinta» (en orden) o «E=tinta | C=tenue»; sin ellos, en la recta del centro van en tinta */
  const tonosG = (() => {
    const v = op('tonos'), todosEn = centro ? tonoC(colores.datos, 'tinta', 'data-colores') : null;
    if (v == null) return claves.map(() => todosEn);
    const s = String(v), l = s.includes('=') ? null : s.split('|').map(t => t.trim()), p = l ? null : Object.fromEntries(s.split('|').map(t => t.split('=').map(z => z.trim())));
    return claves.map((k, i) => tonoC(l ? l[Math.min(i, l.length - 1)] : p[k], todosEn, 'data-tonos'));
  })();

  const efecto = (s, A = datosEn(s)) => A.GR.map((G, g) => { const k = Math.max(0, s.dispersar[g] ?? 1), d = s.desplazar[g] ?? 0; return { k, d, m: G.m + d, de: G.de * k, f: v => G.m + (v - G.m) * k + d }; });
  const eeDe = ef => { if (op('ee') != null) return num(op('ee'), 0); if (nG < 2) return 0; const a = GR[0], b = GR[1], gl = a.n + b.n - 2; return gl > 0 ? Math.sqrt(((a.n - 1) * ef[0].de ** 2 + (b.n - 1) * ef[1].de ** 2) / gl * (1 / a.n + 1 / b.n)) : 0; };
  /* ---------- la geometría (fija) ---------- */
  const L_ = letraDe(), { T, X: DL, S: FS, MO: FM } = L_, D26 = DL(26), D28 = DL(28);   /* cuánto crece cada texto con el piso del estilo (0 sin él) */
  const nomArriba = /^arriba$/i.test(String(op('nombresEn') ?? '').trim()), sinNom = /^no$/i.test(String(op('nombres') ?? '').trim()) || (nG === 1 && claves[0] === '1' && op('nombres') == null);
  const alLado = !sinNom && !nomArriba, tNombres = GR.map(G => G.nombre), wNom = Math.max(...tNombres.map(t => ancho(t, FS(28, 600))));
  const wTick = v => ancho(M.fmt(v, decT), FM(26)) / 2;
  const MG = 8, x0 = MG + (alLado ? Math.ceil(wNom) + 22 : Math.max(20, Math.ceil(wTick(ticks[0] ?? d0)))), MR = centro ? Math.max(26, Math.ceil(wTick(ticks[ticks.length - 1] ?? d1))) : 26, W = x0 + AW + MR;
  /* la recta del centro: arriba de los datos, un renglón para la cifra de la mediana, otro para la cuenta de cada mitad (con su
     llave) y los de los valores; debajo de la recta, el triángulo de apoyo con la cifra de la media */
  const LC = T(28), LV = T(26), altoV = LV + 4;
  const usaMit = centro && usa('mitades'), usaMdn = usaMit || (centro && usa('mediana')), usaApo = centro && usa('apoyo'), usaBajo = usaApo || (centro && usa('media'));
  const usaMo = centro && usa('moda'), usaRot = centro && usa('rotular'), usaArr = centro && usa('arrastrar'), usaCif = serie.some(s => s.cifras);
  const decDato = Math.min(3, Math.max(0, ...[...vals, ...serie.flatMap(s => Object.values(s.valor))].map(v => M.decimales(String(+(+v).toFixed(3))))));
  const pasoArr = num(op('pasoArrastre'), Math.pow(10, -decDato)), limites = numeros(op('limites'));
  const rotC = { media: M.t(String(op('rotuloMedia') ?? 'M')), mediana: M.t(String(op('rotuloMediana') ?? 'Mdn')), moda: M.t(String(op('rotuloModa') ?? 'Mo')) };
  Object.keys(rotC).forEach(k => { if (/^no$/i.test(rotC[k])) rotC[k] = ''; });
  const escala0 = { off: x0 - d0 * AW / (d1 - d0), k: AW / (d1 - d0) };
  const escalaDe = s => centro && s.dominio && s.vista === 'puntos' ? { off: x0 - s.dominio[0] * AW / (s.dominio[1] - s.dominio[0]), k: AW / (s.dominio[1] - s.dominio[0]) } : escala0;
  /* las pilas: dos datos casi en el mismo lugar van uno sobre otro, desde la recta */
  const nivelesDe = (A, X, r) => {
    const niv = new Array(N).fill(0); let max = 0;
    A.GR.forEach(G => {
      const p = [];
      G.idx.slice().sort((a, b) => A.V[a] - A.V[b] || a - b).forEach(i => {
        const x = X(A.V[i]); let l = 0;
        while (p.some(q => q.l === l && Math.abs(q.x - x) < r * .9)) l++;
        niv[i] = l; p.push({ x, l }); if (p.length > 60) p.shift(); if (l > max) max = l;
      });
    });
    return { niv, max };
  };
  const pilaMax = centro ? Math.max(...serie.map(s => { const e = escalaDe(s); return nivelesDe(datosEn(s), v => e.off + v * e.k, rad).max + 1; })) : 1;
  const rC = Math.max(4, Math.min(rad, hF / (1.75 * pilaMax)));   /* en una pila alta los puntos se tocan */
  const pasoPila = max => max ? Math.min(2 * rC + 2, (hF - 2 * rC) / max) : 2 * rC + 2;
  /* los valores de los datos, uno por pila, sobre ella; el que pisaría a otro sube. techo(x, r) es el alto (desde la recta) de lo
     que hay a r px de x; alto es el del centro de cada rótulo */
  const alturasDe = (A, X, g, techo) => {
    const l = [], ya = new Set(), aire = usaMo ? 16 : 8;
    A.GR[g].idx.slice().sort((a, b) => A.V[a] - A.V[b] || a - b).forEach(i => {
      const t = M.fmt(A.V[i], decDato); if (ya.has(t)) return; ya.add(t);
      const x = X(A.V[i]), w = ancho(t, FM(26)) / 2, choca = h => l.some(o => Math.abs(o.x - x) < o.w + w + 8 && Math.abs(o.alto - h) < altoV - 1);
      let alto = Math.max(techo(x, 2) + aire, techo(x, w) + 4) + LV / 2;
      while (choca(alto)) alto += 4;
      l.push({ i, x, w, alto });
    });
    return l;
  };
  /* cuánto suben los valores (y el rótulo de la moda) en los estados escritos: si pasan del alto de la franja, se les hace lugar */
  const subeMax = !(usaRot || usaMo) ? 0 : Math.max(...serie.map(s => {
    const e = escalaDe(s), A = datosEn(s), X = v => e.off + v * e.k, n = nivelesDe(A, X, rC), pp = pasoPila(n.max);
    return Math.max(...A.GR.map((G, g) => {
      const techo = (x, r) => Math.max(0, ...G.idx.filter(i => Math.abs(X(A.V[i]) - x) < r).map(i => 2 + 2 * rC + n.niv[i] * pp));
      return Math.max(0, ...(s.rotular ? alturasDe(A, X, g, techo).map(o => o.alto + LV / 2) : G.idx.map(i => 9 + 2 * rC + n.niv[i] * pp)));
    })) + (s.moda.length ? LC + 8 : 0);
  }));
  const hNomA = nomArriba && !sinNom ? T(28) + 12 : 0, hMdn = usaMdn && usaCif ? LC + 10 : 0, hCta = usaMit ? LC + 8 + 24 : 0, hVal = Math.max(0, Math.ceil(subeMax - hF + 6 + (usaMdn && usaRot ? 28 : 0)));
  const TRI = 34, hApo = usaBajo ? Math.max(TRI + 8, LC + 14) : 0;
  const CAB = centro ? hNomA + hMdn + hCta + hVal + 6 : 38 + D26 + hNomA, HUECO = centro ? hApo + 20 + (usaTramo ? 36 : 0) : usaTramo ? 56 : 22;
  const yT = g => MG + g * (CAB + hF + HUECO), yA = g => yT(g) + CAB, yB = g => yA(g) + hF, yC = g => yA(g) + hF / 2;
  const yEje = centro ? yB(nG - 1) : yB(nG - 1) + 16, yNum = centro ? yEje + hApo + 30 + D26 / 2 : yEje + 32 + D26 / 2, yNom = yNum + 40 + (D26 + D28) / 2;
  const yMdn = g => yT(g) + hNomA + LC / 2 + 2, yCta = g => yT(g) + hNomA + hMdn + LC / 2 + 2, yLla = g => yT(g) + hNomA + hMdn + LC + 8, yTope = g => yT(g) + hNomA + (hMdn || 2);
  /* con la letra del estilo, el rótulo de los datos baja a su propio renglón si pisaría el nombre del eje */
  const wRot = usaRotulo ? Math.max(...serie.map(s => s.rotulo ? ancho(M.t(s.rotulo), FS(26)) : 0)) : 0;
  const yRot = (L_.p || centro) && nombreEje && ancho(sinTags(nombreEje), FS(28, 600)) / 2 + wRot + 24 > AW / 2 ? yNom + T(26) * 1.35 : yNom;
  const H = nombreEje || usaRotulo ? yRot + 22 + D28 / 2 : yNum + 22 + D26 / 2;
  ticks.forEach((v, i) => { if (i && wTick(v) + wTick(ticks[i - 1]) + 10 > (v - ticks[i - 1]) * escala0.k) falla(); });
  if (alLado && T(28) > hF + 20) falla();
  const X = v => x0 + (v - d0) / (d1 - d0) * AW, Xbase = X;
  const yTramo = yB(0) + HUECO / 2;
  /* puntos: un enjambre a los dos lados del centro de la franja (sin taparse mientras haya alto) */
  const dyPuntos = (() => {
    const dy = new Array(N).fill(0), paso = rad * .7, tope = Math.max(0, hF / 2 - rad - 2), niveles = Math.floor(tope / paso);
    GR.forEach(G => {
      const puestos = [];
      G.idx.slice().sort((a, b) => vals[a] - vals[b] || a - b).forEach(i => {
        const xi = X(vals[i]);
        let mejor = 0, dMejor = -1;
        for (let k = 0; k <= 2 * niveles; k++) {
          const c = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * paso;
          let dmin = Infinity;
          for (const p of puestos) { const d = Math.hypot(p.x - xi, p.y - c); if (d < dmin) dmin = d; if (dmin < dMejor) break; }
          if (dmin >= 2 * rad + 1) { mejor = c; dMejor = Infinity; break; }
          if (dmin > dMejor) { dMejor = dmin; mejor = c; }
        }
        dy[i] = mejor; puestos.push({ x: xi, y: mejor });
      });
    });
    return dy;
  })();
  /* histograma clásico: barras contiguas con el ancho de clase y, encima, la curva de densidad (KDE gaussiana con el ancho
     de banda de Silverman) en conteos (densidad × n × ancho de clase), la misma escala de las barras. Se calcula con los
     valores que se ven: con desplazar o dispersar, las barras y la curva se recalculan. */
  const nClases = Math.max(1, Math.ceil((d1 - d0) / clase - 1e-9)), wClase = AW * clase / (d1 - d0);
  const claseDe = v => Math.max(0, Math.min(nClases - 1, Math.floor((v - d0) / clase + 1e-9)));
  const NS = 72, xCurva = Array.from({ length: NS }, (_, j) => d0 + (d1 - d0) * j / (NS - 1));
  /* data-densidad="no" (17 dic 2026; Clase 6 de Estadística PUJ 2027-1): el histograma sin la curva de densidad; la escala
     la ponen solo las barras. Sin la opción, todo igual */
  const conDensidad = si(op('densidad'), true);
  const histDe = (ef, A) => {
    let tope = 0;
    const porG = A.GR.map((G, g) => {
      const v = G.idx.map(i => ef[g].f(A.V[i])), n = v.length, cuenta = new Array(nClases).fill(0), nivel = {}, cl = {};
      G.idx.map((i, k) => [i, v[k]]).sort((a, b) => a[1] - b[1] || a[0] - b[0]).forEach(([i, x]) => { const c = claseDe(x); cl[i] = c; nivel[i] = cuenta[c]++; });
      const o = v.slice().sort((a, b) => a - b), ric = cuantil(o, .75) - cuantil(o, .25);
      const sd = ef[g].de, s = Math.min(sd || Infinity, ric > 0 ? ric / 1.34 : Infinity);
      const h = Number.isFinite(s) && s > 0 ? .9 * s * Math.pow(n, -.2) : clase / 2;
      const k0 = n * clase / (n * h * Math.sqrt(2 * Math.PI));
      const curva = xCurva.map(x => { let a = 0; for (let k = 0; k < n; k++) { const z = (x - v[k]) / h; if (z > -6 && z < 6) a += Math.exp(-.5 * z * z); } return a * k0; });
      tope = Math.max(tope, ...cuenta, ...(conDensidad ? curva : []));
      return { cuenta, curva, nivel, cl };
    });
    return { porG, tope };
  };
  /* rangos: una sola fila con todos, de menor a mayor */
  const yFila = (yA(0) + yB(nG - 1)) / 2, wPos = AW / N, rFila = Math.min(rad, wPos * .42);   /* con otra cantidad de datos (valores()), los rangos no van */
  const xPos = p => x0 + (p + .5) * wPos;
  const numerosFila = (() => {
    if (op('posiciones') != null) return numeros(op('posiciones')).map(Math.round).filter(p => p >= 1 && p <= N);
    const wN = ancho(String(N), FM(26)) + 14, paso = [1, 2, 5, 10, 20, 25, 50, 100].find(p => p * wPos >= wN) || 100;
    const l = [1]; for (let p = paso; p <= N; p += paso) if (p > 1) l.push(p);
    return l;
  })();
  const topeHist = Math.max(num(op('tope'), 0), ...serie.map(s => histDe(efecto(s), datosEn(s)).tope)) * 1.04;
  /* el desfase de cada marca en un cambio (de izquierda a derecha, en un tercio del tiempo) */
  const DESF = .35;
  let desfase = todos.map(i => base0.pos[i] / Math.max(1, N - 1) * DESF);

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-grupos');
  L_.poner(svg);
  if (centro) { svg.classList.add('centro'); Object.entries(col).forEach(([k, t]) => svg.style.setProperty('--c-' + k, `var(${TONOS_C[t]})`)); }
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gEje = M.svg('g', { class: 'eje-valores' }, raiz);
  if (!centro) {
    M.svg('line', { class: 'eje', x1: r1(x0), x2: r1(x0 + AW), y1: yEje, y2: yEje }, gEje);
    ticks.forEach(v => { M.svg('line', { class: 'marca-eje', x1: r1(X(v)), x2: r1(X(v)), y1: yEje, y2: yEje + 9 }, gEje); texto(gEje, X(v), yNum, M.fmt(v, decT), 'numero'); });
  }
  /* en la recta del centro cada grupo tiene su recta con sus marcas, y los números van una vez, abajo; con dominio= hay un
     juego de marcas por escala y viajan con ella */
  const DOMS = centro ? [null, ...serie.map(s => s.dominio).filter(Boolean)].filter((d, i, l) => l.findIndex(q => String(q) === String(d)) === i) : [];
  const JUEGOS = DOMS.map((d, j) => {
    const m = d ? marcas(d[0], d[1]) : null, l = d ? m.lista.filter(v => v >= d[0] - 1e-9 && v <= d[1] + 1e-9) : ticks, dc = d ? m.dec : decT, gj = M.svg('g', { class: 'juego-marcas' }, gEje);
    return l.map(v => ({ v, j, g: gj, l: GR.map((_, g) => M.svg('line', { class: 'marca-eje', y1: yB(g), y2: yB(g) + 10 }, gj)), t: texto(gj, 0, yNum, M.fmt(v, dc), 'numero') }));
  }).flat();
  if (centro) GR.forEach((_, g) => M.svg('line', { class: 'eje', x1: r1(x0), x2: r1(x0 + AW), y1: yB(g), y2: yB(g) }, gEje));
  if (nombreEje) ricoSVG(texto(gEje, x0 + AW / 2, yNom, '', 'nombre-eje'), nombreEje);
  const tRotulo = usaRotulo ? texto(raiz, x0 + AW, yRot, '', 'rotulo-datos fin') : null;
  const gBandas = M.svg('g', { class: 'bandas' }, raiz), gHist = M.svg('g', { class: 'histogramas' }, raiz), gCajas = M.svg('g', { class: 'cajas-tukey' }, raiz);
  const gFondo = centro ? M.svg('g', { class: 'centro-lineas' }, raiz) : null;
  const gPers = M.svg('g', { class: 'personas' }, raiz), gMed = M.svg('g', { class: 'medias' }, raiz);
  const P = GR.map((G, g) => {
    const tono = 'tono-' + (tonosG[g] || Math.min(2, g)), kc = 'g-' + nombreClase(G.k);
    const p = { nombre: alLado ? texto(raiz, x0 - 22, yC(g), G.nombre, `nombre-grupo fin ${tono} ${kc}`) : texto(raiz, x0, yT(g) + T(28) / 2, sinNom ? '' : G.nombre, `nombre-grupo inicio ${tono} ${kc}`) };
    p.banda = M.svg('rect', { class: `banda-de ${tono} ${kc}`, y: yA(g), height: hF, x: 0, width: 0 }, gBandas);
    p.tBanda = texto(gBandas, 0, yA(g) + 18 + D26 / 2, rotBanda, `rotulo-banda inicio ${tono} ${kc}`);
    p.hist = M.svg('g', { class: `histograma ${tono} ${kc}` }, gHist);
    p.barras = Array.from({ length: nClases }, (_, b) => M.svg('rect', { class: 'barra', x: r1(x0 + b * wClase + 1.5), width: r1(Math.max(1, wClase - 3)), y: yB(g), height: 0 }, p.hist));
    p.densidad = M.svg('path', { class: 'densidad' }, p.hist);
    if (!conDensidad) p.densidad.setAttribute('display', 'none');
    p.caja = M.svg('g', { class: `caja-tukey ${tono} ${kc}` }, gCajas);
    const hc = Math.min(70, hF * .48);
    p.bigote = M.svg('line', { class: 'bigote', y1: yC(g), y2: yC(g) }, p.caja);
    p.topes = [0, 1].map(() => M.svg('line', { class: 'tope', y1: yC(g) - hc * .3, y2: yC(g) + hc * .3 }, p.caja));
    p.cuerpo = M.svg('rect', { class: 'cuerpo', y: r1(yC(g) - hc / 2), height: r1(hc) }, p.caja);
    p.mdn = M.svg('line', { class: 'mediana-caja', y1: r1(yC(g) - hc / 2), y2: r1(yC(g) + hc / 2) }, p.caja);
    p.pers = M.svg('g', { class: `grupo-personas ${tono} ${kc}` }, gPers);
    p.media = M.svg('g', { class: `media ${tono} ${kc}` }, gMed);
    p.lMedia = M.svg('line', { class: 'linea-media' }, p.media);
    p.tMedia = texto(p.media, 0, yA(g) - 18 - D26 / 2, '', 'cifra-media inicio');
    p.rombo = M.svg('path', { class: 'rombo-media', d: 'M0 -12L12 0L0 12L-12 0Z' }, p.media);
    p.lMediana = M.svg('line', { class: `linea-mediana ${tono} ${kc}` }, gMed);
    if (centro) {
      p.gC = M.svg('g', { class: `centro-grupo ${kc}` }, gMed);
      p.viga = M.svg('line', { class: 'viga' }, gFondo);
      p.lMe = M.svg('line', { class: `linea-centro media ${kc}` }, gFondo); p.lMd = M.svg('line', { class: `linea-centro mediana ${kc}` }, gFondo);
      p.tMd = texto(p.gC, 0, yMdn(g), '', 'cifra-centro mediana');
      p.lla = M.svg('g', { class: 'mitades' }, p.gC);
      p.llaves = [0, 1].map(() => M.svg('path', { class: 'llave-mitad' }, p.lla)); p.cuentas = [0, 1].map(k => texto(p.lla, 0, yCta(g), '', 'cuenta-mitad ' + (k ? 'mayor' : 'menor')));
      p.modas = [0, 1, 2].map(() => { const m = M.svg('g', { class: 'moda' }, p.gC); return { g: m, r: M.svg('rect', { class: 'marco-moda', rx: 8 }, m), t: texto(m, 0, 0, rotC.moda, 'rotulo-moda inicio') }; });
      p.apoyo = M.svg('path', { class: `apoyo ${kc}`, d: `M0 3L20 ${TRI + 1}H-20Z` }, p.gC);
      p.tMe = texto(p.gC, 0, yB(g) + 8 + LC / 2, '', 'cifra-centro media inicio');
    }
    return p;
  });
  const claseMarca = i => `marca m${i + 1} g-${nombreClase(gk[i])} ${base0.pos[i] >= N / 2 ? 'alta' : 'baja'}${base0.atipico[i] ? ' atipico' : ''}`;
  const marcasEl = todos.map(i => M.svg('circle', { class: claseMarca(i), r: rad }, P[gi[i]].pers));
  const gVal = usaRot ? M.svg('g', { class: 'valores-datos' }, raiz) : null, valEl = usaRot ? todos.map(() => texto(gVal, 0, 0, '', 'valor-dato')) : [];
  const gAros = usaArr ? M.svg('g', { class: 'aros' }, raiz) : null;
  const gTramo = M.svg('g', { class: 'tramo-diferencia' }, raiz), NT = 14;
  const lTramo = M.svg('line', { class: 'cuerpo', y1: yTramo, y2: yTramo }, gTramo);
  const tics = Array.from({ length: NT }, () => M.svg('line', { class: 'tic', y1: yTramo - 11, y2: yTramo + 11 }, gTramo));
  const gFila = M.svg('g', { class: 'fila-posiciones' }, raiz);
  if (usaRangos || usa('numeros')) numerosFila.forEach(p => texto(gFila, xPos(p - 1), yFila + rFila + 42 + D26 / 2, String(p), 'posicion'));

  /* ---------- la vista: todo lo que se ve, en números (así dos vistas se mezclan) ---------- */
  /* por grupo: 0 x de la media · 1 su opacidad · 2 su valor · 3 y de arriba · 4 y de abajo · 5 cifra · 6-7 banda · 8 su
     opacidad · 9-13 caja (bigote, Q1, Mdn, Q3, bigote) · 14 su opacidad · 15 nombre · 16 x de la mediana · 17-18 sus y · 19 su opacidad */
  /* 20 el rombo de la media (en las cajas) · 21 el histograma · 22… el alto de cada barra · después, el alto de la curva en cada x */
  const NGV = 22 + nClases + NS;
  const vistaEn = (s, vista, A = datosEn(s)) => {
    const { GR, V: vals, atipico, pos, medianaPos } = A, esc = escalaDe(s), X = esc === escala0 ? Xbase : v => esc.off + v * esc.k;   /* la misma cuenta de siempre, para que no cambie ni el redondeo */
    const ef = efecto(s, A), at = ATEN_D(), ver = s.entra, rg = vista === 'rangos', hs = vista === 'histograma', cj = vista === 'cajas';
    const HI = hs ? histDe(ef, A) : null, uH = hs ? hF / Math.max(topeHist, HI.tope * 1.04) : 0;
    const m = new Float64Array(4 * N), gv = new Float64Array(NGV * nG);
    const aten = g => s.atenuar.includes(g) ? at : 1;
    todos.forEach(i => {
      const g = gi[i], cv = s.converger.includes(g) && !rg;
      let x, y, r = rad, o = 1;
      if (rg) { x = xPos(pos[i]); y = yFila; r = rFila; }
      /* en el histograma cada marca va a su lugar en su barra y se funde; en las cajas solo quedan los atípicos */
      else if (hs) { const h = HI.porG[g]; x = x0 + (h.cl[i] + .5) * wClase; y = yB(g) - (h.nivel[i] + .5) * uH; r = Math.max(2, Math.min(rad, uH * .4)); o = 0; }
      else if (cj) { x = X(ef[g].f(vals[i])); y = yC(g); if (atipico[i]) r = rad * .8; else { r = rad * .5; o = 0; } }
      else { x = X(cv ? ef[g].m : ef[g].f(vals[i])); y = yC(g) + dyPuntos[i]; }
      m[4 * i] = x; m[4 * i + 1] = y; m[4 * i + 2] = r; m[4 * i + 3] = ver && s.puntos ? o * aten(g) : 0;
    });
    GR.forEach((G, g) => {
      const e = ef[g], b = NGV * g, a = aten(g), xm = X(e.m);
      /* la media: una línea con su cifra; en las cajas, un rombo (y solo el tramo de línea que la une con el tramo de la diferencia) */
      const vm = ver && !rg && s.media.includes(g), conT = vm && s.tramo && usaTramo && g < 2, linea = vm && (!cj || conT);
      gv[b] = xm; gv[b + 1] = linea ? a : 0; gv[b + 2] = e.m;
      gv[b + 3] = cj ? (conT && g === 1 ? yTramo : yC(g)) : conT && g === 1 ? yTramo : yA(g) - 6;
      gv[b + 4] = !linea ? gv[b + 3] : cj ? (g === 0 ? yTramo : yC(g)) : conT && g === 0 ? yTramo : yB(g);
      gv[b + 5] = vm && s.cifras && !cj ? a : 0;
      gv[b + 20] = vm && cj ? a : 0;
      gv[b + 21] = ver && hs ? a : 0;
      if (hs) { const h = HI.porG[g]; for (let c = 0; c < nClases; c++) gv[b + 22 + c] = h.cuenta[c] * uH; for (let j = 0; j < NS; j++) gv[b + 22 + nClases + j] = h.curva[j] * uH; }
      const vb = ver && !rg && s.bandas.includes(g);
      gv[b + 6] = vb ? X(e.m - e.de) : xm; gv[b + 7] = vb ? X(e.m + e.de) : xm; gv[b + 8] = vb ? a : 0;
      [G.lo, G.q1, G.md, G.q3, G.hi].forEach((q, j) => { gv[b + 9 + j] = X(e.f(q)); });
      gv[b + 14] = ver && cj ? a : 0;
      gv[b + 15] = ver ? a : 0;
      const vd = ver && s.mediana.includes(g) && vista !== 'cajas';
      gv[b + 16] = rg ? xPos(medianaPos[g]) : X(e.f(G.md));
      gv[b + 17] = rg ? yFila - rFila - 40 : yA(g) - 6; gv[b + 18] = !vd ? gv[b + 17] : rg ? yFila + rFila + 6 : yB(g);
      gv[b + 19] = vd ? a : 0;
      if (centro) { gv[b + 1] = gv[b + 5] = gv[b + 19] = 0; }                       /* las líneas y las cifras las pone la recta del centro */
    });
    const C = centro ? centroEn(s, vista, A, ef, esc, m, uH, HI) : null;
    const vt = ver && !rg && s.tramo && usaTramo, xr = usaTramo ? X(ef[1].m) : 0;
    /* tramo: desde la media del segundo grupo hasta la del primero, con una marca cada error estándar; eje; números de la fila; figura */
    const t = new Float64Array([xr, vt ? X(ef[0].m) : xr, vt ? 1 : 0, eeDe(ef) / (d1 - d0) * AW]);
    const e = new Float64Array([ver && !rg ? 1 : 0, ver && rg && s.numeros ? 1 : 0, s.ver ? 1 : 0, esc.off, esc.k, ...DOMS.map(d => String(vista === 'puntos' ? s.dominio : null) === String(d) ? 1 : 0)]);
    return { m, g: gv, t, e, C, junto: vista };
  };
  /* la recta del centro en números. Por grupo, NC: 0 mediana · 1 su x · 2 y de arriba · 3 y de abajo · 4 su cifra · 5 su valor ·
     6 mitades · 7-10 x de las llaves · 11 la cuenta · 12 apoyo · 13 su x · 14 inclinación · 15 viga · 16 cifra de la media · 17 su
     valor · 18 línea de la media · 19 su x · 20… tres modas (opacidad, x, y del marco, y del rótulo). w: por dato, x, y, opacidad y valor de su rótulo */
  const NC = 32, CAIDA = 26;
  const centroEn = (s, vista, A, ef, esc, m, uH, HI) => {
    const c = new Float64Array(NC * nG), w = new Float64Array(4 * N), cl = new Array(N).fill(''), X = v => esc.off + v * esc.k, ver = s.entra, at = ATEN_D();
    const pt = vista === 'puntos', hs = vista === 'histograma', pila = pt ? nivelesDe({ V: A.V.map((v, i) => ef[gi[i]].f(v)), GR: A.GR }, X, rC) : null;
    const paso = pasoPila(pt ? pila.max : 0);
    A.GR.forEach((G, g) => {
      const b = NC * g, e = ef[g], a = s.atenuar.includes(g) ? at : 1, val = i => e.f(A.V[i]), xm = X(e.m), xd = X(e.f(G.md)), yb = yB(g);
      const ap = s.apoyo[g], hayA = ver && ap != null && vista !== 'rangos', xa = hayA && ap !== 'media' ? X(ap) : xm;
      /* cuánto se inclina: hacia donde está la media, más cuanto más lejos, con un tope de CAIDA px en la punta (es una idea, no física) */
      const brazo = Math.max(xa - x0, x0 + AW - xa, 1), incl = hayA && pt ? Math.max(-1, Math.min(1, (xm - xa) / (AW * .1))) * CAIDA / brazo : 0;
      const cae = x => (x - xa) * incl, sx = i => X(val(i));
      if (pt) G.idx.forEach(i => { const x = m[4 * i], y = yb - 2 - rC - (s.converger.includes(g) ? 0 : pila.niv[i] * paso) + cae(x); m[4 * i + 1] = y; m[4 * i + 2] = rC; });
      const techo = (x, r) => { let y = yb; G.idx.forEach(i => { if (Math.abs(m[4 * i] - x) < r) y = Math.min(y, m[4 * i + 1] - rC); }); return y; };
      /* el valor de cada dato sobre su pila */
      const alt = usaRot && pt ? alturasDe({ V: A.V.map((v, i) => ef[gi[i]].f(v)), GR: A.GR }, X, g, (x, r) => yb - techo(x, r)) : [];
      if (usaRot) G.idx.forEach(i => { w[4 * i] = sx(i); w[4 * i + 1] = techo(sx(i), 2) - 8 - LV / 2; w[4 * i + 3] = val(i); });
      alt.forEach(o => { o.y = yb - o.alto; w[4 * o.i + 1] = o.y; w[4 * o.i + 2] = ver && s.rotular && s.puntos ? a : 0; });
      const rot = pt && s.rotular && ver ? alt : [];
      /* la mediana y las mitades */
      const mit = ver && s.mitades.includes(g) && (pt || hs), md = ver && (pt || hs) && (mit || s.mediana.includes(g)), tapa = rot.filter(o => Math.abs(o.x - xd) < o.w + 6);
      const lm = ver && (hs ? hayA || s.media.includes(g) : pt && s.media.includes(g));
      /* si las dos líneas caen en el mismo lugar, van juntas, cada una con su color */
      const dx = md && lm && Math.abs(xd - xm) < 6 ? 3 * (xd > xm ? 1 : -1) : 0;
      c[b] = md ? a : 0; c[b + 1] = xd + dx; c[b + 2] = yTope(g); c[b + 3] = !md ? yb : tapa.length ? Math.min(...tapa.map(o => o.y)) - LV / 2 - 4 : yb; c[b + 4] = md && s.cifras ? a : 0; c[b + 5] = e.f(G.md);
      if (!md) c[b + 2] = c[b + 3];
      c[b + 6] = mit ? a : 0; c[b + 7] = X(e.f(G.min)) - rC; c[b + 8] = xd - 12; c[b + 9] = xd + 12; c[b + 10] = X(e.f(G.max)) + rC; c[b + 11] = Math.floor(G.n / 2);
      /* la media: el apoyo, su cifra y su línea */
      const enM = hayA && (ap === 'media' || Math.abs(xa - xm) < .5);
      c[b + 12] = hayA ? a : 0; c[b + 13] = xa - (hs ? dx : 0); c[b + 14] = incl; c[b + 15] = hayA && pt ? a : 0;
      c[b + 16] = s.cifras && (enM || lm) ? a : 0; c[b + 17] = e.m; c[b + 18] = lm ? a : 0; c[b + 19] = xm - dx;
      /* la moda: un marco en la pila más alta (hasta tres, si empatan); si ningún valor se repite, no hay */
      const cta = new Map(); G.idx.forEach(i => { const v = +val(i).toFixed(6); cta.set(v, (cta.get(v) || 0) + 1); });
      const mx = Math.max(...cta.values()), modas = mx > 1 ? [...cta.keys()].filter(v => cta.get(v) === mx).sort((p, q) => p - q) : [];
      for (let k = 0; k < 3; k++) {
        const v = modas[k], q = b + 20 + 4 * k, on = v != null && pt && modas.length <= 3;
        if (!on) { c[q] = 0; c[q + 1] = c[q + 2] = c[q + 3] = NaN; continue; }
        const x = X(v), y = techo(x, 2) - 7, cerca = rot.filter(o => Math.abs(o.x - x) < o.w + LC * 1.6);
        c[q] = ver && s.moda.includes(g) ? a : 0; c[q + 1] = x; c[q + 2] = y; c[q + 3] = Math.min(y, ...cerca.map(o => o.y - LV / 2)) - 4 - LC / 2;
      }
      /* resaltar: lo que usa cada medida (todas, la del centro o las repetidas), o unas personas */
      const R = s.resaltar;
      if (R && R.length && R !== 'todas') {
        const o = G.idx.slice().sort((p, q) => A.V[p] - A.V[q] || p - q), n = o.length, cen = new Set([o[Math.floor((n - 1) / 2)], o[Math.ceil((n - 1) / 2)]]);
        G.idx.forEach(i => {
          const si_ = R === 'media' || (R === 'mediana' ? cen.has(i) : R === 'moda' ? modas.includes(+val(i).toFixed(6)) : R.includes(i));
          if (si_) cl[i] = typeof R === 'string' ? 'c-' + R : 'c-foco'; else { m[4 * i + 3] *= at; w[4 * i + 2] *= at; }
        });
      }
    });
    return { c, w, cl };
  };
  /* la perilla (un selector de vistas, interaccion.js): entre dos vistas, las marcas viajan */
  const per = { hay: false, pos: 0, vistas: null };
  /* en la recta del centro un número puede no existir (NaN: una moda que no hay): manda el que sí */
  const mezclaC = (a, b, t) => ({ c: a.c.map((v, i) => Number.isNaN(v) ? b.c[i] : Number.isNaN(b.c[i]) ? v : lerp(v, b.c[i], t)), w: b.w.map((v, i) => i < a.w.length ? lerp(a.w[i], v, t) : v), cl: t < .3 ? a.cl : b.cl });
  const mezclaLista = (a, b, t, o) => { for (let i = 0; i < a.length; i++) o[i] = lerp(a[i], b[i], t); return o; };
  const local = (t, d) => t >= 1 ? 1 : Math.max(0, Math.min(1, (t - d) / (1 - DESF)));
  const mezcla = (a, b, t) => {
    if (t >= 1) return b;
    const m = new Float64Array(4 * N), junto = b.C && a.junto === b.junto;       /* en la recta del centro, los datos y sus medidas van a la par */
    for (let i = 0; i < N; i++) { const u = junto ? t : local(t, desfase[i]); if (4 * i >= a.m.length) { m.set(b.m.subarray(4 * i, 4 * i + 4), 4 * i); continue; } for (let j = 0; j < 4; j++) m[4 * i + j] = lerp(a.m[4 * i + j], b.m[4 * i + j], u); }
    return { m, g: mezclaLista(a.g, b.g, t, new Float64Array(a.g.length)), t: mezclaLista(a.t, b.t, t, new Float64Array(4)), e: mezclaLista(a.e, b.e, t, new Float64Array(a.e.length)), C: b.C && mezclaC(a.C, b.C, t), junto: b.junto };
  };
  const vistaDe = s => {
    if (s.vista !== 'perilla') return vistaEn(s, s.vista);
    if (!per.hay || !per.vistas) return vistaEn(s, 'puntos');
    const n = per.vistas.length, p = Math.max(0, Math.min(n - 1, per.pos)), i = Math.floor(p), t = p - i;
    const a = vistaEn(s, per.vistas[i]);
    return t < 1e-6 ? a : mezcla(a, vistaEn(s, per.vistas[Math.min(n - 1, i + 1)]), t);
  };
  const asas = [];
  const op2 = (el, v) => { const t = String(Math.round(v * 100) / 100); if (el.getAttribute('opacity') !== t) el.setAttribute('opacity', t); };
  const pon = (el, k, v) => el.setAttribute(k, r1(v));
  let actual = null;
  const decMd = Math.min(3, op('decimalesMediana') != null ? num(op('decimalesMediana'), 0) : centro ? Math.max(...serie.flatMap(s => datosEn(s).GR.map(G => M.decimales(String(+G.md.toFixed(decDato + 1)))))) : 0);
  /* la mediana lleva los decimales que necesita (37,5) mientras no se fijen con data-decimales-mediana */
  const fmtMd = v => { if (op('decimalesMediana') == null) for (let d = decMd; d <= decDato + 1; d++) if (Math.abs(+v.toFixed(d) - v) < 1e-6) return M.fmt(v, d); return M.fmt(v, decMd); };
  const pone = (el, t) => { if (el.textContent !== t) el.textContent = t; };
  const conRot = (k, t) => rotC[k] ? rotC[k] + ' = ' + t : t;
  const llave = (xa, xb, y) => { const h = 18, xm = (xa + xb) / 2, q = Math.min(h / 2, (xb - xa) / 4); return xb - xa < 4 ? '' : `M${r1(xa)} ${y + h}q0 ${-h / 2} ${r1(q)} ${-h / 2}H${r1(xm - q)}q${r1(q)} 0 ${r1(q)} ${-h / 2}q0 ${h / 2} ${r1(q)} ${h / 2}H${r1(xb - q)}q${r1(q)} 0 ${r1(q)} ${h / 2}`; };
  const pintarCentro = v => {
    const { c, w, cl } = v.C, off = v.e[3], k = v.e[4];
    JUEGOS.forEach(q => {
      const x = off + q.v * k, d = x >= x0 - .6 && x <= x0 + AW + .6 ? 1 : 0;
      q.l.forEach(l => { pon(l, 'x1', x); pon(l, 'x2', x); }); pon(q.t, 'x', x);
      const o = d * v.e[5 + q.j]; op2(q.t, o); q.l.forEach(l => op2(l, o));
    });
    for (let i = 0; i < N; i++) {
      const e = marcasEl[i];
      ['media', 'mediana', 'moda', 'foco'].forEach(z => { const s = 'c-' + z, on = cl[i] === s; if (e.classList.contains(s) !== on) e.classList.toggle(s, on); });
      if (valEl[i]) { pon(valEl[i], 'x', w[4 * i]); pon(valEl[i], 'y', w[4 * i + 1]); pone(valEl[i], M.fmt(w[4 * i + 3], decDato)); op2(valEl[i], w[4 * i + 2]); valEl[i].setAttribute('class', 'valor-dato ' + cl[i]); }
    }
    asas.forEach(a => { pon(a.g, 'cx', v.m[4 * a.i]); pon(a.g, 'cy', v.m[4 * a.i + 1]); });
    P.forEach((p, g) => {
      const q = j => c[NC * g + j], dentro = (x, t) => { const h = ancho(t, FS(28, 600)) / 2 + 2; return Math.max(h, Math.min(W - h, x)); };
      pon(p.lMd, 'x1', q(1)); pon(p.lMd, 'x2', q(1)); pon(p.lMd, 'y1', q(2)); pon(p.lMd, 'y2', q(3)); op2(p.lMd, q(0));
      const td = conRot('mediana', fmtMd(q(5))); pone(p.tMd, td); pon(p.tMd, 'x', dentro(q(1), td)); op2(p.tMd, q(4));
      op2(p.lla, q(6));
      p.llaves[0].setAttribute('d', llave(q(7), q(8), yLla(g))); p.llaves[1].setAttribute('d', llave(q(9), q(10), yLla(g)));
      p.cuentas.forEach((t, j) => { pone(t, String(Math.round(q(11)))); pon(t, 'x', (q(7 + 2 * j) + q(8 + 2 * j)) / 2); });
      p.apoyo.setAttribute('transform', `translate(${r1(q(13))} ${yB(g)})`); op2(p.apoyo, q(12));
      pon(p.viga, 'x1', x0); pon(p.viga, 'x2', x0 + AW); pon(p.viga, 'y1', yB(g) + (x0 - q(13)) * q(14)); pon(p.viga, 'y2', yB(g) + (x0 + AW - q(13)) * q(14)); op2(p.viga, q(15));
      pon(p.lMe, 'x1', q(19)); pon(p.lMe, 'x2', q(19)); pon(p.lMe, 'y1', yTope(g)); pon(p.lMe, 'y2', yB(g)); op2(p.lMe, q(18));
      const tm = conRot('media', M.fmt(q(17), dec)), xt = q(13) + 28, vuelta = xt + ancho(tm, FS(28, 600)) > W; pone(p.tMe, tm);
      pon(p.tMe, 'x', vuelta ? q(13) - 28 : xt); p.tMe.classList.toggle('fin', vuelta); p.tMe.classList.toggle('inicio', !vuelta); op2(p.tMe, q(16));
      p.modas.forEach((o, j) => {
        const z = 20 + 4 * j, x = q(z + 1); op2(o.g, q(z)); if (Number.isNaN(x)) return;
        const y = q(z + 2), wm = ancho(rotC.moda, FS(28, 600)), der = x + 10 + wm > W;
        pon(o.r, 'x', x - rC - 7); pon(o.r, 'width', 2 * rC + 14); pon(o.r, 'y', y); pon(o.r, 'height', Math.max(0, yB(g) - 1 - y));
        pon(o.t, 'x', der ? x - 10 - wm : x + 10); pon(o.t, 'y', q(z + 3));
      });
    });
  };
  const pintar = v => {
    actual = v;
    for (let i = N; i < marcasEl.length; i++) op2(marcasEl[i], 0);                /* valores() con menos datos */
    for (let i = 0; i < N; i++) { const c = marcasEl[i]; pon(c, 'cx', v.m[4 * i]); pon(c, 'cy', v.m[4 * i + 1]); c.setAttribute('r', Math.round(v.m[4 * i + 2] * 100) / 100); op2(c, v.m[4 * i + 3]); }
    P.forEach((p, g) => {
      const b = NGV * g, q = k => v.g[b + k];
      pon(p.lMedia, 'x1', q(0)); pon(p.lMedia, 'x2', q(0)); pon(p.lMedia, 'y1', q(3)); pon(p.lMedia, 'y2', q(4)); op2(p.lMedia, q(1));
      const tm = M.fmt(q(2), dec); if (p.tMedia.textContent !== tm) p.tMedia.textContent = tm;
      pon(p.tMedia, 'x', q(0) + 10); op2(p.tMedia, q(5));
      pon(p.banda, 'x', q(6)); pon(p.banda, 'width', Math.max(0, q(7) - q(6))); op2(p.banda, q(8));
      pon(p.tBanda, 'x', q(7) + 10); op2(p.tBanda, q(8));
      pon(p.bigote, 'x1', q(9)); pon(p.bigote, 'x2', q(13));
      pon(p.topes[0], 'x1', q(9)); pon(p.topes[0], 'x2', q(9)); pon(p.topes[1], 'x1', q(13)); pon(p.topes[1], 'x2', q(13));
      pon(p.cuerpo, 'x', q(10)); pon(p.cuerpo, 'width', Math.max(0, q(12) - q(10)));
      pon(p.mdn, 'x1', q(11)); pon(p.mdn, 'x2', q(11)); op2(p.caja, q(14));
      op2(p.nombre, q(15));
      p.rombo.setAttribute('transform', `translate(${r1(q(0))} ${r1(yC(g))})`); op2(p.rombo, q(20));
      op2(p.hist, q(21));
      {
        const yb = yB(g);
        p.barras.forEach((r, c) => { const h = Math.max(0, q(22 + c)); pon(r, 'y', yb - h); pon(r, 'height', h); op2(r, h > .6 ? 1 : 0); });
        let d = '';
        for (let j = 0; j < NS; j++) d += (j ? 'L' : 'M') + r1(X(xCurva[j])) + ' ' + r1(yb - Math.max(0, q(22 + nClases + j)));
        p.densidad.setAttribute('d', d);
      }
      pon(p.lMediana, 'x1', q(16)); pon(p.lMediana, 'x2', q(16)); pon(p.lMediana, 'y1', q(17)); pon(p.lMediana, 'y2', q(18)); op2(p.lMediana, q(19));
    });
    const [ta, tb, to, ee] = v.t, largo = Math.abs(tb - ta), sg = tb >= ta ? 1 : -1;
    pon(lTramo, 'x1', ta); pon(lTramo, 'x2', tb); op2(gTramo, to);
    tics.forEach((l, k) => { const d = ee * (k + 1), cabe = ee > 2 && d <= largo + .05; pon(l, 'x1', cabe ? ta + sg * d : ta); pon(l, 'x2', cabe ? ta + sg * d : ta); op2(l, cabe ? 1 : 0); });
    op2(gEje, v.e[0]); op2(gFila, v.e[1]); op2(raiz, v.e[2]);
    if (centro) pintarCentro(v);
  };

  /* ---------- los cambios ---------- */
  let st = null;
  const x = { libre: null };
  const avisarCambio = () => fig.dispatchEvent(new CustomEvent('grupos:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) }));
  const ponRotulo = t => { if (tRotulo) tRotulo.textContent = t ? M.t(t) : ''; };
  /* lo que se arrastra (arrastrar=): cada dato lleva un aro. Va guiado mientras queden estados con valor= para él y después
     queda libre; lo hecho a mano dura hasta el próximo paso. A los oyentes de escuchar() les llega calculo() en cada cuadro */
  let mano = {};
  const oyentes = new Set(), hayMano = () => Object.keys(mano).length > 0;
  const conMano = s => hayMano() ? Object.assign({}, s, { valor: Object.assign({}, s.valor, mano) }) : s;
  const emitir = (origen, final, A) => { if (oyentes.size && st) { const d = calculoDe(conMano(st), A); oyentes.forEach(f => f(d, { origen, final, figura: fig })); } };
  const enDominio = v => { const d = limites.length === 2 ? limites : (st && st.dominio) || [d0, d1]; return Math.max(d[0], Math.min(d[1], +(Math.round(v / pasoArr) * pasoArr).toFixed(6))); };
  const asa = usaArr ? asasDe(fig, x, {
    valorEn(a, e) { const m = svg.getScreenCTM(); if (!m || !st) return null; const z = escalaDe(st); return enDominio(((e.clientX - m.e) / m.a - z.off) / z.k); },
    poner(a, v, final) { mano[a.i] = enDominio(v); a.g.setAttribute('aria-valuenow', mano[a.i]); pintar(vistaDe(conMano(st))); emitir('mano', final); if (final) avisarCambio(); },
    actual: a => conMano(st).valor[a.i] ?? vals[a.i], paso: () => pasoArr, extremos: () => [enDominio(-1e9), enDominio(1e9)],
    cercana(e) { const d = a => { const q = a.g.getBoundingClientRect(); return Math.hypot(q.x + q.width / 2 - e.clientX, q.y + q.height / 2 - e.clientY); }; return asas.filter(a => a.libre).reduce((m, a) => !m || d(a) < d(m) ? a : m, null); },
    soltar() {}, hayMano, volver() { mano = {}; const t = gsap.timeline(); correrA(st, t, .6, 'vuelta'); x.libre = t; if (M.instantaneo || M.lectura) t.progress(1); }, intento() {}
  }) : null;
  if (asa) todos.forEach(i => { asas.push(asa.nueva({ i, g: M.svg('circle', { class: 'aro-dato', r: r1(rC + 8), role: 'slider', 'aria-label': `${i + 1}` }, gAros) })); });
  const quiereLibre = (s, i) => s.entra && s.vista === 'puntos' && s.puntos && (s.arrastrar === 'todas' || s.arrastrar.includes(i)) && !estados.slice(s.k || 0).some(e => e.valor && i in e.valor);
  const soltarAsas = (s, latir) => asas.forEach(a => { const l = quiereLibre(s, a.i); if (l !== a.libre) asa.libre(a, l, latir); });
  const correrA = (s1, tl, dur, origen) => { const v0 = actual, o = { t: 0 }; tl.fromTo(o, { t: 0 }, { t: 1, duration: dur, ease: MOV.cambio, onUpdate: () => { pintar(mezcla(v0, vistaDe(s1), o.t)); if (o.t >= 1) emitir(origen, true); } }); };
  const _ir = (s1, tl, at, dur = 1) => {
    const s0 = st, V0 = centro ? datosEn(conMano(s0)).V : null;
    mano = {};
    st = s1;
    if (asa) { tl.call(() => asas.forEach(a => { if (a.libre && !quiereLibre(s1, a.i)) asa.libre(a, false); }), null, at); }
    /* un apoyo nuevo en la media entra lejos de ella, la recta se inclina, y se desliza hasta que se nivela (data-apoyo-desde) */
    let sm = null;
    if (centro && s0.entra && s1.entra && s1.vista === 'puntos' && !/^no$/i.test(String(op('apoyoDesde') ?? ''))) {
      const nuevos = claves.map((_, g) => g).filter(g => s1.apoyo[g] === 'media' && s0.apoyo[g] == null);
      if (nuevos.length) { const D = s1.dominio || [d0, d1], ef = efecto(s1); sm = clon(s1); nuevos.forEach(g => { sm.apoyo[g] = num(op('apoyoDesde'), D[0] + (D[1] - D[0]) * (ef[g].m > (D[0] + D[1]) / 2 ? .2 : .8)); }); dur = 2.2; }
    }
    /* un dato que viaja: la media y la mediana se recalculan en cada cuadro con los valores de ese momento */
    const V1 = centro ? datosEn(s1).V : null, viaja = centro && !sm && s0.entra && s0.vista === s1.vista && String(s0.dominio) === String(s1.dominio) && V0.length === V1.length && N <= 400 && V0.some((v, i) => v !== V1[i]);
    if (tRotulo && (s0.rotulo !== s1.rotulo || s0.entra !== s1.entra)) {
      const a = s0.entra && s0.rotulo ? 1 : 0, b = s1.entra && s1.rotulo ? 1 : 0;
      if (a) tl.fromTo(tRotulo, { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, at);
      tl.call(ponRotulo, [s1.rotulo], at + .25);
      if (b) tl.fromTo(tRotulo, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, at + .25);
    }
    const v1 = vistaDe(s1), o = { t: 0 }, previa = actual;
    let v0 = null, empezo = false;
    /* los verbos del mismo clic miden la figura ya en su estado nuevo; antes de que el navegador pinte, vuelve a lo que
       se veía y la tween anima desde ahí (al reconstruir, la tween ya terminó) */
    pintar(v1);
    queueMicrotask(() => { if (!empezo && previa && actual === v1) pintar(previa); });
    tl.fromTo(o, { t: 0 }, { t: 1, duration: dur, ease: sm ? 'none' : MOV.cambio, immediateRender: false, onUpdate: () => {
      empezo = true;
      if (!v0) v0 = actual || v1;
      if (sm) { const T1 = .42, vm = vistaDe(sm), u = o.t < T1 ? o.t / T1 : (o.t - T1) / (1 - T1), z = u >= 1 ? 1 : u * u * (3 - 2 * u), vt = o.t < T1 ? mezcla(v0, vm, z) : mezcla(vm, vistaDe(s1), z);
        /* la cifra de la media se escribe al llegar */
        if (o.t < 1) claves.forEach((_, g) => { if (s0.apoyo[g] == null && s1.apoyo[g] === 'media') vt.C.c[NC * g + 16] *= o.t < T1 ? 0 : Math.max(0, (z - .85) / .15); });
        pintar(vt); return; }
      const vt = mezcla(v0, st === s1 ? vistaDe(s1) : v1, o.t);
      if (viaja && o.t < 1) {
        const A = analizar(V1.map((v, i) => lerp(V0[i], v, o.t))), c = vistaEn(s1, s1.vista, A).C.c;
        GR.forEach((_, g) => [1, 5, 7, 8, 9, 10, 17, 19].concat(s1.apoyo[g] === 'media' && s0.apoyo[g] === 'media' ? [13] : []).forEach(j => { vt.C.c[NC * g + j] = c[NC * g + j]; }));
        if (oyentes.size) emitir('paso', false, A);
      }
      pintar(vt);
    } }, at);
    if (centro) tl.call(() => { emitir('paso', true); if (asa) soltarAsas(s1, true); }, null, at + dur);
    tl.call(avisarCambio, null, at + dur);
  };
  if (usaPerilla) {
    if (!M.perilla) avisar(`${quien}: vista=perilla necesita motor/interaccion.js`);
    else M.perilla.escuchar(fig, (val, d) => {
      const b = [...d.perilla.querySelectorAll('button[data-valor]')].map(e => e.dataset.valor);
      const l = (b.length ? b : String(d.perilla.dataset.valores || '').trim().split(/[;\s]+/)).map(vistaDeTexto);
      if (!l.length || l.some(t => !t || t === 'perilla')) { avisar(`${quien}: los valores de su perilla deben ser vistas (puntos, cajas, histograma, rangos)`); return; }
      per.hay = true; per.pos = d.posicion; per.vistas = l;
      if (st && actual && st.vista === 'perilla') { pintar(vistaDe(st)); if (d.final) avisarCambio(); }
    });
  }
  /* desde JavaScript, al instante (la perilla de la clase lleva la figura cuadro a cuadro) */
  const directo = (k, g0, v, neutro) => {
    const g = grupoDe(g0);
    if (g < 0 || !st) { if (g < 0) avisar(`${quien}: ${k}: «${g0}» no es un grupo (${claves.join(', ')})`); return; }
    st = clon(st);
    if (v == null || v === neutro) delete st[k][g]; else st[k][g] = v;
    pintar(vistaDe(st));
    avisarCambio();
  };
  const modasDe = (A, G) => { const c = new Map(); G.idx.forEach(i => { const v = +A.V[i].toFixed(6); c.set(v, (c.get(v) || 0) + 1); }); const mx = Math.max(...c.values()); return mx > 1 ? [...c.keys()].filter(v => c.get(v) === mx).sort((a, b) => a - b) : []; };
  /* las cifras de lo que se ve (con el desplazamiento, la dispersión y los valores del estado), para una frase viva */
  function calculoDe(s, A = datosEn(s)) {
    const GR = A.GR, ef = efecto(s, A), o = { grupos: {}, vista: s.vista };
    GR.forEach((G, g) => { const e = ef[g]; o.grupos[G.k] = { n: G.n, media: e.m, de: e.de, mediana: e.f(G.md), q1: e.f(G.q1), q3: e.f(G.q3), min: e.f(G.min), max: e.f(G.max), modas: modasDe(A, G) }; });
    if (nG >= 2) {
      const a = GR[0], b = GR[1], va = ef[0].de ** 2 / a.n, vb = ef[1].de ** 2 / b.n, ee = eeDe(ef), eeW = Math.sqrt(va + vb);
      o.diferencia = ef[0].m - ef[1].m; o.ee = ee; o.gl = a.n + b.n - 2; o.t = ee ? o.diferencia / ee : NaN;
      o.welch = { ee: eeW, t: eeW ? o.diferencia / eeW : NaN, gl: eeW ? (va + vb) ** 2 / (va ** 2 / (a.n - 1) + vb ** 2 / (b.n - 1)) : NaN };
    }
    return o;
  }
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = Object.assign(clon(inicial), { entra: false });
      mano = {};
      if (asa) asas.forEach(a => asa.libre(a, false));
      ponRotulo(inicial.rotulo);
      if (tRotulo) gsap.set(tRotulo, { opacity: 0 });
      pintar(vistaDe(st));
    },
    /* el eje y los nombres aparecen y, si el estado inicial las muestra, las marcas entran de izquierda a derecha */
    entrada(tl, at) { _ir(clon(inicial), tl, at, 1.1); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(Object.assign(siguiente(st, e), centro ? { k: estados.indexOf(e) + 1 } : {}), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    vista(v, tl, at) { x.aplicar({ vista: v }, tl, at); },
    desplazar(g, d) { directo('desplazar', g, d, 0); },
    dispersar(g, k) { directo('dispersar', g, k, 1); },
    estado: () => clon(st),
    calculo: () => calculoDe(conMano(st || inicial)),
    /* los datos en vivo (22 dic): una lista (un solo grupo, o el primero), { E: […], C: […] } o una lista por grupo; puede traer
       otra cantidad de datos. Sin línea de tiempo, al instante; las barras, la media y la mediana se recalculan. Dura al volver */
    valores(v, tl, at) {
      const nuevo = leer(v), porG = {};
      if (nuevo && typeof nuevo === 'object' && !Array.isArray(nuevo)) for (const k in nuevo) porG[k] = numeros(nuevo[k]);
      else if (Array.isArray(nuevo) && Array.isArray(nuevo[0])) nuevo.forEach((l, g) => { if (claves[g] != null) porG[claves[g]] = numeros(l); });
      else porG[claves[0]] = numeros(nuevo);
      for (const k in porG) if (!claves.includes(k) || !porG[k].length || porG[k].some(z => !Number.isFinite(z))) { avisar(`${quien}: valores(): «${k}» no es un grupo con números`); return; }
      pararLibre(x);
      const V = [], K = [];
      claves.forEach(k => (porG[k] || GR[claves.indexOf(k)].idx.map(i => vals[i])).forEach(z => { V.push(z); K.push(k); }));
      const igual = K.length === N && K.every((k, i) => k === gk[i]);
      vals = V; gk = K; N = V.length; mano = {}; memo.clear();
      if (!igual) { gi = gk.map(k => claves.indexOf(k)); todos = [...Array(N).keys()]; }
      base0 = analizar(vals); GR = base0.GR;
      if (!igual) {
        desfase = todos.map(i => base0.pos[i] / Math.max(1, N - 1) * DESF);
        todos.forEach(i => { if (!marcasEl[i]) marcasEl[i] = M.svg('circle', { r: rad }); if (marcasEl[i].parentNode !== P[gi[i]].pers) P[gi[i]].pers.appendChild(marcasEl[i]); if (usaRot && !valEl[i]) valEl[i] = texto(gVal, 0, 0, '', 'valor-dato'); });
        valEl.slice(N).forEach(t => op2(t, 0));
      }
      todos.forEach(i => marcasEl[i].setAttribute('class', claseMarca(i)));
      if (!st) return;
      if (tl) { _ir(clon(st), tl, at || 0); return; }
      pintar(vistaDe(st));
      emitir('valores', true);
      avisarCambio();
    },
    /* escuchar(fn): fn(calculo, { origen: 'paso' | 'mano' | 'vuelta' | 'valores', final }) en cada cuadro; llama ya. Devuelve cómo dejar de oír */
    escuchar(fn) { oyentes.add(fn); if (st) fn(calculoDe(conMano(st)), { origen: 'inicio', final: true, figura: fig }); return () => oyentes.delete(fn); },
    /* dónde queda cada recta (en unidades del dibujo, y de 0 a 1 del alto), para poner algo a su altura */
    medidas: () => ({ ancho: W, alto: H, x0, x1: x0 + AW, grupos: Object.fromEntries(claves.map((k, g) => [k, { arriba: yT(g), recta: yB(g), arribaRel: yT(g) / H, rectaRel: yB(g) / H }])) })
  });
  return x;
}));

/* ---------- texto con <i>, <sub> y <b> partido en renglones que caben en un ancho (árbol N y cadena O) ---------- */
function palabrasSVG(html) {
  const out = []; let cls = '', cur = null;
  String(html).split(/(<\/?[a-zA-Z][^<>]*>)/).forEach(p => {
    if (!p) return;
    const m = p.match(/^<(\/?)([a-zA-Z]+)[^<>]*>$/);
    if (m) { cls = m[1] ? '' : m[2] === 'i' ? 'sim' : m[2] === 'sub' ? 'sub' : m[2] === 'b' ? 'neg' : ''; return; }
    /* 18 dic: el espacio duro (U+00A0, U+202F) no parte el renglón: «100\u00a0%» queda junto */
    p.split(/([^\S\u00a0\u202f]+)/).forEach(t => { if (!t) return; if (/^[^\S\u00a0\u202f]+$/.test(t)) { cur = null; return; } if (!cur) { cur = []; out.push(cur); } cur.push({ t, cls }); });
  });
  return out;
}
/* los renglones de un texto (pasa por Motor.t): [{ p: [palabras], w: ancho }]; la negrilla se mide un 5 % más ancha */
function renglonesSVG(html, max, fuente) {
  const esp = ancho(' ', fuente), ls = [];
  let l = null;
  palabrasSVG(M.t(String(html))).forEach(p => {
    const w = p.reduce((a, s) => a + ancho(s.t, fuente) * (s.cls === 'sub' ? .78 : s.cls === 'neg' ? 1.05 : 1), 0);
    if (l && l.w + esp + w <= max) { l.p.push(p); l.w += esp + w; } else { l = { p: [p], w }; ls.push(l); }
  });
  return ls.length ? ls : [{ p: [], w: 0 }];
}
function escribirSVG(padre, x, y, l, cls) {
  const t = M.svg('text', { x: r1(x), y: r1(y), class: cls }, padre);
  l.p.forEach((p, i) => p.forEach((s, j) => { M.svg('tspan', s.cls ? { class: s.cls } : {}, t).textContent = (i && !j ? ' ' : '') + s.t; }));
  return t;
}

/* ======================= N2. árbol vertical: una jerarquía que crece, con bandejas ======================= */
/* figure.arbol con data-orientacion="vertical" (11 dic 2026; GAP B de la Clase 3 de Estadística PUJ 2027-1). El mismo
   esquema (nodos, hojas y caminos) dibujado de arriba abajo, como una jerarquía: tipos de variables, refuerzo y castigo,
   fuentes de evidencia de validez. Cada hoja va a su profundidad (una hoja de arriba no baja cuando otra rama crece), el
   árbol crece por estados (entra y sale; una caja sin hijos a la vista se dibuja como hoja y se vuelve nodo cuando le
   llegan) y cada caja puede llevar debajo una bandeja que recibe tarjetas (interaccion.js). La geometría es una función
   de las bandejas que hay: al ponerlas o quitarlas, las mismas cajas se corren a su lugar (TRANSFORMAR). */
function arbolVertical(fig, op, quien, E, lista, raizN) {
  const esSVG = fig instanceof SVGSVGElement;
  const L_ = letraDe(), L = Math.max(LETRA_MIN, num(op('letra'), 28), L_.p), LR = L_.p ? L : Math.max(LETRA_MIN, L - 2), INT = 1.22, MG = 8, SEP = 14;
  const F = SANS(L, 600), FR = SANS(LR);
  /* data-bandejas-en="renglones" (22 dic 2026; estilo «a los lados», fase 2): el mismo árbol como un índice, con una caja por
     renglón (los hijos, corridos a la derecha bajo su padre) y la bandeja de cada caja al lado, a todo el ancho que queda.
     Sirve cuando el texto que cae es largo. Los estados, los caminos, el recuadro y el arrastre son los mismos */
  const enRen = /^(rengl|fila|vert)/i.test(String(op('bandejasEn') ?? '').trim());
  const hueco = num(op('hueco'), enRen ? 18 : 36), wMax = num(op('anchoNodo'), 300);
  const altoB = num(op('altoBandeja'), enRen ? 150 : 360), anchoB = num(op('anchoBandeja'), enRen ? 900 : 420);
  const term = n => !n.ramas.length;
  const llano = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  /* ---------- la estructura: la profundidad de cada caja y las columnas (una por caja sin hijos) ---------- */
  let ciclo = false;
  (function prof(n, d, pila) {
    if (pila.includes(n)) { ciclo = true; return; }
    if (n.d == null || d > n.d) { n.d = d; n.padre = pila[pila.length - 1] || null; }
    n.ramas.forEach(r => prof(E[r.va], d + 1, [...pila, n]));
  })(raizN, 0, []);
  if (ciclo) { avisar(`${quien}: las ramas forman un ciclo`); return null; }
  const vivos = lista.filter(n => n.d != null);
  const dMax = Math.max(...vivos.map(n => n.d));
  /* hojasEnSuProfundidad=no: todas las hojas en la última fila (como las del árbol horizontal) */
  if (!si(op('hojasEnSuProfundidad'), true)) vivos.forEach(n => { if (term(n)) n.d = dMax; });
  vivos.forEach(n => { n.hijos = [...new Set(n.ramas.map(r => E[r.va]))].filter(h => h.padre === n); });
  const columnas = [];
  (function col(n) {
    if (!n.hijos.length) { n.cols = [columnas.length]; columnas.push(n); return; }
    n.cols = [];
    n.hijos.forEach(h => { col(h); n.cols.push(...h.cols); });
  })(raizN);

  /* ---------- textos y medidas fijas: todas las cajas del mismo ancho; el alto, el de su fila ---------- */
  vivos.forEach(n => { n.ls = renglonesSVG(n.html, wMax - 36, F); });
  const wBox = Math.max(150, Math.ceil(Math.max(...vivos.map(n => Math.max(...n.ls.map(l => l.w)))) + 40));
  const hFila = Array(dMax + 1).fill(0);
  vivos.forEach(n => { hFila[n.d] = Math.max(hFila[n.d], n.ls.length * L * INT + 26); });
  const ramas = [];
  vivos.forEach(n => n.ramas.forEach((r, k) => {
    const html = M.t(String(r.rotulo || '')), i = html.indexOf(' ('), partes = !html.trim() ? [] : i > 0 ? [html.slice(0, i), html.slice(i + 1)] : [html];
    ramas.push({ de: n, a: E[r.va], k, clave: n.id + ':' + k, ls: partes.map(p => renglonesSVG(p, Infinity, FR)[0]), llano: llano(sinTags(html)) });
  }));
  const nlRot = Math.max(0, ...ramas.map(r => r.ls.length)), TALLO = 22;
  const entreFilas = num(op('fila'), nlRot ? Math.round(TALLO + 12 + nlRot * LR * 1.15 + 16) : 64);
  const titulo = op('raiz') != null && String(op('raiz')).trim() ? M.t(String(op('raiz'))) : '';
  const lsTit = titulo ? renglonesSVG(titulo, wMax * 1.6, F) : [];
  const yFila = [MG + (lsTit.length ? lsTit.length * L * 1.15 + 14 : 0)];
  for (let d = 1; d <= dMax; d++) yFila[d] = yFila[d - 1] + hFila[d - 1] + entreFilas;
  const yArbol = yFila[dMax] + hFila[dMax];

  /* ---------- la geometría, según las bandejas que hay: cada bandeja pide su ancho a las columnas que cubre ---------- */
  /* en renglones: el orden del índice, la sangría de cada nivel (caben el codo y el rótulo de la rama) y dónde empieza la bandeja */
  const indice = [];
  (function baja(n) { indice.push(n); n.hijos.forEach(baja); })(raizN);
  const SANGRIA = 58 + (nlRot ? Math.ceil(Math.max(...ramas.map(r => Math.max(0, ...r.ls.map(l => l.w))))) + 6 : 0), xBan = MG + dMax * SANGRIA + wBox + 22;
  const geoRen = B => {
    const cx = {}, y = {}, tr = {};
    let yy = yFila[0];
    indice.forEach((n, i) => {
      const con = B.includes(n.id), h = hFila[n.d], alto = con ? Math.max(altoB, h) : h;
      if (i) yy += hueco;
      cx[n.id] = MG + n.d * SANGRIA + wBox / 2; y[n.id] = yy + (alto - h) / 2;
      if (con) tr[n.id] = { x: xBan, y: yy, w: anchoB, h: alto };
      yy += alto;
    });
    return { W: B.length ? xBan + anchoB + MG : MG + dMax * SANGRIA + wBox + MG, H: yy + MG, cx, y, tr };
  };
  const geo = B => {
    if (enRen) return geoRen(B);
    const w = columnas.map(() => wBox);
    B.forEach(id => {
      const cs = E[id].cols, total = cs.reduce((a, c) => a + w[c], 0) + hueco * (cs.length - 1);
      if (total < anchoB) cs.forEach(c => { w[c] += (anchoB - total) / cs.length; });
    });
    const x0 = [], x1 = [];
    let x = MG;
    w.forEach((wc, c) => { x0[c] = x; x1[c] = x + wc; x += wc + hueco; });
    const cx = {};
    (function centro(n) {
      if (!n.hijos.length) { cx[n.id] = (x0[n.cols[0]] + x1[n.cols[0]]) / 2; return; }
      n.hijos.forEach(centro);
      cx[n.id] = (cx[n.hijos[0].id] + cx[n.hijos[n.hijos.length - 1].id]) / 2;
    })(raizN);
    const tr = {};
    let fondo = yArbol;
    B.forEach(id => {
      const n = E[id], y = yFila[n.d] + hFila[n.d] + SEP;
      tr[id] = { x: x0[n.cols[0]], y, w: x1[n.cols[n.cols.length - 1]] - x0[n.cols[0]] };
      fondo = Math.max(fondo, y + altoB);
    });
    B.forEach(id => { tr[id].h = fondo - tr[id].y; });
    return { W: x - hueco + MG, H: fondo + MG, cx, tr };
  };
  const mezcla = (a, b, t) => {
    if (t >= 1) return b;
    if (t <= 0) return a;
    const g = { W: lerp(a.W, b.W, t), H: lerp(a.H, b.H, t), cx: {}, tr: {} };
    for (const k in b.cx) g.cx[k] = lerp(a.cx[k], b.cx[k], t);
    if (b.y) { g.y = {}; for (const k in b.y) g.y[k] = lerp(a.y[k], b.y[k], t); }
    new Set([...Object.keys(a.tr), ...Object.keys(b.tr)]).forEach(k => {
      const p = a.tr[k] || b.tr[k], q = b.tr[k] || a.tr[k];
      g.tr[k] = { x: lerp(p.x, q.x, t), y: lerp(p.y, q.y, t), w: lerp(p.w, q.w, t), h: lerp(p.h, q.h, t) };
    });
    return g;
  };

  /* ---------- el SVG y la capa HTML de las bandejas (encima, a la misma escala) ---------- */
  const G0 = geo([]), yN = (G, n) => G.y ? G.y[n.id] : yFila[n.d];
  if (sonda) {                                        /* conLetra: cuenta el estado que más ocupa (con sus bandejas) */
    sonda.tope = !!fig.closest('.escenario') && !/^libre$/i.test(String(op('escala') ?? '').trim());
    [op('bandejas'), ...estadosDe(op).map(e => e.bandejas)].forEach(v => {
      const s = String(v ?? '').trim(), ids = /^tod[oa]s?$/i.test(s) ? vivos.map(n => n.id) : s.split(/[\s,]+/).filter(t => E[t] && E[t].d != null);
      if (ids.length) { if (!enRen) sonda.guarda = true;   /* las tarjetas chicas van a la escala del dibujo: crecer no puede encogerlas */ const g = geo(vivos.filter(n => ids.includes(n.id)).map(n => n.id)); G0.W = Math.max(G0.W, g.W); G0.H = Math.max(G0.H, g.H); }
    });
  }
  const svg = lienzoSVG(fig, G0.W, G0.H, 'd-arbol');
  svg.classList.add('vertical');
  if (enRen) svg.classList.add('en-renglones');
  if (L !== 28) svg.style.setProperty('--d-letra', L + 'px');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const tTit = lsTit.map((l, i) => escribirSVG(raiz, 0, yFila[0] - 14 - (lsTit.length - 1 - i + .5) * L * 1.15, l, 'raiz-arbol' + (enRen ? ' inicio' : '')));
  const gB = M.svg('g', { class: 'bandejas' }, raiz), gR = M.svg('g', { class: 'ramas' }, raiz), gN = M.svg('g', { class: 'nodos' }, raiz);
  let capa = null;
  if (!esSVG) {
    fig.querySelectorAll(':scope > .arbol-capa').forEach(c => c.remove());
    capa = document.createElement('div');
    capa.className = 'arbol-capa' + (enRen ? ' en-renglones' : '');
    if (L_.p) capa.style.setProperty('--piso', L_.p + 'px');
    fig.insertBefore(capa, [...fig.children].find(c => c.matches('figcaption')) || null);
  }
  ramas.forEach(r => {
    r.g = M.svg('g', { class: `rama r-${nombreClase(r.de.id)}-${r.k + 1} a-${nombreClase(r.a.id)}` }, gR);
    r.linea = M.svg('path', { class: 'linea', pathLength: 1 }, r.g);
    r.viva = M.svg('path', { class: 'viva', pathLength: 1 }, r.g);
    r.izq = !enRen && G0.cx[r.a.id] < G0.cx[r.de.id] - 1;
    r.rot = r.ls.map(l => escribirSVG(r.g, 0, 0, l, 'rotulo-rama ' + (r.izq ? 'fin' : 'inicio')));
  });
  vivos.forEach(n => {
    const h = hFila[n.d];
    n.g = M.svg('g', { class: term(n) ? `hoja h-${nombreClase(n.id)}` : `nodo n-${nombreClase(n.id)}` }, gN);
    M.svg('rect', { x: 0, y: 0, width: r1(wBox), height: r1(h), rx: 12 }, n.g);
    n.ls.forEach((l, i) => escribirSVG(n.g, wBox / 2, h / 2 + (i - (n.ls.length - 1) / 2) * L * INT, l, 'texto-nodo'));
    n.bg = M.svg('g', { class: `bandeja b-${nombreClase(n.id)}` }, gB);
    n.br = M.svg('rect', { class: 'marco-bandeja', rx: 14 }, n.bg);
    if (capa) {
      n.bc = document.createElement('div');
      n.bc.className = `bandeja-caja b-${nombreClase(n.id)}`;
      n.bc.dataset.bandeja = n.id;
      capa.append(n.bc);
    }
  });
  const bandejaEls = n => [n.bg, n.bc].filter(Boolean);
  /* recuadro=<cajas>|no (13 dic 2026; cosecha de la Clase 3b de Estadística PUJ 2027-1): un recuadro en el principal que
     encierra la bandeja de esas cajas con lo que cayó en ella (CONTENER no mide sobre las tarjetas chicas). Es un
     div.recuadro-bandeja.b-<id> de la capa HTML, a 6 px de la bandeja; se crea solo para las cajas que lo usan */
  const RQ = 6;
  const ponRq = n => { const t = cur.tr[n.id]; if (!n.rq || !t) return; Object.assign(n.rq.style, { left: r1(t.x - RQ) + 'px', top: r1(t.y - RQ) + 'px', width: r1(t.w + 2 * RQ) + 'px', height: r1(t.h + 2 * RQ) + 'px' }); };
  const rqDe = n => {
    if (!n.rq && capa) { n.rq = document.createElement('div'); n.rq.className = `recuadro-bandeja b-${nombreClase(n.id)}`; capa.append(n.rq); gsap.set(n.rq, { opacity: 0 }); ponRq(n); }
    return n.rq || null;
  };
  /* la capa HTML sigue al dibujo: el mismo origen y la misma escala que el viewBox dentro de la caja de la figura */
  let cur = G0;
  const tope = !esSVG && !!fig.closest('.escenario') && !/^libre$/i.test(String(op('escala') ?? '').trim());
  if (tope) fig.classList.add('arbol-tope');
  const acomodar = () => {
    if (!capa || !svg.isConnected) return;
    const fr = fig.getBoundingClientRect(), sr = svg.getBoundingClientRect();
    if (!sr.width || !sr.height || !fig.offsetWidth) return;
    const e = fr.width / fig.offsetWidth || 1, cw = sr.width / e, ch = sr.height / e, k = Math.min(cw / cur.W, ch / cur.H);
    const x = (sr.left - fr.left) / e + (cw - cur.W * k) / 2, y = (sr.top - fr.top) / e + (ch - cur.H * k) / 2;
    capa.style.width = r1(cur.W) + 'px'; capa.style.height = r1(cur.H) + 'px';
    capa.style.transform = `translate(${r1(x)}px, ${r1(y)}px) scale(${r3(k)})`;
  };
  const pinta = G => {
    cur = G;
    svg.setAttribute('viewBox', `0 0 ${r1(G.W)} ${r1(G.H)}`);
    if (!esSVG) { svg.setAttribute('width', r1(G.W)); svg.setAttribute('height', r1(G.H)); }
    vivos.forEach(n => n.g.setAttribute('transform', `translate(${r1(G.cx[n.id] - wBox / 2)} ${r1(yN(G, n))})`));
    tTit.forEach(t => t.setAttribute('x', r1(enRen ? MG : G.cx[raizN.id])));
    if (enRen) ramas.forEach(r => {                   /* un codo: baja bajo la caja del padre y entra por el lado a la del hijo */
      const xa = G.cx[r.de.id] - wBox / 2 + 26, ya = yN(G, r.de) + hFila[r.de.d], yb = yN(G, r.a) + hFila[r.a.d] / 2, xb = G.cx[r.a.id] - wBox / 2, nl = r.ls.length;
      const d = `M${r1(xa)} ${r1(ya)}V${r1(yb)}H${r1(xb)}`;
      r.linea.setAttribute('d', d); r.viva.setAttribute('d', d);
      r.rot.forEach((t, i) => { t.setAttribute('x', r1(xa + 12)); t.setAttribute('y', r1(yb - 8 - (nl - i - .5) * LR * 1.15)); });
    });
    else ramas.forEach(r => {
      const xa = G.cx[r.de.id], xb = G.cx[r.a.id], ya = yFila[r.de.d] + hFila[r.de.d], yb = yFila[r.a.d];
      const ym = ya + (nlRot ? TALLO : entreFilas / 2);
      const d = Math.abs(xa - xb) < .5 ? `M${r1(xa)} ${r1(ya)}V${r1(yb)}` : `M${r1(xa)} ${r1(ya)}V${r1(ym)}H${r1(xb)}V${r1(yb)}`;
      r.linea.setAttribute('d', d); r.viva.setAttribute('d', d);
      r.rot.forEach((t, i) => { t.setAttribute('x', r1(xb + (r.izq ? -10 : 10))); t.setAttribute('y', r1(ym + 12 + (i + .5) * LR * 1.15)); });
    });
    vivos.forEach(n => {
      const t = G.tr[n.id] || { x: 0, y: 0, w: 0, h: 0 };
      n.br.setAttribute('x', r1(t.x)); n.br.setAttribute('y', r1(t.y)); n.br.setAttribute('width', r1(t.w)); n.br.setAttribute('height', r1(t.h));
      if (n.bc) Object.assign(n.bc.style, { left: r1(t.x) + 'px', top: r1(t.y) + 'px', width: r1(t.w) + 'px', height: r1(t.h) + 'px' });
      ponRq(n);
    });
    /* en un escenario el dibujo no crece más allá de su tamaño natural (data-escala="libre" lo deja llenar su caja) */
    if (tope) { fig.style.setProperty('--arbol-w', r1(G.W) + 'px'); fig.style.setProperty('--arbol-h', r1(G.H) + 'px'); }
    acomodar();
  };
  if (capa && window.ResizeObserver) { const ro = new ResizeObserver(acomodar); ro.observe(fig); ro.observe(svg); }
  /* al cambiar de paso o de diapositiva la caja del escenario ya es otra: la capa se acomoda en el acto */
  if (capa) document.addEventListener('motor:cambio', acomodar);

  /* ---------- caminos y estados ---------- */
  const CAM = (() => { const v = leer(op('caminos')); return v && typeof v === 'object' && !Array.isArray(v) ? v : typeof v === 'string' ? pares(v) : {}; })();
  const hasta = id => { const out = []; (function ir(n, c) { n.ramas.forEach((r, k) => { const a = E[r.va], c2 = [...c, n.id + ':' + k]; if (a.id === id) out.push(c2); else if (!term(a)) ir(a, c2); }); })(raizN, []); return out.flat(); };
  const ramaDe = t => {
    const i = t.indexOf(':'), n = i > 0 ? E[t.slice(0, i).trim()] : null, q = llano(t.slice(i + 1));
    return n && n.d != null ? ramas.find(x => x.de === n && (/^\d+$/.test(q) ? x.k === +q - 1 : q && x.llano.startsWith(q))) || null : null;
  };
  const caminoDe = v => {
    const s = String(v ?? '').trim(), out = [];
    if (!s || /^no$/i.test(s)) return out;
    s.split('+').forEach(parte => {
      let p = parte.trim();
      if (CAM[p] != null) p = String(CAM[p]).trim();
      else if (E[p] && E[p].d != null && !p.includes(':')) { out.push(...hasta(p)); return; }
      p.split(/\s+(?=[^\s:]+:)/).forEach(t => {
        const r = ramaDe(t);
        if (!r) avisar(`${quien}: camino «${parte.trim()}»: no encuentro «${t}» (un camino de data-caminos, una caja o «nodo:rama» con el rótulo o el número de la rama)`);
        else out.push(r.clave);
      });
    });
    return [...new Set(out)];
  };
  /* cajas («cuali nominal»), ramas («cuali:1») o «todo» */
  const piezasDe = (v, soloCajas) => {
    const s = String(v ?? '').trim(), out = [];
    if (!s || /^no$/i.test(s)) return out;
    s.split(/[\s,]+/).filter(Boolean).forEach(t => {
      if (/^tod[oa]s?$/i.test(t)) { vivos.forEach(n => out.push(n.id)); return; }
      if (E[t] && E[t].d != null) { out.push(t); return; }
      const r = !soloCajas && t.includes(':') ? ramaDe(t) : null;
      if (r) out.push(r.clave);
      else avisar(`${quien}: «${t}» no es una caja del árbol (${vivos.map(n => n.id).join(', ')})${soloCajas ? '' : ' ni una rama («nodo:número»)'}`);
    });
    return [...new Set(out)];
  };
  const CLAVES_E = ['entra', 'sale', 'bandejas', 'camino', 'foco', 'atenuar', 'ver', 'recuadro'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'camino') o.camino = caminoDe(v);
      else if (k === 'foco') { if (/^no$/i.test(v) || v === '') o.foco = ''; else if (E[v] && E[v].d != null) o.foco = v; else avisar(`${quien}: foco=«${v}» no es una caja del árbol`); }
      else if (k === 'atenuar') o.atenuar = /^auto$/i.test(v) ? 'auto' : si(v, true) ? 'si' : 'no';
      else if (k === 'ver') o.ver = si(v, true);
      else if (k === 'bandejas') o.bandejas = piezasDe(v, true);
      else if (k === 'recuadro') o.recuadro = piezasDe(v, true);
      else o[k] = piezasDe(v);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  if (esSVG && (op('bandejas') != null || estados.some(e => e.bandejas && e.bandejas.length))) avisar(`${quien}: las bandejas necesitan un <figure class="arbol"> (no un svg anidado)`);
  if (esSVG && estados.some(e => e.recuadro && e.recuadro.length)) avisar(`${quien}: recuadro= necesita un <figure class="arbol"> con bandejas (no un svg anidado)`);
  const clon = s => JSON.parse(JSON.stringify(s));
  /* lo que entra en un estado empieza oculto (si antes no sale); data-ocultos suma lo que maneje el JavaScript */
  const ocultos0 = new Set(op('ocultos') != null ? piezasDe(op('ocultos')) : []);
  { const vistos = new Set(); estados.forEach(e => { (e.sale || []).forEach(k => vistos.add(k)); (e.entra || []).forEach(k => { if (!vistos.has(k)) { ocultos0.add(k); vistos.add(k); } }); }); }
  const enOrden = B => vivos.filter(n => B.includes(n.id)).map(n => n.id);
  const inicial = { ver: true, camino: [], foco: '', atenuar: 'auto', ocultos: [...ocultos0], bandejas: [], recuadro: [] };
  { const e = {}; ['camino', 'foco', 'atenuar', 'ver', 'bandejas', 'recuadro'].forEach(k => { if (op(k) != null) e[k] = op(k); }); Object.assign(inicial, normal(e)); inicial.bandejas = enOrden(inicial.bandejas); }
  [...inicial.recuadro, ...estados.flatMap(e => e.recuadro || [])].forEach(id => rqDe(E[id]));
  const siguiente = (s0, e) => {
    const s = clon(s0);
    if (e.entra || e.sale) { const oc = new Set(s.ocultos); (e.entra || []).forEach(k => oc.delete(k)); (e.sale || []).forEach(k => oc.add(k)); s.ocultos = [...oc]; }
    ['camino', 'foco', 'atenuar', 'ver', 'recuadro'].forEach(k => { if (e[k] !== undefined) s[k] = e[k]; });
    if (e.bandejas) s.bandejas = enOrden(e.bandejas);
    return s;
  };
  /* lo que se ve: por rama, caja y bandeja, si está, si va en el camino y si baja al 60 % */
  const vista = s => {
    const oc = new Set(s.ocultos), enc = new Set(s.camino), v = { r: {}, n: {}, b: {}, q: {}, orden: [] };
    const visN = n => !oc.has(n.id), visR = r => visN(r.de) && visN(r.a) && !oc.has(r.clave);
    const nodosEnc = new Set(), completo = ramas.some(r => enc.has(r.clave) && term(r.a));
    ramas.forEach(r => { if (enc.has(r.clave)) { nodosEnc.add(r.de.id); nodosEnc.add(r.a.id); } });
    const bajar = s.atenuar === 'si' || (s.atenuar === 'auto' && completo);
    ramas.forEach(r => { const on = enc.has(r.clave); v.r[r.clave] = { vis: visR(r), on, aten: s.foco ? r.de.id !== s.foco : bajar && !on }; });
    vivos.forEach(n => {
      const on = nodosEnc.has(n.id) && (term(n) || ramas.some(r => r.de === n && enc.has(r.clave)));
      v.n[n.id] = { vis: visN(n), on, foco: s.foco === n.id, aten: s.foco ? s.foco !== n.id : bajar && !on, sinHijos: !term(n) && !ramas.some(r => r.de === n && visR(r)) };
      v.b[n.id] = s.bandejas.includes(n.id) && visN(n);
      v.q[n.id] = v.b[n.id] && (s.recuadro || []).includes(n.id);
    });
    v.orden = ramas.filter(r => enc.has(r.clave)).sort((a, b) => a.de.d - b.de.d).map(r => r.clave);
    return v;
  };
  let st = null;
  const pone = (el, cls, on) => el.classList.toggle(cls, on);
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const trazo = (el, a, b, tl, at, dur) => { if (a !== b) tl.fromTo(el, { attr: { 'stroke-dashoffset': a } }, { attr: { 'stroke-dashoffset': b }, duration: dur, ease: 'power2.inOut', immediateRender: false }, at); };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const at60 = ATEN_D(), v0 = vista(s0), v1 = vista(s1), nivel = o => o.vis ? (o.aten ? at60 : 1) : 0;
    if (s0.ver !== s1.ver) fundir([raiz, capa].filter(Boolean), s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    /* las bandejas cambian: las mismas cajas se corren a su lugar */
    let tB = at;
    if (s0.bandejas.join(' ') !== s1.bandejas.join(' ')) {
      const g0 = geo(s0.bandejas), g1 = geo(s1.bandejas), o = { t: 0 };
      tl.fromTo(o, { t: 0 }, { t: 1, duration: .8, ease: MOV.cambio, immediateRender: false, onUpdate: () => pinta(mezcla(g0, g1, o.t)) }, at);
      tB = at + .45;
    }
    /* lo que entra: primero su rama, que crece desde el padre, y después la caja; fila por fila */
    const entran = vivos.filter(n => !v0.n[n.id].vis && v1.n[n.id].vis), d0 = entran.length ? Math.min(...entran.map(n => n.d)) : 0;
    const tDe = n => at + (n.d - d0) * .3;
    const turno = {}, llega = {};
    let k = 0;
    v1.orden.forEach(c => { if (!v0.r[c].on) turno[c] = k++; });
    ramas.forEach(r => {
      const a = v0.r[r.clave], b = v1.r[r.clave], na = nivel(a), nb = nivel(b);
      if (!a.vis && b.vis) {
        const t = entran.includes(r.a) ? tDe(r.a) : at;
        tl.fromTo(r.g, { opacity: 0 }, { opacity: nb, duration: .15, immediateRender: false }, t);
        trazo(r.linea, 1, 0, tl, t, .45);
        if (r.rot.length) tl.fromTo(r.rot, { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, t + .3);
      } else fundir(r.g, na, nb, tl, at, b.vis ? .45 : .3);
      if (a.on !== b.on) {
        const t = at + (turno[r.clave] ?? 0) * .3;
        trazo(r.viva, a.on ? 0 : 1, b.on ? 0 : 1, tl, b.on ? t : at, b.on ? .45 : .3);
        tl.call(pone, [r.g, 'en-camino', b.on], b.on ? t + .1 : at);
        if (b.on) { llega[r.de.id] = Math.min(llega[r.de.id] ?? Infinity, t); llega[r.a.id] = Math.min(llega[r.a.id] ?? Infinity, t + .4); }
      }
    });
    vivos.forEach(n => {
      const a = v0.n[n.id], b = v1.n[n.id], na = nivel(a), nb = nivel(b);
      if (!a.vis && b.vis) tl.fromTo(n.g, { opacity: 0 }, { opacity: nb, duration: .45, immediateRender: false }, tDe(n) + (n.padre && v1.n[n.padre.id].vis ? .3 : 0));
      else fundir(n.g, na, nb, tl, at, b.vis ? .45 : .3);
      if (a.on !== b.on) tl.call(pone, [n.g, 'en-camino', b.on], b.on ? (llega[n.id] ?? at) : at);
      if (a.foco !== b.foco) tl.call(pone, [n.g, 'en-foco', b.foco], at + .1);
      if (a.sinHijos !== b.sinHijos) tl.call(pone, [n.g, 'sin-hijos', b.sinHijos], at + .15);
      if (v0.b[n.id] !== v1.b[n.id]) fundir(bandejaEls(n), v0.b[n.id] ? 1 : 0, v1.b[n.id] ? 1 : 0, tl, v1.b[n.id] ? Math.max(tB, tDe(n)) : at, v1.b[n.id] ? .45 : .3);
      if (v0.q[n.id] !== v1.q[n.id] && rqDe(n)) fundir(n.rq, v0.q[n.id] ? 1 : 0, v1.q[n.id] ? 1 : 0, tl, v1.q[n.id] ? Math.max(tB, at) + .1 : at, v1.q[n.id] ? .45 : .3);
    });
    if (tTit.length) fundir(tTit, v0.n[raizN.id].vis ? 1 : 0, v1.n[raizN.id].vis ? 1 : 0, tl, at);
    tl.call(() => fig.dispatchEvent(new CustomEvent('arbol:cambio', { bubbles: true, detail: Object.assign(x.estado(), { figura: fig }) })), null, at + .45 + k * .3);
  };
  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      /* todo oculto: la entrada lleva al estado inicial, fila por fila */
      st = { ver: true, camino: [], foco: '', atenuar: 'auto', bandejas: inicial.bandejas.slice(), recuadro: [], ocultos: [...new Set([...vivos.map(n => n.id), ...inicial.ocultos])] };
      gsap.set([raiz, capa].filter(Boolean), { opacity: 1 });
      pinta(geo(st.bandejas));
      ramas.forEach(r => { r.g.classList.remove('en-camino'); gsap.set(r.g, { opacity: 0 }); gsap.set([r.linea, r.viva], { attr: { 'stroke-dashoffset': 1 } }); if (r.rot.length) gsap.set(r.rot, { opacity: 1 }); });
      vivos.forEach(n => { n.g.classList.remove('en-camino', 'en-foco'); n.g.classList.toggle('sin-hijos', !term(n)); gsap.set(n.g, { opacity: 0 }); gsap.set(bandejaEls(n), { opacity: 0 }); if (n.rq) gsap.set(n.rq, { opacity: 0 }); });
      if (tTit.length) gsap.set(tTit, { opacity: 0 });
    },
    entrada(tl, at) { _ir(clon(inicial), tl, at); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    camino(v, tl, at) { x.aplicar({ camino: v }, tl, at); },
    /* la caja HTML de una bandeja (para las tarjetas o para lo que la clase quiera poner en ella) */
    bandeja: id => (E[id] && E[id].bc) || null,
    medidas: () => ({ ancho: cur.W, alto: cur.H, caja: wBox, bandejas: clon(cur.tr) }),
    acomodar,
    estado: () => { const s = clon(st || inicial), enc = new Set(s.camino); return Object.assign(s, { hojas: [...new Set(ramas.filter(r => enc.has(r.clave) && term(r.a)).map(r => r.a.id))] }); }
  });
  return x;
}

/* ======================= N. árbol de decisión (esquema de la meta) ======================= */
/* figure.arbol (6 dic 2026; GAP B de la Clase 15). Un árbol horizontal de preguntas, ramas con su rótulo y hojas, que se
   escribe una vez en datos/esquemas.js y vuelve con el mismo dibujo en cada recorrido (data-esquema). Va en tinta y
   tenue; el camino de un caso se enciende en el principal y lo demás baja al 60 %. Una hoja puede tener varios caminos. */
M.componente('figure.arbol', conLetra(fig => {
  const op = base(fig, 'arbol');
  if (!op) return null;
  const quien = quienEs('arbol', fig);
  const nodos0 = leer(op('nodos')), hojas0 = leer(op('hojas')) || [];
  if (!Array.isArray(nodos0) || !nodos0.length || !Array.isArray(hojas0)) { avisar(`${quien}: faltan los nodos y las hojas (data-esquema="DATOS.esquemas.arbol", con nodos: [{ id, texto, ramas: [{ rotulo, va }] }] y hojas: [{ id, texto }])`); return null; }
  const L_ = letraDe(LADOS ? num(op('letra'), 0) : 0);
  const L = Math.max(LETRA_MIN, num(op('letra'), 26), L_.p), LH = L_.p ? Math.max(28, L) : L + 2, INT = 1.22;
  /* con la letra del estilo, la caja de una pregunta se ensancha si su palabra más larga no cabe */
  const largaDe = l => Math.max(0, ...l.map(n => Math.max(0, ...palabrasSVG(M.t(String(n.texto ?? n.id))).map(p => ancho(p.map(s => s.t).join(''), SANS(L))))));
  const wNodo0 = Math.max(num(op('anchoNodo'), 220), L_.p ? Math.ceil(largaDe(nodos0)) + 30 : 0), wHojaMax0 = num(op('anchoHoja'), 210);
  const F = px => SANS(px), FH = px => SANS(px, 600);
  /* texto con <i> y <sub> partido en renglones que caben en un ancho (renglonesSVG y escribirSVG, arriba) */
  const escribir = escribirSVG;

  /* ---------- la estructura ---------- */
  const E = {}, lista = [];
  nodos0.forEach(n => { const o = { id: String(n.id), hoja: false, html: n.texto ?? n.id, nota: n.nota ?? '', ramas: (n.ramas || []).map(r => ({ rotulo: r.rotulo ?? '', va: String(r.va) })) }; E[o.id] = o; lista.push(o); });
  hojas0.forEach(h => { const o = { id: String(h.id), hoja: true, html: h.texto ?? h.id, detalle: h.detalle ?? '', ramas: [] }; if (E[o.id]) avisar(`${quien}: «${o.id}» está dos veces`); E[o.id] = o; lista.push(o); });
  for (const n of lista) for (const r of n.ramas) if (!E[r.va]) { avisar(`${quien}: la rama «${sinTags(r.rotulo)}» de «${n.id}» va a «${r.va}», que no es un nodo ni una hoja`); return null; }
  /* visibles (17 dic; ronda 3 de la Clase 6 de Estadística PUJ 2027-1): el árbol que crece con las clases. Con
     data-visibles="cuali cualiCuali" (o una referencia a DATOS) quedan solo esas hojas y lo que lleva a ellas, sin parte
     atenuada. Las ramas conservan su número de siempre (k0), así los caminos por número no cambian; una pregunta que se
     queda sin ramas sale. Solo en el árbol horizontal. */
  {
    const vis = leer(op('visibles'));
    const lv = Array.isArray(vis) ? vis.map(String) : typeof vis === 'string' && vis.trim() ? vis.trim().split(/[\s,]+/) : null;
    /* data-forma="final" (18 dic; ronda 4 de la Clase 6, decisión del docente: «la forma no cambia, solo lo que se ve»): el
       árbol se arma entero, con la forma de la última clase, y lo que no está en data-visibles queda en su lugar pero
       invisible (las hojas, las preguntas que solo llevan a ellas y sus ramas). Sin data-forma, el árbol crece como antes. */
    const final = /^(final|completa|entera)$/i.test(String(op('forma') ?? '').trim());
    if (lv && final) {
      const ok = new Set(lv), memo = {};
      lv.forEach(id => { if (!E[id] || !E[id].hoja) avisar(`${quien}: visibles: «${id}» no es una hoja`); });
      const ve = (id, pila = []) => {
        if (memo[id] != null) return memo[id];
        if (pila.includes(id)) return false;
        return (memo[id] = E[id].hoja ? ok.has(id) : E[id].ramas.some(r => ve(r.va, [...pila, id])));
      };
      lista.forEach(n => { n.oculto = !ve(n.id); });
    } else if (lv) {
      const ok = new Set(lv);
      lv.forEach(id => { if (!E[id] || !E[id].hoja) avisar(`${quien}: visibles: «${id}» no es una hoja`); });
      lista.forEach(n => { n.ramas = n.ramas.map((r, k) => Object.assign(r, { k0: r.k0 ?? k })); });
      const vivo = id => E[id].hoja ? ok.has(id) : E[id].ramas.length > 0;
      for (let cambio = true; cambio;) {
        cambio = false;
        lista.forEach(n => { if (n.hoja) return; const antes = n.ramas.length; n.ramas = n.ramas.filter(r => vivo(r.va)); if (n.ramas.length !== antes) cambio = true; });
      }
    }
  }
  const raizN = lista[0];
  /* de arriba abajo, como una jerarquía que crece y lleva bandejas (11 dic): arbolVertical, arriba */
  if (/^vert/i.test(String(op('orientacion') ?? '').trim())) return arbolVertical(fig, op, quien, E, lista, raizN);
  /* la columna de cada pregunta es su camino más largo desde la raíz; las hojas van todas en la última */
  let ciclo = false;
  const prof = (n, d, pila) => {
    if (pila.includes(n.id)) { ciclo = true; return; }
    if (n.hoja) return;
    n.col = Math.max(n.col ?? 0, d);
    n.ramas.forEach(r => prof(E[r.va], d + 1, [...pila, n.id]));
  };
  prof(raizN, 0, []);
  if (ciclo) { avisar(`${quien}: las ramas forman un ciclo`); return null; }
  const preguntas = lista.filter(n => !n.hoja && n.col != null), colH = Math.max(...preguntas.map(n => n.col)) + 1;
  const hojas = []; (function ver(n) { if (n.hoja) { if (!hojas.includes(n)) hojas.push(n); return; } n.ramas.forEach(r => ver(E[r.va])); })(raizN);
  hojas.forEach(h => { h.col = colH; });
  const vivos = [...preguntas, ...hojas];
  /* solo una pregunta (22 dic; Clase 6 «a los lados»): data-solo="cuantas" deja esa pregunta, sus ramas y las cajas a las que
     llevan, con el mismo dibujo. La figura mide lo que ese pedazo, así que su letra se calcula con lo que se ve */
  const solo = op('solo') != null && E[String(op('solo')).trim()] ? E[String(op('solo')).trim()] : null;
  if (op('solo') != null && (!solo || solo.hoja)) avisar(`${quien}: solo=«${op('solo')}» no es una pregunta`);
  const seVe = n => !solo || n === solo || solo.ramas.some(r => r.va === n.id);
  /* el reparto (22 dic): con la letra del estilo, un árbol con análisis (hojas[].detalle) no usa los anchos escritos, pensados
     para 26 px, sino los que dejan la letra más grande en su caja; cada fila mide lo suyo y un rótulo largo puede ir en dos
     renglones. Si con los anchos escritos ya cabe a su tamaño, no se toca. Se arma siempre entero, así el dibujo es el mismo en todas las clases que comparten la caja */
  let reparte = !!L_.p && !solo && hojas.some(h => String(h.detalle).trim());
  const memoR = new Map();
  const renglones = (h, w, f) => { const k = h + '|' + r1(w) + '|' + f; let v = memoR.get(k); if (!v) memoR.set(k, v = renglonesSVG(h, w, f)); return v; };
  const armar = (wNodo, wHojaMax, wDetMax0, wRot) => {
  preguntas.forEach(n => { n.ls = renglones(n.html, wNodo - 28, F(L)); n.w = wNodo; n.h = n.ls.length * L * INT + 26; });
  /* la nota pequeña bajo una pregunta (7 dic): lo que no merece rama («Si es ordinal: U de Mann-Whitney») */
  preguntas.forEach(n => { n.lsNota = n.nota ? renglones(n.nota, wNodo + 40, F(L)) : []; });
  hojas.forEach(h => { h.ls = renglones(h.html, wHojaMax - 32, FH(LH)); });
  const wHoja = Math.ceil(Math.max(...hojas.map(h => Math.max(...h.ls.map(l => l.w)))) + 34);
  hojas.forEach(h => { h.w = wHoja; h.h = h.ls.length * LH * INT + 24; });
  /* el análisis de cada hoja (17 dic; Clase 6 de Estadística PUJ 2027-1): hojas: [{ id, texto, detalle }] dibuja una segunda
     caja a la derecha de la hoja, unida por un tramo corto; vive en el mismo g.hoja y se enciende y se atenúa con ella */
  const GAP_DET = 40, hayDet = hojas.some(h => String(h.detalle).trim());
  const wDetMax = wDetMax0 ?? num(op('anchoDetalle'), wHojaMax);
  hojas.forEach(h => { h.lsDet = String(h.detalle).trim() ? renglones(h.detalle, wDetMax - 32, F(LH)) : []; });
  const wDet = hayDet ? Math.ceil(Math.max(...hojas.filter(h => h.lsDet.length).map(h => Math.max(...h.lsDet.map(l => l.w)))) + 34) : 0;
  hojas.forEach(h => { h.hDet = h.lsDet.length ? h.lsDet.length * LH * INT + 24 : 0; });
  /* ramas: el rótulo en dos renglones si trae un paréntesis («Sí (p > 0,05)») o dos puntos («Una: su distribución») */
  const ramas = [];
  preguntas.forEach(n => n.ramas.forEach((r, k0) => {
    const k = r.k0 ?? k0;
    /* 18 dic: también con dos puntos («Una: su distribución» → «Una:» y «su distribución»), si no trae paréntesis */
    const html = M.t(String(r.rotulo)), i = html.indexOf(' ('), j = html.indexOf(': ');
    const partes = i > 0 ? [html.slice(0, i), html.slice(i + 1)] : j > 0 ? [html.slice(0, j + 1), html.slice(j + 2)] : [html];
    const ls = wRot && partes.length === 1 ? renglones(partes[0], wRot, FH(L)) : partes.map(p => renglones(p, Infinity, FH(L))[0]);
    ramas.push({ de: n, a: E[r.va], k, clave: n.id + ':' + k, ls, w: Math.max(...ls.map(l => l.w)), llano: sinTags(html).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim() });
  }));
  const TALLO = 18, MG = 8;
  /* el ancho de cada salto: el rótulo más ancho de las ramas que van a la columna siguiente */
  const salto = Array.from({ length: colH }, (_, c) => Math.max(84, ...ramas.filter(r => r.de.col === c && r.a.col === c + 1).map(r => TALLO + 8 + r.w + 14)));
  const xCol = [MG]; for (let c = 0; c < colH; c++) xCol.push(xCol[c] + wNodo + salto[c]);
  vivos.forEach(n => { n.x = xCol[n.col]; });
  /* las filas: una por hoja, en el orden en que se llega a ellas; cada pregunta, en el medio de sus ramas */
  const altoRot = Math.max(...ramas.map(r => r.ls.length)) * L * 1.15;
  const paso = num(op('fila'), Math.max(Math.max(...hojas.map(h => Math.max(h.h, h.hDet))) + 26, altoRot + 36));
  const extra = hojas.map(() => 0);
  const alto = h => Math.max(h.h, h.hDet), filaY = hojas.map(() => 0);
  hojas.forEach((h, i) => { filaY[i] = !reparte ? i * paso : i ? filaY[i - 1] + Math.max((alto(hojas[i - 1]) + alto(h)) / 2 + 20, altoRot + 22) : 0; });
  const ubicar = () => {
    hojas.forEach((h, i) => { h.y = filaY[i] + extra.slice(0, i + 1).reduce((a, b) => a + b, 0); });
    const yDe = n => { if (n.hoja) return n.y; if (n._y == null) { const ys = [...new Set(n.ramas.map(r => E[r.va]))].map(yDe); n._y = ys.reduce((a, b) => a + b, 0) / ys.length; } return n._y; };
    preguntas.forEach(n => { n._y = null; }); preguntas.forEach(n => { n.y = yDe(n); });
    /* con filas de alto distinto, la rama del medio sigue derecha */
    if (reparte) preguntas.forEach(n => { const c = n.ramas.map(r => E[r.va]).find(a => Math.abs(a.y - n.y) < 40); if (c) n.y = c.y; });
  };
  /* una rama larga (que salta columnas) no pasa por encima de una caja: su hoja baja lo que haga falta */
  for (let v = 0; v < 40; v++) {
    ubicar();
    let movio = false;
    for (const r of ramas) {
      if (!r.a.hoja || r.a.col <= r.de.col + 1) continue;
      for (const n of preguntas) {
        if (n.col <= r.de.col || n === r.de) continue;
        const falta = n.h / 2 + 16 - Math.abs(n.y - r.a.y);
        if (falta > .5) { const i = hojas.indexOf(r.a); extra[r.a.y >= n.y ? i : Math.min(hojas.length - 1, i + 1)] += falta + 2; movio = true; break; }
      }
      if (movio) break;
    }
    if (!movio) break;
  }
  /* con data-solo, las cajas se separan por lo que miden ellas y no por las hojas, que no se ven */
  if (solo) {
    const c = [...new Set(solo.ramas.map(r => E[r.va]))]; let y = 0;
    c.forEach((n, i) => { if (i) y += Math.max((Math.max(c[i - 1].h, c[i - 1].hDet || 0) + n.h) / 2 + L * 1.6, altoRot + 36, solo.h / (c.length - 1) * .8); n.y = y; });
    solo.y = y / 2; { const m = c.find(n => Math.abs(n.y - solo.y) < 1); if (m) solo.y = m.y; }
  }
  /* el trazo y el rótulo de cada rama (arriba del tramo si sube o sigue derecho; debajo si baja) */
  const titulo = op('raiz') != null && String(op('raiz')).trim() ? M.t(String(op('raiz'))) : '';
  const vivosV = vivos.filter(seVe);
  let yMin = Math.min(...vivosV.map(n => n.y - n.h / 2)), yMax = Math.max(...vivosV.map(n => n.y + n.h / 2));
  ramas.forEach(r => {
    const xr = r.de.x + r.de.w, xt = xr + TALLO, baja = r.a.y > r.de.y + 1, recto = Math.abs(r.a.y - r.de.y) <= 1, lh = L * 1.15, nl = r.ls.length;
    r.d = recto ? `M${r1(xr)} ${r1(r.de.y)}H${r1(r.a.x)}` : `M${r1(xr)} ${r1(r.de.y)}H${r1(xt)}V${r1(r.a.y)}H${r1(r.a.x)}`;
    r.xRot = (recto && !reparte ? xr : xt) + 8;
    r.yRot = r.ls.map((_, i) => baja ? r.a.y + 10 + (i + .5) * lh : r.a.y - 10 - (nl - i - .5) * lh);
    if (solo && r.de !== solo) return;
    yMin = Math.min(yMin, r.yRot[0] - lh / 2); yMax = Math.max(yMax, r.yRot[nl - 1] + lh / 2);
  });
  const lsTit = titulo ? renglones(titulo, wNodo, FH(LH)) : [], yTit = i => raizN.y - raizN.h / 2 - ((reparte || solo) && L_.p ? LH * .85 : 24) - (lsTit.length - 1 - i) * LH * 1.15;
  if (titulo && seVe(raizN)) yMin = Math.min(yMin, yTit(0) - LH / 2);
  preguntas.forEach(n => { if (n.lsNota.length && seVe(n)) yMax = Math.max(yMax, n.y + n.h / 2 + 14 + n.lsNota.length * L * 1.15); });
  hojas.forEach(h => { if (h.hDet && !solo) { yMin = Math.min(yMin, h.y - h.hDet / 2); yMax = Math.max(yMax, h.y + h.hDet / 2); } });
  const x0 = solo ? solo.x - MG : 0, dy = MG - yMin, H = yMax + dy + MG;
  const W = solo ? Math.max(...vivosV.map(n => n.x + n.w)) - x0 + MG : xCol[colH] + wHoja + (hayDet ? GAP_DET + wDet : 0) + MG;
  return { ramas, lsTit, yTit, GAP_DET, wDet, x0, dy, W, H };
  };
  const reparto = () => {
    const c = cajaDe(fig, 'd-arbol'), larga = (l, f) => Math.max(0, ...l.map(t => Math.max(0, ...palabrasSVG(M.t(String(t))).map(p => ancho(p.map(s => s.t).join(''), f)))));
    reparte = false;
    const g0 = armar(wNodo0, wHojaMax0);
    if (!c || (g0.W <= c.w && g0.H <= c.h)) return [wNodo0, wHojaMax0];
    reparte = true;
    const n0 = Math.ceil(larga(preguntas.map(n => n.html), SANS(L))) + 30, h0 = Math.ceil(larga(hojas.map(h => h.html), SANS(LH, 600))) + 34, d0 = Math.ceil(larga(hojas.map(h => h.detalle), SANS(LH))) + 34;
    const rot = Math.ceil(larga(preguntas.flatMap(n => n.ramas.map(r => r.rotulo)), SANS(L, 600))) + 2;
    let m = null;
    const prueba = a => {
      if (a[0] < n0 || a[1] < h0 || a[2] < d0) return;
      const g = armar(...a), s = Math.min(1, c.w / g.W, c.h / g.H), v = s - 1e-3 * g.H / c.h;
      if (!m || v > m.v) m = { v, a };
    };
    [0, rot].forEach(r => { for (let n = n0; n <= n0 + 120; n += 40) for (let h = h0; h <= c.w * .5; h += 50) for (let d = d0; d <= c.w * .35; d += 45) if (2 * n + h + d < c.w * 1.15) prueba([n, h, d, r]); });
    if (!m) { reparte = false; return [wNodo0, wHojaMax0]; }
    [20, 8].forEach(e => { const [n, h, d, r] = m.a; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) prueba([n + i * e, h + j * e, d + k * e, r]); });
    return m.a;
  };
  const { ramas, lsTit, yTit, GAP_DET, wDet, x0, dy, W, H } = armar(...(reparte ? reparto() : [wNodo0, wHojaMax0]));

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-arbol');
  L_.poner(svg);
  const raiz = M.svg('g', { class: 'd-raiz', transform: `translate(${r1(-x0) || 0} ${r1(dy)})` }, svg);
  const tTitulo = (seVe(raizN) ? lsTit : []).map((l, i) => escribir(raiz, raizN.x, yTit(i), l, 'raiz-arbol inicio'));
  const gR = M.svg('g', { class: 'ramas' }, raiz), gN = M.svg('g', { class: 'nodos' }, raiz);
  ramas.forEach(r => {
    r.g = M.svg('g', { class: `rama r-${nombreClase(r.de.id)}-${r.k + 1} a-${nombreClase(r.a.id)}` }, gR);
    r.linea = M.svg('path', { class: 'linea', d: r.d, pathLength: 1 }, r.g);
    r.viva = M.svg('path', { class: 'viva', d: r.d, pathLength: 1 }, r.g);
    r.ls.forEach((l, i) => escribir(r.g, r.xRot, r.yRot[i], l, 'rotulo-rama inicio'));
    if (solo && r.de !== solo) r.g.style.display = 'none';
    if (r.a.oculto) r.g.setAttribute('visibility', 'hidden');          /* data-forma="final": ocupa su lugar, no se ve */
  });
  vivos.forEach(n => {
    n.g = M.svg('g', { class: n.hoja ? `hoja h-${nombreClase(n.id)}` : `nodo n-${nombreClase(n.id)}` }, gN);
    if (!seVe(n)) n.g.style.display = 'none';
    if (n.oculto) n.g.setAttribute('visibility', 'hidden');
    M.svg('rect', { x: r1(n.x), y: r1(n.y - n.h / 2), width: r1(n.w), height: r1(n.h), rx: 12 }, n.g);
    const lh = (n.hoja ? LH : L) * INT;
    n.ls.forEach((l, i) => escribir(n.g, n.x + n.w / 2, n.y + (i - (n.ls.length - 1) / 2) * lh, l, 'texto-nodo'));
    (n.lsNota || []).forEach((l, i) => escribir(n.g, n.x + n.w / 2, n.y + n.h / 2 + 14 + (i + .75) * L * 1.15, l, 'nota-nodo'));
    if (n.hoja && n.hDet) {
      const xd = n.x + n.w + GAP_DET;
      M.svg('path', { class: 'tramo-detalle', d: `M${r1(n.x + n.w)} ${r1(n.y)}H${r1(xd)}` }, n.g);
      M.svg('rect', { class: 'detalle-hoja', x: r1(xd), y: r1(n.y - n.hDet / 2), width: r1(wDet), height: r1(n.hDet), rx: 12 }, n.g);
      n.lsDet.forEach((l, i) => escribir(n.g, xd + wDet / 2, n.y + (i - (n.lsDet.length - 1) / 2) * LH * INT, l, 'texto-nodo texto-detalle'));
    }
  });

  /* ---------- caminos y estados ---------- */
  const CAM = (() => { const v = leer(op('caminos')); return v && typeof v === 'object' && !Array.isArray(v) ? v : typeof v === 'string' ? pares(v) : {}; })();
  const llano = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  /* todos los caminos de la raíz a una hoja */
  const hasta = id => { const out = []; (function ir(n, c) { n.ramas.forEach((r, k) => { const a = E[r.va], c2 = [...c, n.id + ':' + (r.k0 ?? k)]; if (a.id === id) out.push(c2); else if (!a.hoja) ir(a, c2); }); })(raizN, []); return out.flat(); };
  /* «student», «mw+mwOrdinal», una hoja (todos sus caminos) o «cuanti:Sí normal:No» (la rama, por su rótulo o su número) */
  const caminoDe = v => {
    const s = String(v ?? '').trim(), out = [];
    if (!s || /^no$/i.test(s)) return out;
    s.split('+').forEach(parte => {
      let p = parte.trim();
      if (CAM[p] != null) p = String(CAM[p]).trim();
      else if (E[p] && E[p].hoja) { out.push(...hasta(p)); return; }
      p.split(/\s+(?=[^\s:]+:)/).forEach(t => {
        const i = t.indexOf(':'), n = i > 0 ? E[t.slice(0, i).trim()] : null, q = llano(t.slice(i + 1));
        const r = n && !n.hoja ? ramas.find(x => x.de === n && (/^\d+$/.test(q) ? x.k === +q - 1 : x.llano.startsWith(q))) : null;
        if (!r) avisar(`${quien}: camino «${parte.trim()}»: no encuentro «${t}» (un camino de data-caminos, una hoja o «nodo:rama» con el rótulo o el número de la rama)`);
        else out.push(r.clave);
      });
    });
    return [...new Set(out)];
  };
  const CLAVES_E = ['camino', 'foco', 'atenuar', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'camino') o.camino = caminoDe(v);
      else if (k === 'foco') { if (/^no$/i.test(v) || v === '') o.foco = ''; else if (E[v]) o.foco = v; else avisar(`${quien}: foco=«${v}» no es un nodo ni una hoja`); }
      else if (k === 'atenuar') o.atenuar = /^auto$/i.test(v) ? 'auto' : si(v, true) ? 'si' : 'no';
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const inicial = { ver: true, camino: [], foco: '', atenuar: 'auto' };
  { const e = {}; CLAVES_E.forEach(k => { if (op(k) != null) e[k] = op(k); }); Object.assign(inicial, normal(e)); }
  const siguiente = (s0, e) => Object.assign(clon(s0), e);
  /* lo que se ve: por rama, pregunta y hoja, si está en el camino y si baja al 60 % */
  const vista = s => {
    const enc = new Set(s.camino), v = { r: {}, n: {}, orden: [] };
    const nodosEnc = new Set(), completo = ramas.some(r => enc.has(r.clave) && r.a.hoja);
    ramas.forEach(r => { if (enc.has(r.clave)) { nodosEnc.add(r.de.id); nodosEnc.add(r.a.id); } });
    const bajar = s.atenuar === 'si' || (s.atenuar === 'auto' && completo);
    ramas.forEach(r => { const on = enc.has(r.clave); v.r[r.clave] = { on, aten: s.foco ? r.de.id !== s.foco : bajar && !on }; });
    vivos.forEach(n => { const on = nodosEnc.has(n.id) && (n.hoja || ramas.some(r => r.de === n && enc.has(r.clave))); v.n[n.id] = { on, foco: s.foco === n.id, aten: s.foco ? s.foco !== n.id : bajar && !on }; });
    v.orden = ramas.filter(r => enc.has(r.clave)).sort((a, b) => a.de.col - b.de.col).map(r => r.clave);
    return v;
  };
  let st = null;
  const pone = (el, cls, on) => el.classList.toggle(cls, on);
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const trazo = (el, a, b, tl, at, dur) => { if (a !== b) tl.fromTo(el, { attr: { 'stroke-dashoffset': a } }, { attr: { 'stroke-dashoffset': b }, duration: dur, ease: 'power2.inOut', immediateRender: false }, at); };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    /* atenuado (17 dic): el nivel de lo que no se prende en esta figura; sin él, el 60 % de siempre. En la lectura, nada atenuado */
    const atOp = op('atenuado'), at60 = atOp != null && String(atOp).trim() !== '' && !(M.lectura || M.leyendo) ? num(atOp, .6) : ATEN_D(), v0 = vista(s0), v1 = vista(s1);
    if (s0.ver !== s1.ver) fundir(raiz, s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    /* las ramas del camino se dibujan una tras otra, de la raíz a la hoja; cada caja se enciende cuando le llega la suya */
    const turno = {}, llega = {};
    let k = 0;
    v1.orden.forEach(c => { if (!v0.r[c].on) { turno[c] = k++; } });
    ramas.forEach(r => {
      const a = v0.r[r.clave], b = v1.r[r.clave], t = at + (turno[r.clave] ?? 0) * .3;
      if (a.on !== b.on) {
        trazo(r.viva, a.on ? 0 : 1, b.on ? 0 : 1, tl, b.on ? t : at, b.on ? .45 : .3);
        tl.call(pone, [r.g, 'en-camino', b.on], b.on ? t + .1 : at);
        if (b.on) { llega[r.de.id] = Math.min(llega[r.de.id] ?? Infinity, t); llega[r.a.id] = Math.min(llega[r.a.id] ?? Infinity, t + .4); }
      }
      fundir(r.g, a.aten ? at60 : 1, b.aten ? at60 : 1, tl, at);
    });
    vivos.forEach(n => {
      const a = v0.n[n.id], b = v1.n[n.id];
      if (a.on !== b.on) tl.call(pone, [n.g, 'en-camino', b.on], b.on ? (llega[n.id] ?? at) : at);
      if (a.foco !== b.foco) tl.call(pone, [n.g, 'en-foco', b.foco], at + .1);
      fundir(n.g, a.aten ? at60 : 1, b.aten ? at60 : 1, tl, at);
    });
    tl.call(() => fig.dispatchEvent(new CustomEvent('arbol:cambio', { bubbles: true, detail: Object.assign(x.estado(), { figura: fig }) })), null, at + .45 + k * .3);
  };
  const x = { libre: null };
  const llanoS = { ver: true, camino: [], foco: '', atenuar: 'auto' };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = clon(llanoS);
      gsap.set(raiz, { opacity: 1 });
      ramas.forEach(r => { r.g.classList.remove('en-camino'); gsap.set(r.g, { opacity: 0 }); gsap.set([r.linea, r.viva], { attr: { 'stroke-dashoffset': 1 } }); });
      vivos.forEach(n => { n.g.classList.remove('en-camino', 'en-foco'); gsap.set(n.g, { opacity: 0 }); });
      if (tTitulo.length) gsap.set(tTitulo, { opacity: 0 });
    },
    /* el árbol aparece rama por rama, de la raíz a las hojas; después, lo que el estado inicial enciende */
    entrada(tl, at) {
      const P = .22;
      if (tTitulo.length) tl.fromTo(tTitulo, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at);
      vivos.forEach(n => tl.fromTo(n.g, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + n.col * P));
      ramas.forEach(r => {
        tl.fromTo(r.g, { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, at + r.de.col * P + .1);
        trazo(r.linea, 1, 0, tl, at + r.de.col * P + .1, .5);
      });
      _ir(clon(inicial), tl, at + colH * P + .4);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    camino(v, tl, at) { x.aplicar({ camino: v }, tl, at); },
    estado: () => { const s = clon(st || inicial), enc = new Set(s.camino); return Object.assign(s, { hojas: [...new Set(ramas.filter(r => enc.has(r.clave) && r.a.hoja).map(r => r.a.id))] }); }
  });
  return x;
}));
/* ======================= O. cadena (esquema de la meta) ======================= */
/* figure.cadena (11 dic 2026; GAP A de la Clase 2 de Estadística PUJ 2027-1). N cajas en fila unidas por flechas con su
   verbo (Hecho → Datos → Información → Evidencia, con «medir», «analizar» e «interpretar»; antecedente → conducta →
   consecuencia; constructo → ítems → puntajes → interpretación). Se escribe una vez en datos/esquemas.js y vuelve con el
   mismo dibujo en cada recorrido (data-esquema). Las cajas pueden empezar vacías y recibir su nombre en el logro donde se
   nombran; cada recorrido las llena con lo del caso: un rótulo corto en la caja (llenar) o una columna de texto debajo
   (columna). Va en tinta y tenue; lo que toma el foco, en el principal, y lo demás baja al 60 %. */
M.componente('figure.cadena', fig => {
  const op = base(fig, 'cadena');
  if (!op) return null;
  const quien = quienEs('cadena', fig);
  const llano = s => sinTags(String(s ?? '')).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const crudas = listaBarra(op('cajas')).filter(Boolean);
  if (crudas.length < 2) { avisar(`${quien}: faltan las cajas (data-cajas="Hecho | Datos | …", o cajas en su esquema)`); return null; }
  const clavesOp = (() => { let c = leer(op('claves')); if (typeof c === 'string') c = c.includes('|') ? c.split('|') : c.trim().split(/\s+/); return Array.isArray(c) ? c.map(s => String(s).trim()) : []; })();
  /* cada caja: «Hecho» o «hecho=Hecho»; la clave sale de data-claves, de «clave=» o del nombre sin tildes */
  const cajas = crudas.map((s, i) => {
    const m = s.match(/^([\w-]+)\s*=\s*(.+)$/);
    const nombre = m ? m[2].trim() : s;
    const k = clavesOp[i] || (m ? m[1] : nombreClase(sinTags(nombre)));
    return { i, id: 'c' + i, k, cls: nombreClase(k), nombre };
  });
  const N = cajas.length;
  const verbos = listaBarra(op('flechas')), rotEsq = listaBarra(op('rotulos'));
  if (verbos.some(Boolean) && verbos.length !== N - 1) avisar(`${quien}: data-flechas tiene ${verbos.length} verbos y hay ${N - 1} flechas`);
  const flechas = Array.from({ length: N - 1 }, (_, k) => ({ k, id: 'f' + k, verbo: verbos[k] || '', rot0: rotEsq[k] || '' }));

  /* ---------- a quién nombra un estado: la clave o el nombre de una caja, «c2», «f1», el verbo o «hecho-datos» ---------- */
  const REF = new Map();
  cajas.forEach(c => [c.k, c.cls, llano(c.nombre), 'c' + (c.i + 1)].forEach(r => { r = String(r).toLowerCase(); if (r && !REF.has(r)) REF.set(r, c.id); }));
  flechas.forEach(f => ['f' + (f.k + 1), llano(f.verbo), cajas[f.k].cls + '-' + cajas[f.k + 1].cls].forEach(r => { if (r && !REF.has(r)) REF.set(r, f.id); }));
  const TODO = [...cajas.map(c => c.id), ...flechas.map(f => f.id)];
  const nombreDe = id => id[0] === 'c' ? cajas[+id.slice(1)].k : 'f' + (+id.slice(1) + 1);
  const ref = (t, para) => {
    const r = REF.get(String(t).toLowerCase().trim()) || REF.get(llano(t));
    if (!r) { avisar(`${quien}: «${t}» no es una caja (${cajas.map(c => c.k).join(', ')}) ni una flecha (f1 a f${N - 1}, o su verbo)`); return null; }
    if (para && r[0] !== para) { avisar(`${quien}: «${t}» es una ${r[0] === 'c' ? 'caja' : 'flecha'} y aquí va una ${para === 'c' ? 'caja' : 'flecha'}`); return null; }
    return r;
  };
  const lista = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[oa]s?$/i.test(s)) return [...TODO];
    if (/^cajas$/i.test(s)) return cajas.map(c => c.id);
    if (/^flechas$/i.test(s)) return flechas.map(f => f.id);
    return [...new Set(s.split(/[\s,]+/).filter(Boolean).map(t => ref(t)).filter(Boolean))];
  };
  /* los textos del caso: «caja:texto» (en data-*, varios con «;»), «caja:DATOS.ruta», o una ruta a un objeto { caja: texto }.
     «caja:no» (o «no» solo) los quita. Un texto con «|» va como ruta (el «|» separa estados) */
  const leerTexto = t => { t = String(t ?? '').trim(); if (RUTA.test(t)) { const r = leer(t); return r == null ? '' : String(r); } return t; };
  const textos = (v, para) => {
    const out = {};
    if (v == null) return out;
    let x = typeof v === 'string' ? v.trim() : v;
    if (typeof x === 'string' && (RUTA.test(x) || /^\{/.test(x))) x = leer(x);
    const poner = (r, t) => { const id = ref(r, para); if (id) out[id] = t == null || /^no$/i.test(String(t).trim()) ? '' : leerTexto(t); };
    if (x && typeof x === 'object' && !Array.isArray(x)) { for (const r in x) poner(r, x[r]); return out; }
    const s = String(x ?? '').trim();
    if (!s) return out;
    if (/^no$/i.test(s)) { (para === 'f' ? flechas : cajas).forEach(o => { out[o.id] = ''; }); return out; }
    s.split(/;(?=\s*[\w-]+\s*:)/).forEach(parte => {
      const i = parte.indexOf(':');
      if (i < 1) { avisar(`${quien}: «${parte.trim()}» va como «${para === 'f' ? 'flecha' : 'caja'}:texto»`); return; }
      poner(parte.slice(0, i).trim(), parte.slice(i + 1).trim());
    });
    return out;
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['nombrar', 'llenar', 'columna', 'rotulo', 'foco', 'atenuar', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'nombrar') o.nombrar = /^no$/i.test(v) ? 'no' : lista(v);
      else if (k === 'llenar') o.lab = textos(v, 'c');
      else if (k === 'columna') o.col = textos(v, 'c');
      else if (k === 'rotulo') o.rot = textos(v, 'f');
      else if (k === 'foco') o.foco = lista(v);
      else if (k === 'atenuar') o.aten = lista(v);
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const nomIni = op('nombrar') == null ? [...TODO] : /^no$/i.test(String(op('nombrar')).trim()) ? [] : lista(op('nombrar'));
  const inicial = {
    ver: true, nom: Object.fromEntries(TODO.map(id => [id, nomIni.includes(id)])),
    lab: textos(op('llenar'), 'c'), col: textos(op('columna') ?? op('columnas'), 'c'), rot: textos(op('rotulo'), 'f'),
    foco: lista(op('foco')), aten: lista(op('atenuar'))
  };
  const llanoS = { ver: true, nom: Object.fromEntries(TODO.map(id => [id, false])), lab: {}, col: {}, rot: {}, foco: [], aten: [] };
  /* nombrar suma (con «no», ninguna); llenar, columna y rótulo cambian solo las que nombran; foco y atenuar son la lista entera */
  const siguiente = (s0, e) => {
    const s = clon(s0);
    if (e.nombrar === 'no') TODO.forEach(id => { s.nom[id] = false; });
    else if (e.nombrar) e.nombrar.forEach(id => { s.nom[id] = true; });
    ['lab', 'col', 'rot'].forEach(q => { if (e[q]) Object.assign(s[q], e[q]); });
    if (e.foco) s.foco = e.foco;
    if (e.aten) s.aten = e.aten;
    if (e.ver != null) s.ver = e.ver;
    return s;
  };

  /* ---------- geometría: fija para el esquema (las cajas no cambian de tamaño entre estados) ---------- */
  const L = Math.max(LETRA_MIN, num(op('letra'), 26)), LH = Math.round(L * 1.25);
  const FN = SANS(32, 600), FL = SANS(L), FV = 'italic ' + SANS(28), FR = SANS(L);
  const MG = 8, PAD = 16, LHN = 38;
  const parrafos = html => String(html).split(/<br\s*\/?>/i).map(s => s.trim());
  const renglonesDe = (html, max, f) => parrafos(html).map(p => renglonesSVG(p, max, f));
  const nRenglones = (html, max, f) => renglonesDe(html, max, f).reduce((a, p) => a + p.length, 0);
  const anchoDe = (html, f) => Math.max(0, ...renglonesSVG(html, Infinity, f).map(l => l.w));
  const wNombre = Math.max(...cajas.map(c => anchoDe(c.nombre, FN)));
  const wFlecha = Math.max(0, ...flechas.map(f => Math.max(f.verbo ? anchoDe(f.verbo, FV) : 0, f.rot0 ? anchoDe(f.rot0, FR) : 0)));
  const G = Math.max(60, num(op('hueco'), Math.max(110, Math.ceil(wFlecha) + 36)));
  const W = num(op('ancho'), 2 * MG + N * Math.max(220, Math.ceil(wNombre) + 48) + (N - 1) * G);
  const wC = (W - 2 * MG - (N - 1) * G) / N;
  /* el nombre de la caja va en un renglón si cabe y, si no, en los que pida, todas las cajas con el mismo alto
     (12 dic 2026, Clase 3 de Estadística PUJ 2027-1: «Definición operacional» en cajas de 261 px) */
  const nombres = cajas.map(c => renglonesSVG(c.nombre, wC - 24, FN));
  const nN = Math.max(1, ...nombres.map(r => r.length)), HN = 40 + (nN - 1) * LHN;
  const wRenglon = Math.max(0, ...nombres.flatMap(r => r.map(l => l.w)));
  if (wC < wRenglon + 24) avisar(`${quien}: cada caja mide ${Math.round(wC)} px y una palabra del nombre pide ${Math.round(wRenglon + 24)}; agrande data-ancho (${Math.round(W)}) o achique data-hueco (${Math.round(G)})`);
  const escribirNombre = (padre, x, y, ls) => {
    const t = M.svg('text', { x: r1(x), y: r1(y - (ls.length - 1) * LHN / 2), class: 'nombre-caja' }, padre);
    ls.forEach((l, k) => l.p.forEach((p, i) => p.forEach((s, j) => {
      const a = s.cls ? { class: s.cls } : {};
      if (k && !i && !j) { a.x = r1(x); a.dy = LHN; }
      M.svg('tspan', a, t).textContent = (i && !j ? ' ' : '') + s.t;
    })));
    return t;
  };
  const todos = q => [inicial[q], ...estados.map(e => e[q] || {})].flatMap(o => Object.values(o)).filter(Boolean);
  /* los renglones del rótulo de la caja: los que pidan sus textos o data-lineas (para que el dibujo sea el mismo en cada recorrido) */
  const nL = Math.max(Math.max(0, Math.round(num(op('lineas'), 0))), ...todos('lab').map(t => nRenglones(t, wC - 2 * PAD, FL)));
  const hC = Math.max(num(op('alto'), 0), PAD + HN + (nL ? 6 + nL * LH : 0) + PAD);
  const yTop = MG + 6, yc = yTop + hC / 2, wRot = G - 12;
  const yR0 = yc + 14 + LH / 2, yLab0 = yTop + PAD + HN + 6 + LH / 2, yCol0 = yTop + hC + 26 + LH / 2;
  const nRot = Math.max(0, ...[...flechas.map(f => f.rot0), ...todos('rot')].filter(Boolean).map(t => nRenglones(t, wRot, FR)));
  const altoCol = t => nRenglones(t, wC, FL) * LH + (parrafos(t).length - 1) * LH * .4;
  const hCol = Math.max(0, ...todos('col').map(altoCol));
  const H = Math.ceil(Math.max(yTop + hC, nRot ? yR0 + (nRot - .5) * LH : 0, hCol ? yCol0 - LH / 2 + hCol : 0) + MG + 4);

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-cadena');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gCols = M.svg('g', { class: 'columnas' }, raiz), gF = M.svg('g', { class: 'flechas' }, raiz), gC = M.svg('g', { class: 'cajas' }, raiz);
  cajas.forEach((c, k) => {
    c.x = MG + c.i * (wC + G);
    c.g = M.svg('g', { class: `caja c-${c.cls}` }, gC);
    M.svg('rect', { class: 'marco-caja', x: r1(c.x), y: r1(yTop), width: r1(wC), height: r1(hC), rx: 14 }, c.g);
    c.tN = escribirNombre(c.g, c.x + wC / 2, nL ? yTop + PAD + HN / 2 : yc, nombres[k]);
    c.gRot = M.svg('g', { class: 'rotulo-caja' }, c.g);
    c.gCol = M.svg('g', { class: `columna col-${c.cls}` }, gCols);
    c.gColT = M.svg('g', { class: 'textos-columna' }, c.gCol);
  });
  flechas.forEach(f => {
    const x0 = cajas[f.k].x + wC + 10, x1 = cajas[f.k + 1].x - 10;
    f.xm = (x0 + x1) / 2;
    f.g = M.svg('g', { class: `flecha f-${f.k + 1}` }, gF);
    f.linea = M.svg('path', { class: 'linea-flecha', d: `M${r1(x0)} ${r1(yc)}H${r1(x1 - 14)}`, pathLength: 1 }, f.g);
    f.punta = M.svg('path', { class: 'punta', d: `M${r1(x1)} ${r1(yc)}L${r1(x1 - 20)} ${r1(yc - 10)}L${r1(x1 - 20)} ${r1(yc + 10)}Z` }, f.g);
    f.tV = f.verbo ? escribirSVG(f.g, f.xm, yc - 24, renglonesSVG(f.verbo, Infinity, FV)[0], 'verbo') : null;
    f.gRot = M.svg('g', { class: 'rotulo-flecha' }, f.g);
  });
  /* escribe un texto en renglones (y párrafos con <br>) dentro de un grupo, desde el centro del primer renglón */
  const escribirEn = (g, html, x, y0, max, f, cls, sep = 0) => {
    while (g.firstChild) g.firstChild.remove();
    if (!html) return;
    let y = y0;
    renglonesDe(html, max, f).forEach((p, j) => { if (j) y += sep; p.forEach(l => { escribirSVG(g, x, y, l, cls); y += LH; }); });
  };
  const pintarLab = (c, t) => escribirEn(c.gRot, t, c.x + wC / 2, yLab0, wC - 2 * PAD, FL, '');
  const pintarCol = (c, t) => escribirEn(c.gColT, t, c.x, yCol0, wC, FL, 'inicio', LH * .4);
  const pintarRot = (f, t) => escribirEn(f.gRot, t, f.xm, yR0, wRot, FR, '');

  /* ---------- lo que se ve en cada estado ---------- */
  const vista = s => {
    const F = new Set(s.foco), A_ = new Set(s.aten), hay = F.size > 0, v = {};
    const aten = id => hay ? !F.has(id) : A_.has(id);
    cajas.forEach(c => { v[c.id] = { nom: !!s.nom[c.id], foco: F.has(c.id), aten: aten(c.id), lab: s.lab[c.id] || '', col: s.col[c.id] || '' }; });
    flechas.forEach(f => { const nom = !!s.nom[f.id], r = s.rot[f.id]; v[f.id] = { nom, foco: F.has(f.id), aten: aten(f.id), rot: r != null ? r : nom ? f.rot0 : '' }; });
    return v;
  };
  let st = null;
  const pone = (el, cls, on) => el.classList.toggle(cls, on);
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  /* un texto que cambia: se va el anterior y entra el nuevo (el mismo dibujo, otro caso) */
  const cambiarTexto = (g, a, b, pinta, tl, at) => {
    if (a === b) return;
    if (a) fundir(g, 1, 0, tl, at, .25);
    const t = at + (a ? .25 : 0);
    tl.call(pinta, [b], t);
    if (b) tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, t);
  };
  const nombrar = (el, g, a, b, tl, at) => {
    if (a === b) return;
    tl.call(pone, [g, 'nombrada', b], at);
    if (!el) return;
    if (b) tl.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5, ease: MOV.entrada, immediateRender: false }, at);
    else fundir(el, 1, 0, tl, at, .3);
  };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n = ATEN_D(), v0 = vista(s0), v1 = vista(s1);
    if (s0.ver !== s1.ver) fundir(raiz, s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    cajas.forEach(c => {
      const a = v0[c.id], b = v1[c.id];
      nombrar(c.tN, c.g, a.nom, b.nom, tl, at);
      if (a.foco !== b.foco) { tl.call(pone, [c.g, 'en-foco', b.foco], at + .1); tl.call(pone, [c.gCol, 'en-foco', b.foco], at + .1); }
      fundir([c.g, c.gCol], a.aten ? n : 1, b.aten ? n : 1, tl, at);
      cambiarTexto(c.gRot, a.lab, b.lab, t => pintarLab(c, t), tl, at + (b.nom && !a.nom ? .25 : 0));
      cambiarTexto(c.gColT, a.col, b.col, t => pintarCol(c, t), tl, at + .1);
    });
    flechas.forEach(f => {
      const a = v0[f.id], b = v1[f.id];
      nombrar(f.tV, f.g, a.nom, b.nom, tl, at);
      if (a.foco !== b.foco) tl.call(pone, [f.g, 'en-foco', b.foco], at + .1);
      fundir(f.g, a.aten ? n : 1, b.aten ? n : 1, tl, at);
      cambiarTexto(f.gRot, a.rot, b.rot, t => pintarRot(f, t), tl, at + (b.nom && !a.nom ? .25 : 0));
    });
    tl.call(() => fig.dispatchEvent(new CustomEvent('cadena:cambio', { bubbles: true, detail: Object.assign(x.estado(), { figura: fig }) })), null, at + .6);
  };
  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = clon(llanoS);
      gsap.set(raiz, { opacity: 1 });
      cajas.forEach(c => {
        c.g.classList.remove('nombrada', 'en-foco'); c.gCol.classList.remove('en-foco');
        gsap.set(c.g, { opacity: 0 }); gsap.set(c.tN, { opacity: 0, y: 0 }); gsap.set([c.gRot, c.gCol, c.gColT], { opacity: 1 });
        pintarLab(c, ''); pintarCol(c, '');
      });
      flechas.forEach(f => {
        f.g.classList.remove('nombrada', 'en-foco');
        gsap.set(f.g, { opacity: 0 }); gsap.set(f.linea, { attr: { 'stroke-dashoffset': 1 } }); gsap.set(f.gRot, { opacity: 1 });
        if (f.tV) gsap.set(f.tV, { opacity: 0, y: 0 });
        pintarRot(f, '');
      });
    },
    /* las cajas aparecen de izquierda a derecha y cada flecha se dibuja hacia la siguiente; después, el estado inicial */
    entrada(tl, at) {
      const P = .16;
      cajas.forEach(c => tl.fromTo(c.g, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + c.i * P));
      flechas.forEach(f => {
        const t = at + f.k * P + .12;
        tl.fromTo(f.g, { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, t);
        tl.fromTo(f.linea, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, duration: .45, ease: 'power2.inOut', immediateRender: false }, t);
      });
      _ir(clon(inicial), tl, at + N * P + .2);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    estado: () => {
      const s = clon(st || inicial), por = o => Object.fromEntries(Object.entries(o).filter(([, t]) => t).map(([id, t]) => [nombreDe(id), t]));
      return { nombradas: TODO.filter(id => s.nom[id]).map(nombreDe), foco: s.foco.map(nombreDe), atenuadas: s.aten.map(nombreDe),
        llenas: por(s.lab), columnas: por(s.col), rotulos: por(s.rot), ver: s.ver };
    },
    medidas: () => ({ ancho: W, alto: H, caja: { ancho: Math.round(wC), alto: Math.round(hC) }, hueco: G, lineas: nL })
  });
  return x;
});

/* ======================= P. barras de datos ======================= */
/* figure.barras (11 dic 2026; GAP B de la Clase 2 de Estadística PUJ 2027-1). Barras de datos horizontales o verticales,
   en uno o varios paneles con la misma escala (pequeños múltiplos): el nombre junto a cada barra (con su detalle entre
   paréntesis), la cifra al final, el eje con su escala y su nombre, y una línea de referencia con rótulo. Las barras que
   entran crecen desde 0 y su cifra cuenta (ESCALAR). Desde JavaScript, valores(v) las lleva al instante (datos en vivo,
   como los que escribe el docente en un registro).
   17 dic 2026 (Clase 6 de Estadística PUJ 2027-1): apilar=si|100|no y orientacion=horizontal|vertical|perilla como
   estados (la barra del todo, las apiladas al 100 % y la gráfica que gira); con ellos la dibuja barrasFlex (P2, abajo).
   Sin esas opciones, todo igual. */
M.componente('figure.barras', conLetra(fig => {
  const op = base(fig, 'barras');
  if (!op) return null;
  const quien = quienEs('barras', fig);
  const crecer = si(op('crecer'), false);
  const vertical = /^vert/i.test(String(op('orientacion') ?? '').trim());
  const campoDet = String(op('detalle') ?? 'detalle').trim() || 'detalle';
  const TONOS = ['principal', 'secundario', 'tinta', 'tenue', 'claro'];   /* claro: 18 dic, gris más claro que tenue */
  const tonoOk = (t, donde) => { t = String(t ?? '').trim().toLowerCase(); if (!t) return null; if (TONOS.includes(t)) return t; avisar(`${quien}: tono «${t}» en ${donde} (${TONOS.join(', ')})`); return null; };
  const clavesLista = v => { let c = leer(v); if (typeof c === 'string') c = c.includes('|') ? c.split('|') : c.trim().split(/\s+/); return Array.isArray(c) ? c.map(s => String(s).trim()) : []; };
  /* «clave=Título | clave=Título» (o con «;»); sin «=», la clave es el título */
  const conTitulo = v => {
    v = leer(v);
    if (v == null) return [];
    if (Array.isArray(v)) return v.map((t, i) => ({ k: 'p' + (i + 1), t: String(t) }));
    return String(v).split(/[|;]/).map(s => s.trim()).filter(Boolean).map(s => { const j = s.indexOf('='); return j > 0 ? { k: s.slice(0, j).trim(), t: s.slice(j + 1).trim() } : { k: s, t: s }; });
  };
  /* una barra: un objeto { clave, nombre, detalle, valor, tono } (el detalle puede ser otro campo: data-detalle="sector") o un número */
  const objetoBarra = (o, i) => {
    if (o && typeof o === 'object') {
      const nombre = o.nombre != null ? String(o.nombre) : '';
      const v = num(o.valor, NaN);
      return { k: o.clave != null ? String(o.clave) : nombre ? nombreClase(sinTags(nombre)) : String(i + 1), nombre,
        detalle: o[campoDet] != null ? String(o[campoDet]) : '', v: Number.isFinite(v) ? v : null, tono: o.tono };
    }
    const v = o == null ? NaN : num(o, NaN);
    return { k: String(i + 1), nombre: '', detalle: '', v: Number.isFinite(v) ? v : null };
  };

  /* ---------- los paneles y sus barras ---------- */
  const titulos = conTitulo(op('paneles'));
  let paneles = [];
  if (op('barras') != null) {
    let v = leer(op('barras'));
    if (typeof v === 'string') v = Object.fromEntries(Object.entries(pares(v)).map(([k, r]) => [k, leer(r)]));
    if (Array.isArray(v)) paneles = [{ k: titulos[0]?.k || 'p1', barras: v.map(objetoBarra) }];
    else if (v && typeof v === 'object') paneles = Object.entries(v).filter(([, l]) => Array.isArray(l)).map(([k, l]) => ({ k, barras: l.map(objetoBarra) }));
  } else {
    const vals = numeros(op('valores')), noms = listaBarra(op('nombres')), dets = listaBarra(op('detalles')), ks = clavesLista(op('claves'));
    const n = Math.max(vals.length, noms.filter(Boolean).length);
    paneles = [{ k: titulos[0]?.k || 'p1', barras: Array.from({ length: n }, (_, i) => ({
      k: ks[i] || (noms[i] ? nombreClase(sinTags(noms[i])) : String(i + 1)), nombre: noms[i] || '', detalle: dets[i] || '',
      v: Number.isFinite(vals[i]) ? vals[i] : null })) }];
  }
  paneles = paneles.filter(p => p.barras.length);
  if (!paneles.length) { avisar(`${quien}: faltan las barras (data-valores con data-nombres, o data-barras="DATOS.…")`); return null; }
  if (paneles.length > 1 && titulos.length) { const orden = titulos.map(t => t.k); paneles.sort((a, b) => (orden.indexOf(a.k) + 1 || 99) - (orden.indexOf(b.k) + 1 || 99)); }
  const tonosP = (() => {
    const v = op('tonos');
    if (v == null) return {};
    const s = String(leer(v));
    if (s.includes('=')) return paresDe(s);
    const l = listaBarra(s);
    return Object.fromEntries(paneles.map((p, i) => [p.k, l[Math.min(i, l.length - 1)]]));
  })();
  const tonosB = paresDe(op('tonosBarras'));
  paneles.forEach((p, i) => {
    p.i = i; p.cls = nombreClase(p.k);
    const t = titulos.find(o => o.k === p.k);
    p.titulo = t ? t.t : '';
    p.tono = tonoOk(tonosP[p.k], 'data-tonos') || 'principal';
    const vistos = new Set();
    p.barras.forEach((b, j) => {
      if (vistos.has(b.k)) avisar(`${quien}: la clave «${b.k}» está dos veces en el panel «${p.k}» (data-claves o «clave» en los datos)`);
      vistos.add(b.k);
      Object.assign(b, { p, j, id: p.k + '.' + b.k, cls: nombreClase(b.k) });
      b.tono = tonoOk(b.tono, `la barra «${b.k}»`) || tonoOk(tonosB[b.id] ?? tonosB[b.k], 'data-tonos-barras') || p.tono;
    });
  });
  const barras = paneles.flatMap(p => p.barras);

  /* ---------- a quién nombra un estado: barras, paneles, «ref» y palabras (nombres, detalles, cifras) ---------- */
  const PALABRAS = ['nombres', 'detalles', 'cifras'];
  const panelDe = t => paneles.find(p => p.k === t || p.cls === nombreClase(t));
  const resolver = t => {
    const tl = t.toLowerCase();
    if (/^tod[oa]s?$/.test(tl)) return barras.map(b => 'b:' + b.id);
    if (tl === 'ref' || tl === 'referencia') return ['ref'];
    if (PALABRAS.includes(tl)) return barras.map(b => `w:${b.id}:${tl}`);
    const i = t.indexOf('.'), pan = panelDe(i > 0 ? t.slice(0, i) : t), resto = i > 0 ? t.slice(i + 1) : null;
    if (pan && resto == null) return [...pan.barras.map(b => 'b:' + b.id), 'p:' + pan.k];
    if (pan && PALABRAS.includes(resto.toLowerCase())) return pan.barras.map(b => `w:${b.id}:${resto.toLowerCase()}`);
    if (pan) { const b = pan.barras.find(o => o.k === resto || o.cls === nombreClase(resto)); if (b) return ['b:' + b.id]; }
    const bs = barras.filter(b => b.k === t || b.cls === nombreClase(t));
    if (bs.length) return bs.map(b => 'b:' + b.id);
    avisar(`${quien}: «${t}» no es una barra, un panel, «ref» ni un grupo de palabras (nombres, detalles, cifras; «panel.nombres»)`);
    return [];
  };
  const lista = v => { const s = String(v ?? '').trim(); if (!s || /^no$/i.test(s)) return []; return [...new Set(s.split(/[\s,]+/).filter(Boolean).flatMap(resolver))]; };
  /* valores: una lista (el primer panel), una ruta a una lista o a objetos con «valor», una lista de listas (un panel cada
     una) o un objeto por panel. Un valor que falta (null) deja la barra en 0 y sin cifra */
  const numsDe = l => (Array.isArray(l) ? l : numeros(l)).map(o => { const v = o && typeof o === 'object' ? num(o.valor, NaN) : o == null ? NaN : num(o, NaN); return Number.isFinite(v) ? v : null; });
  const valoresDe = v => {
    const out = {};
    let x = leer(v);
    if (typeof x === 'string') {
      if (x.includes('=')) { const p = pares(x); for (const k in p) out[k] = numsDe(leer(p[k])); return out; }
      x = numeros(x);
    }
    if (Array.isArray(x) && x.length && Array.isArray(x[0])) { x.forEach((l, i) => { if (paneles[i]) out[paneles[i].k] = numsDe(l); }); return out; }
    if (Array.isArray(x)) { out[paneles[0].k] = numsDe(x); return out; }
    if (x && typeof x === 'object') { for (const k in x) { const p = panelDe(k); if (p) out[p.k] = numsDe(x[k]); else avisar(`${quien}: valores para «${k}», que no es un panel`); } return out; }
    avisar(`${quien}: no entiendo los valores «${String(v).slice(0, 40)}»`);
    return out;
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['entra', 'sale', 'valores', 'foco', 'atenuar', 'titulo', 'ver', 'orden', 'media', 'apilar', 'orientacion', 'resalta', 'puntos'];
  /* apilar= y orientacion= como estado (17 dic; Clase 6 de Estadística PUJ 2027-1): la figura la dibuja barrasFlex */
  const apilarDe = v => { const t = String(v ?? '').trim().toLowerCase(); return /^100/.test(t) ? '100' : !t || /^(no|false|0)$/.test(t) ? 'no' : 'si'; };
  const orientDe = v => { const t = String(v ?? '').trim().toLowerCase(); return t === 'perilla' ? 'perilla' : /^vert/.test(t) ? 'v' : 'h'; };
  /* la media sobre el eje de las categorías (11 dic; GAP C de la Clase 4): media=<paneles>|todas|no */
  const panelesDe = v => { const t = String(v ?? '').trim(); if (!t || /^no$/i.test(t)) return []; if (/^tod[oa]s?$/i.test(t)) return paneles.map(p => p.k);
    return [...new Set(t.split(/[\s,]+/).filter(Boolean).map(x => { const p = panelDe(x); if (!p) avisar(`${quien}: media=«${x}» no es un panel (${paneles.map(q => q.k).join(', ')})`); return p && p.k; }).filter(Boolean))]; };
  /* el orden de las barras (11 dic; GAP E de la Clase 3): original | desc | asc | perilla */
  const ordenDeTexto = v => { const t = String(v ?? '').trim().toLowerCase(); return /^(original|no|natural)$/.test(t) ? 'original' : /^desc|^mayor/.test(t) ? 'desc' : /^asc|^menor/.test(t) ? 'asc' : t === 'perilla' ? 'perilla' : null; };
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'entra' || k === 'sale') o[k] = lista(v).filter(id => id === 'ref' || id.startsWith('b:'));
      else if (k === 'valores') o.valores = valoresDe(v);
      else if (k === 'foco') o.foco = lista(v);
      else if (k === 'atenuar') o.aten = lista(v);
      else if (k === 'titulo') {
        const i = v.indexOf(':'), pan = i > 0 ? panelDe(v.slice(0, i).trim()) : null;
        const p = pan || (paneles.length === 1 ? paneles[0] : null), t = pan ? v.slice(i + 1).trim() : v;
        if (!p) avisar(`${quien}: titulo=«${v}» va como «panel:texto»`);
        else o.titulo = [p.k, /^no$/i.test(t) ? '' : t];
      }
      else if (k === 'orden') { const t = ordenDeTexto(v); if (t) o.orden = t; else avisar(`${quien}: orden=«${v}» (original, desc, asc o perilla)`); }
      else if (k === 'media') o.med = panelesDe(v);
      /* 22 dic (Clase 7 de Estadística PUJ): resalta=<barras>|no las pone en tinta; puntos=<ruta>|no, los valores de cada persona */
      else if (k === 'resalta') o.resalta = lista(v).filter(id => id.startsWith('b:')).map(id => id.slice(2));
      else if (k === 'puntos') o.puntos = /^(no|)$/i.test(v) ? '' : v;
      else if (k === 'apilar') o.apilar = apilarDe(v);
      else if (k === 'orientacion') o.orient = orientDe(v);
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  /* el estado inicial de la media se escribe en data-media (un objeto «media» de los datos no es un estado) */
  let med0 = typeof op('media') === 'string' ? panelesDe(op('media')) : [];
  let usaMedia = med0.length > 0 || estados.some(e => e.med && e.med.length);
  if (usaMedia && !vertical) { avisar(`${quien}: media= pide data-orientacion="vertical" (las categorías en el eje horizontal)`); usaMedia = false; med0 = []; estados.forEach(e => { delete e.med; }); }
  const entran = new Set(estados.flatMap(e => e.entra || []));
  /* los datos: valores(v) desde JavaScript los cambia y duran al reconstruir (los estados con valores= no) */
  const B = Object.fromEntries(barras.map(b => [b.id, b.v]));
  const ref = op('referencia') != null ? num(op('referencia'), NaN) : NaN, hayRef = Number.isFinite(ref);
  const orden0 = op('orden') != null ? (ordenDeTexto(op('orden')) || (avisar(`${quien}: data-orden="${op('orden')}" (original, desc, asc o perilla)`), 'original')) : 'original';
  const inicialDe = () => ({
    orden: orden0, ver: true, v: clon(B), vis: Object.fromEntries(barras.map(b => [b.id, !entran.has('b:' + b.id)])), ref: hayRef && !entran.has('ref'), med: [...med0], res: [], pts: pts0,
    foco: lista(op('foco')), aten: lista(op('atenuar')), tit: Object.fromEntries(paneles.map(p => [p.k, p.titulo]))
  });
  const llanoDe = () => ({ orden: orden0, ver: true, v: clon(B), vis: Object.fromEntries(barras.map(b => [b.id, false])), ref: false, med: [], res: [], pts: '', foco: [], aten: [], tit: Object.fromEntries(paneles.map(p => [p.k, ''])) });
  const siguiente = (s0, e) => {
    const s = clon(s0);
    (e.entra || []).forEach(id => { if (id === 'ref') s.ref = true; else s.vis[id.slice(2)] = true; });
    (e.sale || []).forEach(id => { if (id === 'ref') s.ref = false; else s.vis[id.slice(2)] = false; });
    if (e.valores) for (const pk in e.valores) { const p = panelDe(pk); if (p) e.valores[pk].forEach((v, j) => { if (p.barras[j]) s.v[p.barras[j].id] = v; }); }
    if (e.foco) s.foco = e.foco;
    if (e.resalta) s.res = e.resalta;
    if (e.puntos != null) s.pts = e.puntos;
    if (e.aten) s.aten = e.aten;
    if (e.titulo) s.tit[e.titulo[0]] = e.titulo[1];
    if (e.ver != null) s.ver = e.ver;
    if (e.orden) s.orden = e.orden;
    if (e.med) s.med = e.med;
    return s;
  };
  /* el puesto de cada barra en su panel (cuántos lugares se corre del suyo), según sus valores en ese estado: los empates
     quedan en su orden y una barra sin valor va al final. Con orden=perilla, entre dos órdenes del selector, viajan */
  const per = { hay: false, pos: 0, modos: null };
  const puestosEn = (s, modo) => {
    const o = {};
    paneles.forEach(p => {
      const l = [...p.barras];
      if (modo === 'desc' || modo === 'asc') l.sort((a, b) => {
        const va = s.v[a.id], vb = s.v[b.id], fa = Number.isFinite(va), fb = Number.isFinite(vb);
        if (!fa || !fb) return fa === fb ? a.j - b.j : fa ? -1 : 1;
        return (modo === 'desc' ? vb - va : va - vb) || a.j - b.j;
      });
      l.forEach((b, k) => { o[b.id] = k - b.j; });
    });
    return o;
  };
  const puestos = s => {
    if (s.orden !== 'perilla') return puestosEn(s, s.orden);
    if (!per.hay || !per.modos) return puestosEn(s, 'original');
    const n = per.modos.length, q = Math.max(0, Math.min(n - 1, per.pos)), i = Math.floor(q), t = q - i, a = puestosEn(s, per.modos[i]);
    if (t < 1e-6) return a;
    const b = puestosEn(s, per.modos[Math.min(n - 1, i + 1)]);
    for (const k in a) a[k] = lerp(a[k], b[k], t);
    return a;
  };
  const ordenVisto = s => s.orden !== 'perilla' ? s.orden : per.hay && per.modos ? per.modos[Math.max(0, Math.min(per.modos.length - 1, Math.round(per.pos)))] : 'original';

  /* ---------- la escala (común a todos los paneles) y las cifras ---------- */
  const PTS = {};                                       /* las listas de puntos=, por su ruta: { barra: [valores] } */
  [op('puntos'), ...estados.map(e => e.puntos)].filter(v => v != null && !/^(no|)$/i.test(String(v))).forEach(v => {
    const q = leer(v), o = {};
    if (!vertical || !q || typeof q !== 'object') { avisar(`${quien}: puntos=«${String(v).slice(0, 40)}» pide data-orientacion="vertical" y una lista por barra ({ clave: […] })`); return; }
    barras.forEach(b => { const l = Array.isArray(q) ? q[b.j] : q[b.k]; if (l) o[b.id] = numeros(l).filter(Number.isFinite); });
    PTS[v] = o;
  });
  const pts0 = op('puntos') != null && PTS[op('puntos')] ? op('puntos') : '';
  const todosV = [...barras.map(b => b.v), ...estados.flatMap(e => Object.values(e.valores || {}).flat()), ...Object.values(PTS).flatMap(o => Object.values(o).flat())].filter(Number.isFinite);
  const dom = numeros(op('dominio'));
  let lo = dom.length === 2 ? Math.min(dom[0], dom[1]) : Math.min(0, ...todosV), hi = dom.length === 2 ? Math.max(dom[0], dom[1]) : Math.max(lo + 1, ...todosV);
  let ticks;
  if (op('marcas') != null) ticks = conDecimales(op('marcas')).filter(t => t.v >= lo - 1e-9 && t.v <= hi + 1e-9);
  else {
    const m = marcas(lo, hi, vertical ? 5 : 6);
    if (dom.length !== 2) { lo = Math.min(lo, m.ini); hi = m.fin; }
    ticks = m.lista.filter(v => v >= lo - 1e-9 && v <= hi + 1e-9).map(v => ({ v, d: m.dec }));
  }
  if (!(hi > lo)) hi = lo + 1;
  const cero = Math.max(lo, Math.min(hi, 0));
  const unidad = op('unidad') != null ? String(op('unidad')) : '';
  const decFijo = op('decimales') != null ? Math.max(0, Math.round(num(op('decimales'), 0))) : null;
  const decDe = v => decFijo ?? Math.min(2, M.decimales(String(+(+v).toFixed(4))));
  const conMiles = s => { const en = M.idioma === 'en', dc = en ? '.' : ',', [e, d] = s.split(dc); return e.replace(/\B(?=(\d{3})+(?!\d))/g, en ? ',' : '.') + (d != null ? dc + d : ''); };
  const cifraDe = (v, d) => Number.isFinite(v) ? conMiles(M.fmt(v, d)) + unidad : '';
  const sinCifra = si(op('sinCifra'), false), rejilla = si(op('rejilla'), true);
  const eje = op('eje') != null ? M.t(String(op('eje'))) : '';
  const fuente = op('fuente') != null ? M.t(String(op('fuente'))) : '';
  const refRot = op('referenciaRotulo') != null ? M.t(String(op('referenciaRotulo'))) : '';
  const hayTit = paneles.some(p => p.titulo) || estados.some(e => e.titulo && e.titulo[1]);
  /* con apilar= u orientacion= como estado (o data-apilar, o data-orientacion="perilla"), otra figura: barrasFlex */
  if (op('apilar') != null || orientDe(op('orientacion')) === 'perilla' || estados.some(e => e.apilar || e.orient))
    return barrasFlex(fig, { op, quien, paneles, barras, estados, lista, normal, valoresDe, panelDe, B, orden0, unidad, decDe, conMiles, sinCifra, eje, fuente, todosV, apilarDe, orientDe, PALABRAS });

  /* ---------- geometría ---------- */
  const L_ = letraDe(), { T, X: DL, S: SANS, MO: MONO } = L_;      /* DL(n): cuánto crece un texto de n px con el piso del estilo (0 sin él) */
  const MG = 8, FNB = SANS(28), FDT = SANS(26), FC = MONO(28), FNUM = MONO(26), FRF = 'italic ' + SANS(26);
  const det = b => b.detalle ? '(' + M.t(b.detalle) + ')' : '';
  const wCifra = sinCifra ? 0 : Math.max(...[hi, lo, ...todosV].map(v => ancho(cifraDe(v, decDe(v)), FC)));
  const G = {};
  let W, H;
  /* con la letra del estilo, la fuente se parte en los renglones que haga falta */
  const lineasF = w => L_.p ? renglonesSVG(String(op('fuente')), w - 2 * MG, SANS(26)) : [null];
  if (!vertical) {
    const grosor = num(op('grosor'), 40), paso = Math.max(grosor + 14, 44, L_.p ? T(28) * 1.3 : 0);
    const wEsp = ancho(' ', FNB);
    barras.forEach(b => { b.wNom = b.nombre ? ancho(sinTags(M.t(b.nombre)), FNB) : 0; b.wDet = b.detalle ? ancho(sinTags(det(b)), FDT) : 0; });
    const wPal = Math.max(0, ...barras.map(b => b.wNom + (b.wNom && b.wDet ? wEsp : 0) + b.wDet));
    const x0 = num(op('margen'), MG + Math.ceil(wPal) + 18), Wd = num(op('ancho'), 1000);
    if (x0 < wPal + 16) falla();
    G.X = v => x0 + (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * Wd;
    ticks.forEach((t, i) => { if (i && (ancho(conMiles(M.fmt(t.v, t.d)), FNUM) + ancho(conMiles(M.fmt(ticks[i - 1].v, ticks[i - 1].d)), FNUM)) / 2 + 10 > G.X(t.v) - G.X(ticks[i - 1].v)) falla(); });
    let y = MG + (hayRef && refRot ? 44 + DL(26) : 0);
    paneles.forEach(p => {
      p.y0 = y;
      if (hayTit) { p.yT = y + 18 + DL(30) / 2; y += 48 + DL(30); }
      p.yB = y;
      p.barras.forEach((b, j) => { b.yc = y + j * paso + paso / 2; b.h = grosor; });
      y += p.barras.length * paso; p.y1 = y; y += 28;
    });
    y -= 28;
    G.yEje = y + 4; G.yNum = G.yEje + 32 + DL(26) / 2; y = G.yNum + 18 + DL(26) / 2;
    if (eje) { G.yNomEje = y + 26 + DL(28) / 2; y += 50 + DL(28); }
    W = x0 + Wd + Math.max(wCifra ? wCifra + 14 : 0, hayRef && refRot ? ancho(refRot, FRF) / 2 - (G.X(hi) - G.X(ref)) : 0) + MG;
    if (fuente) { G.lF = lineasF(W); G.yF = y + 22 + DL(26) / 2; y += 40 + DL(26) + (G.lF.length - 1) * T(26) * 1.25; }
    H = y + MG;
    Object.assign(G, { x0, Wd, grosor, puesto: paso });
  } else {
    const nMax = Math.max(...paneles.map(p => p.barras.length)), Hd = num(op('alto'), 420), Wd = num(op('ancho'), nMax * 160);
    const slot = Wd / nMax, grosor = num(op('grosor'), Math.min(110, slot * .56)), gapP = 48;
    const fmtTick = t => conMiles(M.fmt(t.v, t.d));
    const x0 = num(op('margen'), MG + Math.ceil(Math.max(0, ...ticks.map(t => ancho(fmtTick(t), FNUM)))) + 18);
    let y = MG;
    if (eje) { G.yNomEje = y + 16 + DL(28) / 2; y += 48 + DL(28); }
    if (hayTit) { G.yT = y + 18 + DL(30) / 2; y += 48 + DL(30); }
    y += sinCifra ? 18 : 46 + DL(28);
    G.yTop = y; G.yBase = y + Hd;
    G.Y = v => G.yBase - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * Hd;
    paneles.forEach((p, i) => { p.x0 = x0 + i * (Wd + gapP); p.barras.forEach((b, j) => { b.xc = p.x0 + (j + .5) * slot; b.h = grosor; }); });
    y = G.yBase + 6;
    if (usaMedia) y += 30;                                /* el triángulo de la media, entre el eje y los nombres */
    const seguidos = p => { const l = p.barras.map(b => b.nombre ? ancho(sinTags(M.t(b.nombre)), FNB) : 0).sort((a, b) => b - a); return l.length > 1 ? (l[0] + l[1]) / 2 + 12 <= slot : true; };
    /* con la letra del estilo, los nombres que no caben seguidos van en renglones, dentro de su columna (22 dic) */
    if (L_.p && !paneles.every(seguidos)) barras.forEach(b => { if (b.nombre) b.lN = renglonesSVG(b.nombre, slot - 14, FNB); });
    const nLN = Math.max(1, ...barras.map(b => b.lN ? b.lN.length : 1));
    if (barras.some(b => b.nombre)) { G.yNom = y + 26 + DL(28) / 2; y += 46 + DL(28) + (nLN - 1) * T(28) * 1.2; }
    if (barras.some(b => b.detalle)) { G.yDet = y + 16 + DL(26) / 2; y += 38 + DL(26); }
    if (usaMedia) { G.yMed = y + 18 + DL(26) / 2; y += 40 + DL(26); }
    G.xFin = x0 + paneles.length * Wd + (paneles.length - 1) * gapP;
    W = G.xFin + (hayRef && refRot ? 14 + ancho(refRot, FRF) : 0) + MG;
    if (fuente) { G.lF = lineasF(W); G.yF = y + 26 + DL(26) / 2; y += 44 + DL(26) + (G.lF.length - 1) * T(26) * 1.25; }
    H = y + MG;
    if (sonda) {                                        /* los nombres, las cifras y las marcas del eje no se pisan */
      const w = (t, F) => ancho(sinTags(M.t(t)), F), hTick = Math.min(...ticks.slice(1).map((t, i) => Math.abs(G.Y(t.v) - G.Y(ticks[i].v))));
      const pisan = (t, F) => paneles.some(p => { const l = p.barras.map(b => t(b) ? w(t(b), F) : 0).sort((a, b) => b - a); return l.length > 1 ? (l[0] + l[1]) / 2 + 12 > slot : l[0] > Wd; });   /* los dos más largos pueden quedar juntos al ordenar */
      if ((nLN > 3 || (barras.some(b => b.lN) ? barras.some(b => b.lN && b.lN.some(l => l.w > slot - 10)) : pisan(b => b.nombre, FNB))) || pisan(b => b.detalle && det(b), FDT) || (!sinCifra && wCifra > slot - 4) || hTick < T(26) * 1.05
        || x0 < Math.max(0, ...ticks.map(t => ancho(fmtTick(t), FNUM))) + 16 || paneles.some(p => p.titulo && w(p.titulo, SANS(30, 600)) > Wd + gapP - 10)) falla();
    }
    Object.assign(G, { x0, Wd, grosor, fmtTick, puesto: slot });
  }

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-barras');
  svg.classList.add(vertical ? 'vertical' : 'horizontal');
  L_.poner(svg);
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gFijo = M.svg('g', { class: 'eje-barras' }, raiz);
  const fmtTick = G.fmtTick || (t => conMiles(M.fmt(t.v, t.d)));
  if (!vertical) {
    const yArriba = paneles[0].yB - 8;
    ticks.forEach(t => {
      const xx = G.X(t.v);
      if (rejilla && Math.abs(t.v - cero) > 1e-9) M.svg('line', { class: 'rejilla', x1: r1(xx), y1: r1(yArriba), x2: r1(xx), y2: r1(G.yEje) }, gFijo);
      M.svg('line', { class: 'marca-eje', x1: r1(xx), y1: r1(G.yEje), x2: r1(xx), y2: r1(G.yEje + 10) }, gFijo);
      texto(gFijo, xx, G.yNum, fmtTick(t), 'numero');
    });
    M.svg('line', { class: 'eje', x1: r1(G.x0), y1: r1(G.yEje), x2: r1(G.x0 + G.Wd), y2: r1(G.yEje) }, gFijo);
    paneles.forEach(p => M.svg('line', { class: 'base-barras', x1: r1(G.X(cero)), y1: r1(p.yB - 6), x2: r1(G.X(cero)), y2: r1(Math.min(p.y1 + 6, G.yEje)) }, gFijo));
    if (eje) { const t = texto(gFijo, G.x0 + G.Wd / 2, G.yNomEje, '', 'nombre-eje'); ricoSVG(t, eje); }
  } else {
    ticks.forEach(t => {
      const yy = G.Y(t.v);
      if (rejilla && Math.abs(t.v - cero) > 1e-9) M.svg('line', { class: 'rejilla', x1: r1(G.x0), y1: r1(yy), x2: r1(G.xFin), y2: r1(yy) }, gFijo);
      M.svg('line', { class: 'marca-eje', x1: r1(G.x0 - 10), y1: r1(yy), x2: r1(G.x0), y2: r1(yy) }, gFijo);
      texto(gFijo, G.x0 - 16, yy, fmtTick(t), 'numero fin');
    });
    M.svg('line', { class: 'eje', x1: r1(G.x0), y1: r1(G.yTop - 8), x2: r1(G.x0), y2: r1(G.yBase) }, gFijo);
    paneles.forEach(p => M.svg('line', { class: 'base-barras', x1: r1(p.x0), y1: r1(G.Y(cero)), x2: r1(p.x0 + G.Wd), y2: r1(G.Y(cero)) }, gFijo));
    /* el nombre del eje, arriba y sobre los números de la escala */
    if (eje) { const wN = Math.max(0, ...ticks.map(t => ancho(fmtTick(t), FNUM))); const t = texto(gFijo, Math.max(MG, G.x0 - 16 - wN), G.yNomEje, '', 'nombre-eje inicio'); ricoSVG(t, eje); }
  }
  if (fuente && G.lF[0]) G.lF.forEach((l, i) => escribirSVG(gFijo, MG, G.yF + i * T(26) * 1.25, l, 'fuente inicio'));
  else if (fuente) { const t = texto(gFijo, MG, G.yF, '', 'fuente inicio'); ricoSVG(t, fuente); }
  paneles.forEach(p => {
    p.g = M.svg('g', { class: `panel p-${p.cls} tono-${p.tono}` }, raiz);
    p.tT = vertical ? texto(p.g, p.x0 + G.Wd / 2, G.yT ?? 0, '', 'titulo-panel') : texto(p.g, MG, p.yT ?? 0, '', 'titulo-panel inicio');
    p.barras.forEach(b => {
      b.g = M.svg('g', { class: `barra b-${b.cls} tono-${b.tono}` }, p.g);
      b.rect = M.svg('rect', { class: 'barra' }, b.g);
      if (b.lN) { b.tN = M.svg('g', { class: 'nombre-en-renglones' }, b.g); b.lN.forEach((l, i) => escribirSVG(b.tN, b.xc, G.yNom + i * T(28) * 1.2, l, 'nombre-barra')); }
      else if (b.nombre) {
        b.tN = vertical ? texto(b.g, b.xc, G.yNom, '', 'nombre-barra') : texto(b.g, G.x0 - 16 - (b.wDet ? b.wDet + ancho(' ', FNB) : 0), b.yc, '', 'nombre-barra fin');
        ricoSVG(b.tN, M.t(b.nombre));
      }
      if (b.detalle) { b.tD = vertical ? texto(b.g, b.xc, G.yDet, '', 'detalle-barra') : texto(b.g, G.x0 - 16, b.yc, '', 'detalle-barra fin'); ricoSVG(b.tD, det(b)); }
      b.tC = texto(b.g, 0, 0, '', 'cifra-barra' + (vertical ? '' : ' inicio'));
      b.pal = { nombres: b.tN, detalles: b.tD, cifras: b.tC };
    });
  });
  /* la media: una línea corta y un triángulo bajo el eje de las categorías, en el promedio ponderado por las frecuencias,
     con su rótulo bajo los nombres («promedio = 3,0»; data-media-cifra="no" quita la cifra) */
  const medRot = sinTags(M.t(String(op('mediaRotulo') ?? 'promedio'))), medCifra = si(op('mediaCifra'), true), medDec = Math.max(0, Math.round(num(op('mediaDecimales'), 1)));
  if (usaMedia) paneles.forEach(p => {
    p.barras.forEach((b, j) => { const n = M.numero(sinTags(b.nombre)); b.x = /^\s*[−-]?\d+(?:[.,]\d+)?\s*$/.test(sinTags(b.nombre)) && Number.isFinite(n) ? n : j + 1; });
    p.gMed = M.svg('g', { class: `media m-${p.cls}` }, p.g);
    p.medL = M.svg('line', { class: 'linea-media' }, p.gMed); p.medT = M.svg('path', { class: 'triangulo-media' }, p.gMed);
    p.medR = texto(p.gMed, 0, G.yMed, '', 'rotulo-media');
  });
  const mediaDe = (s, p) => {
    let w = 0, sx = 0, sm = 0;
    p.barras.forEach(b => { const v = s.vis[b.id] && Number.isFinite(s.v[b.id]) ? Math.max(0, s.v[b.id]) : 0; w += v; sx += v * b.xc; sm += v * b.x; });
    return w > 0 ? { x: sx / w, m: sm / w } : null;
  };
  const pintarMedia = (p, o) => {
    const xx = r1(o.x), y0 = G.yBase + 3, t = medCifra ? `${medRot} = ${M.fmt(o.m, medDec)}` : medRot, w = ancho(t, 'italic ' + SANS(26)) / 2 + 2;
    p.medL.setAttribute('x1', xx); p.medL.setAttribute('x2', xx); p.medL.setAttribute('y1', r1(y0)); p.medL.setAttribute('y2', r1(y0 + 9));
    p.medT.setAttribute('d', `M${xx} ${r1(y0 + 8)}L${r1(o.x - 15)} ${r1(y0 + 32)}H${r1(o.x + 15)}Z`);
    p.medR.textContent = t; p.medR.setAttribute('x', r1(Math.max(p.x0 + w, Math.min(p.x0 + G.Wd - w, o.x))));
  };
  const gRef = M.svg('g', { class: 'referencia' }, raiz);
  if (hayRef) {
    if (!vertical) {
      const xr = G.X(ref);
      M.svg('line', { class: 'linea-referencia', x1: r1(xr), y1: r1(paneles[0].yB - 10), x2: r1(xr), y2: r1(G.yEje) }, gRef);
      if (refRot) texto(gRef, xr, MG + 20 + DL(26) / 2, refRot, 'rotulo-referencia');
    } else {
      const yr = G.Y(ref);
      M.svg('line', { class: 'linea-referencia', x1: r1(G.x0), y1: r1(yr), x2: r1(G.xFin), y2: r1(yr) }, gRef);
      if (refRot) texto(gRef, G.xFin + 14, yr, refRot, 'rotulo-referencia inicio');
    }
  }
  /* puntos=: una marca por persona en la columna de su barra, en la escala del eje; la barra baja al 40 %, un tope marca su valor y
     la cifra se pone al pie, dentro de la barra */
  const rP = num(op('radioPuntos'), 7), capasP = {};
  Object.entries(PTS).forEach(([k, o]) => {
    const capa = M.svg('g', { class: 'puntos-barras' }, raiz);
    capasP[k] = capa; gsap.set(capa, { opacity: 0 });
    barras.forEach(b => {
      const l = (o[b.id] || []).slice().sort((p, q) => p - q), filas = new Map(), gb = M.svg('g', { class: `puntos b-${b.cls}` }, capa);
      if (Number.isFinite(b.v)) M.svg('line', { class: `tope-barra tono-${b.tono}`, x1: r1(b.xc - G.puesto * .46), x2: r1(b.xc + G.puesto * .46), y1: r1(G.Y(b.v)), y2: r1(G.Y(b.v)) }, gb);
      l.forEach(v => { const f = Math.round(G.Y(v) / (rP * 1.4)); filas.set(f, [...(filas.get(f) || []), v]); });
      filas.forEach(vs => { const p = Math.min(2 * rP + 2, G.puesto * .86 / Math.max(1, vs.length)); vs.forEach((v, i) => M.svg('circle', { class: 'punto-dato', cx: r1(b.xc + (i - (vs.length - 1) / 2) * p), cy: r1(G.Y(v)), r: rP }, gb)); });
    });
  });
  const pieCifra = G.yBase - 14 - T(28) / 2;
  /* una barra con el valor v (su largo desde el cero y su cifra al final, con d decimales) */
  const pintarBarra = (b, v, d) => {
    const ok = Number.isFinite(v), val = ok ? Math.max(lo, Math.min(hi, v)) : cero;
    if (!vertical) {
      const xa = G.X(cero), xb = G.X(val);
      Object.entries({ x: Math.min(xa, xb), y: b.yc - b.h / 2, width: Math.abs(xb - xa), height: b.h }).forEach(([k, n]) => b.rect.setAttribute(k, r1(n)));
      b.tC.setAttribute('x', r1(val >= cero ? xb + 12 : xb - 12)); b.tC.setAttribute('y', r1(b.yc));
      b.tC.classList.toggle('fin', val < cero); b.tC.classList.toggle('inicio', val >= cero);
    } else {
      const ya = G.Y(cero), yb = G.Y(val);
      Object.entries({ x: b.xc - b.h / 2, y: Math.min(ya, yb), width: b.h, height: Math.abs(yb - ya) }).forEach(([k, n]) => b.rect.setAttribute(k, r1(n)));
      b.tC.setAttribute('x', r1(b.xc)); b.tC.setAttribute('y', r1(val >= cero ? yb - 22 - DL(28) / 2 : yb + 22 + DL(28) / 2));
    }
    b.tC.textContent = cifraDe(v, d);
    b.pintado = val;
  };

  /* la barra entera (con su nombre, su detalle y su cifra) corrida d puestos de su lugar (ORDENAR) */
  const ponerPuesto = (b, d) => {
    const px = r1(d * G.puesto);
    if (Math.abs(px) < .05) b.g.removeAttribute('transform'); else b.g.setAttribute('transform', vertical ? `translate(${px} 0)` : `translate(0 ${px})`);
  };

  /* ---------- lo que se ve en cada estado ---------- */
  const vista = s => {
    const F = new Set(s.foco), A_ = new Set(s.aten), hay = F.size > 0;
    const aten = (...ks) => hay ? !ks.some(k => F.has(k)) : ks.some(k => A_.has(k));
    const out = { b: {}, p: {}, ref: { vis: !!s.ref, aten: aten('ref'), foco: F.has('ref') } };
    barras.forEach(b => {
      const k = 'b:' + b.id, vis = !!s.vis[b.id], val = s.v[b.id], w = g => `w:${b.id}:${g}`;
      out.b[b.id] = { vis, val, v: vis && Number.isFinite(val) ? val : 0, d: Number.isFinite(val) ? decDe(val) : 0, cifra: vis && Number.isFinite(val) && !sinCifra,
        rect: aten(k), pts: !!s.pts, res: (s.res || []).includes(b.id), nombres: aten(k, w('nombres')), detalles: aten(k, w('detalles')), cifras: aten(k, w('cifras')),
        foco: Object.fromEntries(PALABRAS.map(g => [g, F.has(w(g))])) };
    });
    paneles.forEach(p => { out.p[p.k] = { t: s.tit[p.k] || '', aten: aten('p:' + p.k), med: usaMedia && (s.med || []).includes(p.k) ? mediaDe(s, p) : null }; });
    return out;
  };
  let st = null;
  const pone = (el, cls, on) => el.classList.toggle(cls, on);
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n = ATEN_D(), v0 = vista(s0), v1 = vista(s1), nivel = (vis, a) => vis ? (a ? n : 1) : 0;
    if (s0.ver !== s1.ver) fundir(raiz, s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    /* ORDENAR: cada barra viaja a su puesto */
    const q0 = puestos(s0), q1 = puestos(s1);
    barras.forEach(b => { if (q0[b.id] !== q1[b.id]) moverDatos(tl, at, { d: q0[b.id] }, { d: q1[b.id] }, o => ponerPuesto(b, o.d), 1); });
    let k = 0;
    barras.forEach(b => {
      const a = v0.b[b.id], c = v1.b[b.id], t = at + (!a.vis && c.vis ? (k++) * .1 : 0);
      if (b.tN) fundir(b.tN, nivel(a.vis, a.nombres), nivel(c.vis, c.nombres), tl, t, .4);
      if (b.tD) fundir(b.tD, nivel(a.vis, a.detalles), nivel(c.vis, c.detalles), tl, t, .4);
      fundir(b.tC, nivel(a.cifra, a.cifras), nivel(c.cifra, c.cifras), tl, t + (c.vis && !a.vis ? .15 : 0), .3);
      fundir(b.rect, a.pts ? .4 : a.rect ? n : 1, c.pts ? .4 : c.rect ? n : 1, tl, at);
      if (a.res !== c.res) tl.call(pone, [b.g, 'resaltada', c.res], at + .1);
      if (a.pts !== c.pts) { const y0 = y => G.Y(Math.max(lo, Math.min(hi, y))) - 22 - DL(28) / 2; tl.call(() => pone(b.tC, 'al-pie', c.pts), null, at); moverDatos(tl, at, { y: a.pts ? pieCifra : y0(a.v) }, { y: c.pts ? pieCifra : y0(c.v) }, o => b.tC.setAttribute('y', r1(o.y)), .6); }
      PALABRAS.forEach(g => { if (b.pal[g] && a.foco[g] !== c.foco[g]) tl.call(pone, [b.pal[g], 'en-foco', c.foco[g]], at + .1); });
      /* ESCALAR: la barra crece (o cambia) desde su largo anterior y la cifra cuenta */
      if (a.v !== c.v || a.d !== c.d) moverDatos(tl, t + .05, { v: a.v }, { v: c.v }, o => pintarBarra(b, o.v, c.d), .8);
    });
    paneles.forEach(p => {
      const a = v0.p[p.k], c = v1.p[p.k];
      if (a.t !== c.t) {
        if (a.t) fundir(p.tT, a.aten ? n : 1, 0, tl, at, .25);
        tl.call(ricoSVG, [p.tT, M.t(c.t)], at + (a.t ? .25 : 0));
        if (c.t) tl.fromTo(p.tT, { opacity: 0 }, { opacity: c.aten ? n : 1, duration: .4, immediateRender: false }, at + (a.t ? .25 : 0));
      } else if (c.t) fundir(p.tT, a.aten ? n : 1, c.aten ? n : 1, tl, at);
      /* la media entra desde la primera categoría y se desliza (ESCALAR) cuando cambian las barras */
      if (usaMedia) {
        const ini = { x: p.barras[0].xc, m: p.barras[0].x }, m0 = a.med || (c.med ? ini : null), m1 = c.med || a.med;
        fundir(p.gMed, a.med ? (a.aten ? n : 1) : 0, c.med ? (c.aten ? n : 1) : 0, tl, at, .4);
        if (m1 && c.med && (m0.x !== m1.x || m0.m !== m1.m)) moverDatos(tl, at + .05, m0, m1, o => pintarMedia(p, o), .8);
        else if (!c.med && !a.med) pintarMedia(p, ini);
      }
    });
    if (s0.pts !== s1.pts) [[s0.pts, 1, 0], [s1.pts, 0, 1]].forEach(([q, p, z]) => { if (capasP[q]) { fundir(capasP[q], p, z, tl, at + (z ? .25 : 0), .5); } });
    const a = v0.ref, c = v1.ref;
    fundir(gRef, nivel(a.vis, a.aten), nivel(c.vis, c.aten), tl, at, .5);
    if (a.foco !== c.foco) tl.call(pone, [gRef, 'en-foco', c.foco], at + .1);
    tl.call(() => fig.dispatchEvent(new CustomEvent('barras:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) })), null, at + .9);
  };
  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = llanoDe();
      gsap.set(raiz, { opacity: 1 });
      gsap.set(gFijo, { opacity: 0 });
      barras.forEach(b => {
        const ws = [b.tN, b.tD, b.tC].filter(Boolean);
        gsap.set(ws, { opacity: 0 }); ws.forEach(w => w.classList.remove('en-foco'));
        gsap.set(b.rect, { opacity: 1 }); b.g.classList.remove('resaltada'); b.tC.classList.remove('al-pie');
        pintarBarra(b, 0, 0);
      });
      { const q = puestos(st); barras.forEach(b => ponerPuesto(b, q[b.id])); }
      paneles.forEach(p => { ricoSVG(p.tT, ''); gsap.set(p.tT, { opacity: 0 }); if (p.gMed) { gsap.set(p.gMed, { opacity: 0 }); pintarMedia(p, { x: p.barras[0].xc, m: p.barras[0].x }); } });
      Object.values(capasP).forEach(q => gsap.set(q, { opacity: 0 }));
      gsap.set(gRef, { opacity: 0 }); gRef.classList.remove('en-foco');
    },
    /* el eje entra primero; después, las barras del estado inicial crecen desde 0 */
    entrada(tl, at) {
      tl.fromTo(gFijo, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at);
      _ir(inicialDe(), tl, at + .3);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    /* con línea de tiempo, un paso más (anima); sin ella, datos en vivo: cambian los datos (duran al volver o saltar) y la
       figura los toma al instante, sin mostrar las barras que todavía no entraron */
    valores(v, tl, at) {
      const V = valoresDe(v);
      if (tl) { _ir(siguiente(st, { valores: V }), tl, at || 0); return; }
      for (const pk in V) { const p = panelDe(pk); V[pk].forEach((val, j) => { if (p.barras[j]) B[p.barras[j].id] = val; }); }
      if (!st) return;
      /* data-crecer (12 dic): en vivo, con barras a la vista, crecen animadas desde lo que se ve (no saltan); al
         reconstruir, en la lectura y con M.instantaneo, al instante como siempre */
      const animar = crecer && !(M.instantaneo || M.lectura || M.leyendo) && barras.some(b => st.vis[b.id]);
      if (animar && x.libre) { x.libre.kill(); x.libre = null; barras.forEach(b => { if (st.vis[b.id] && Number.isFinite(b.pintado)) st.v[b.id] = b.pintado; }); }
      else pararLibre(x);
      const t = gsap.timeline();
      _ir(siguiente(st, { valores: V }), t, 0);
      if (animar) x.libre = t; else { t.progress(1); t.kill(); }
    },
    calculo: () => {
      const s = st || inicialDe(), q = puestos(s);
      return { paneles: Object.fromEntries(paneles.map(p => [p.k, p.barras.map(b => s.v[b.id])])), visibles: barras.filter(b => s.vis[b.id]).map(b => b.id),
        medias: usaMedia ? Object.fromEntries(paneles.map(p => { const o = mediaDe(s, p); return [p.k, o ? +o.m.toFixed(6) : null]; })) : undefined,
        orden: ordenVisto(s), puestos: Object.fromEntries(paneles.map(p => [p.k, [...p.barras].sort((a, b) => (a.j + q[a.id]) - (b.j + q[b.id])).map(b => b.k)])) };
    }
  });
  /* orden=perilla: el selector lleva las barras de un orden a otro (interaccion.js); lo hecho a mano lo deshace la perilla */
  if (orden0 === 'perilla' || estados.some(e => e.orden === 'perilla')) {
    if (!M.perilla) avisar(`${quien}: orden=perilla necesita motor/interaccion.js`);
    else M.perilla.escuchar(fig, (val, d) => {
      const bs = [...d.perilla.querySelectorAll('button[data-valor]')].map(e => e.dataset.valor);
      const l = (bs.length ? bs : String(d.perilla.dataset.valores || '').trim().split(/[;\s]+/)).map(ordenDeTexto);
      if (!l.length || l.some(t => !t || t === 'perilla')) { avisar(`${quien}: los valores de su perilla deben ser órdenes (original, desc o asc)`); return; }
      per.hay = true; per.pos = d.posicion; per.modos = l;
      if (st && st.orden === 'perilla') {
        const q = puestos(st);
        barras.forEach(b => ponerPuesto(b, q[b.id]));
        if (d.final) fig.dispatchEvent(new CustomEvent('barras:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) }));
      }
    });
  }
  return x;
}));

/* ======================= P2. barras que se apilan y giran ======================= */
/* barrasFlex (17 dic 2026; Clase 6 de Estadística PUJ 2027-1: la barra del todo, las barras apiladas al 100 % y la
   gráfica que gira). Es la figure.barras cuando lleva apilar= u orientacion= como estado (o data-apilar, o
   data-orientacion="perilla"); sin esas opciones, figure.barras es la de siempre. Todo lo que se ve es una función del
   estado: geom() da el lugar de cada barra, su nombre, su cifra, su guía y los ejes en una de seis disposiciones
   (horizontal o vertical × no, si o 100) y cada cambio es una sola tween que mezcla la de antes con la nueva, así las
   mismas barras viajan (TRANSFORMAR), crecen (ESCALAR) y se reordenan (ORDENAR), y el estado se reconstruye igual al ir
   que al volver. Apiladas, cada panel es una sola barra (extremo con extremo); con 100, todas del mismo largo (data-todo,
   100 por defecto; 1 para proporciones) y la cifra dentro del trozo si cabe. Cada categoría conserva su tono. */
function barrasFlex(fig, c) {
  const { op, quien, paneles, barras, estados, lista, valoresDe, panelDe, B, orden0, unidad, decDe, conMiles, sinCifra, eje, todosV, apilarDe, orientDe, PALABRAS } = c;
  const ap0 = op('apilar') != null ? apilarDe(op('apilar')) : 'no', or0 = orientDe(op('orientacion'));
  if (orden0 === 'perilla' || estados.some(e => e.orden === 'perilla')) avisar(`${quien}: orden=perilla no va con apilar= ni con orientacion= como estado (quedan en su orden)`);
  if (op('referencia') != null || estados.some(e => e.med || e.titulo) || barras.some(b => b.detalle)) avisar(`${quien}: con apilar= u orientacion= no hay referencia, media=, titulo= ni detalles`);
  const APS = new Set([ap0, ...estados.map(e => e.apilar).filter(Boolean)]);
  const ORS = new Set([or0, ...estados.map(e => e.orient).filter(Boolean)]);
  if (ORS.has('perilla')) { ORS.delete('perilla'); ORS.add('h'); ORS.add('v'); }
  const LAY = []; ORS.forEach(o => APS.forEach(a => LAY.push(o + '-' + a)));
  const apilado = [...APS].some(a => a !== 'no');

  /* ---------- escalas: EV (los valores y, apiladas, sus sumas) y EC (el todo) ---------- */
  const todo = num(op('todo'), 100), unidadTodo = op('unidadTodo') != null ? String(op('unidadTodo')) : (todo === 100 ? ' %' : '');
  const decTodo = Math.max(0, Math.round(num(op('decimalesTodo'), todo >= 10 ? 1 : 2)));
  const pos = v => Number.isFinite(v) ? Math.max(0, v) : 0;
  let sumaMax = 0;
  paneles.forEach(p => { sumaMax = Math.max(sumaMax, p.barras.reduce((a, b) => a + pos(B[b.id]), 0)); });
  estados.forEach(e => { for (const k in (e.valores || {})) sumaMax = Math.max(sumaMax, e.valores[k].reduce((a, v) => a + pos(v), 0)); });
  const escalaDe = (lo, hi, fijo, n, marcasOp) => {
    const m = marcas(lo, hi, n);
    if (!fijo) { lo = Math.min(lo, m.ini); hi = m.fin; }
    if (!(hi > lo)) hi = lo + 1;
    const ticks = marcasOp != null ? conDecimales(marcasOp).filter(t => t.v >= lo - 1e-9 && t.v <= hi + 1e-9)
      : m.lista.filter(v => v >= lo - 1e-9 && v <= hi + 1e-9).map(v => ({ v, d: m.dec }));
    return { lo, hi, ticks };
  };
  const dom = numeros(op('dominio'));
  const EV = dom.length === 2 ? escalaDe(Math.min(...dom), Math.max(...dom), true, 6, op('marcas'))
    : escalaDe(Math.min(0, ...todosV), Math.max(1e-9, ...todosV, APS.has('si') ? sumaMax : 0), false, 6, op('marcas'));
  const EC = escalaDe(0, todo, true, 5, op('marcasTodo'));
  if (op('marcasTodo') == null) { const d = Math.max(0, ...EC.ticks.map(t => M.decimales(String(t.v)))); EC.ticks.forEach(t => { t.d = d; }); }
  const cifraV = (v, d) => Number.isFinite(v) ? conMiles(M.fmt(v, d)) + unidad : '';
  const cifraC = p => { if (!Number.isFinite(p)) return ''; const r = +p.toFixed(decTodo); return conMiles(M.fmt(r, todo >= 10 ? Math.min(decTodo, M.decimales(String(r))) : decTodo)) + unidadTodo; };
  const ejeTodo = op('ejeTodo') != null ? M.t(String(op('ejeTodo'))) : eje;

  /* ---------- medidas ---------- */
  const L_ = letraDe(), { T, X: DL, S: SANS, MO: MONO } = L_, MG = 8, FNB = SANS(28), FC = MONO(28), FNUM = MONO(26), FT = SANS(30, 600);
  barras.forEach(b => { b.wN = b.nombre ? ancho(sinTags(M.t(b.nombre)), FNB) : 0; });
  paneles.forEach(p => { p.wT = p.titulo ? ancho(sinTags(M.t(p.titulo)), FT) : 0; });
  const wNom = Math.max(0, ...barras.map(b => b.wN)), wTit = Math.max(0, ...paneles.map(p => p.wT));
  const wCif = sinCifra ? 0 : Math.max(ancho(cifraV(EV.hi, decDe(EV.hi)), FC), ...todosV.map(v => ancho(cifraV(v, decDe(v)), FC)), APS.has('100') ? ancho(cifraC(todo * .999), FC) : 0);
  const fmtT = t => conMiles(M.fmt(t.v, t.d));
  const wTick = E => Math.max(0, ...E.ticks.map(t => ancho(fmtT(t), FNUM)));
  const nP = paneles.length, nB = Math.max(...paneles.map(p => p.barras.length));
  const multi = nP > 1 && paneles.some(p => p.titulo), hayNom = barras.some(b => b.nombre);
  /* horizontal: las barras sueltas (no) en filas; apiladas (st), una fila por panel con los nombres arriba, en dos renglones */
  const Wd = num(op('ancho'), 1000), gH = num(op('grosor'), 40), pasoH = Math.max(gH + 14, 44, L_.p ? T(28) * 1.3 : 0), gT = num(op('grosorTodo'), 64), pasoT = gT + 34;
  /* con data-leyenda y sin apilar=no en ningún estado, los nombres no van junto a las barras: no ocupan ancho (18 dic) */
  const wNomL = si(op('leyenda'), false) && apilado && !APS.has('no') ? 0 : wNom;
  const xH = MG + Math.ceil(Math.max(wNomL, apilado ? wTit : 0)) + 18;
  /* data-leyenda="si" (18 dic 2026; cosecha de la Clase 6 de Estadística PUJ 2027-1): apiladas, la leyenda (un cuadrito del
     tono de cada categoría y su nombre, en el orden de los tramos) va en la franja de arriba, desde el inicio de las barras,
     en filas de 36 px; los nombres y sus guías ya no se dibujan sobre las barras. Sin apilar, la leyenda no se ve. */
  const pideLey = si(op('leyenda'), false), conLey = pideLey && apilado, FL = SANS(26), leyCats = [], LF = 36 + DL(26);
  if (pideLey && !apilado) avisar(`${quien}: data-leyenda va con apilar=si o 100 (sin apilar, los nombres van junto a cada barra)`);
  let topeH = hayNom ? 84 + DL(28) : 0, legV = 0;
  if (conLey) {
    barras.forEach(b => {
      let c = leyCats.find(q => q.k === b.k);
      if (!c) leyCats.push(c = { k: b.k, cls: b.cls, tono: b.tono, nombre: '', bs: [] });
      if (!c.nombre && b.nombre) c.nombre = M.t(b.nombre);
      c.bs.push(b);
    });
    leyCats.forEach(c => { if (!c.nombre) { avisar(`${quien}: la categoría «${c.k}» no tiene nombre para la leyenda`); c.nombre = c.k; } c.w = 32 + ancho(sinTags(c.nombre), FL); });
    let xx = xH, fila = 0;
    leyCats.forEach(c => { if (xx > xH && xx + c.w > xH + Wd + 12) { xx = xH; fila++; } c.x = xx; c.y = MG + 20 + DL(26) / 2 + fila * LF; xx += c.w + 24; });
    const legH = (fila + 1) * LF + 12;
    topeH = Math.max(84, legH); legV = ORS.has('v') ? legH : 0;
  }
  const HN = { yb: {}, yt: {} }, HS = { yc: {}, filas: [MG + 56, MG + 20 + DL(28) / 2] };
  { let y = MG; paneles.forEach(p => { if (multi) { HN.yt[p.k] = y + 18 + DL(30) / 2; y += 48 + DL(30); } HN.yb[p.k] = y; y += p.barras.length * pasoH + 28; }); HN.yEje = y - 28 + 4; }
  { let y = MG + topeH; paneles.forEach(p => { HS.yc[p.k] = y + gT / 2; y += pasoT; }); HS.yEje = y - pasoT + gT + 14; }
  const yNumH = 32 + DL(26) / 2, altoH = yEje => yEje + 32 + 18 + DL(26) + (eje ? 50 + DL(28) : 0) + MG;
  /* vertical: sueltas en columnas por panel; apiladas, una columna por panel con los nombres a la derecha */
  const Hd = num(op('alto'), 420), Wv = num(op('anchoVertical'), nB * 160), slot = Wv / nB, gV = num(op('grosorVertical'), Math.min(110, slot * .56));
  /* data-ancho-panel (22 dic): el ancho de cada columna apilada, para muchas categorías angostas (una por edad); la barra ocupa el 72 % */
  const wPan = num(op('anchoPanel'), 0), gTV = wPan ? num(op('grosorTodo'), wPan * .72) : Math.max(gT, wCif + 20, 96), slotP = wPan || Math.max(gTV + 80, wTit + 30);
  /* data-cifra-total="si" (22 dic): apiladas, la suma de cada barra en su extremo, también con data-sin-cifra */
  const conTot = si(op('cifraTotal'), false) && apilado, wTot = conTot ? ancho(cifraV(sumaMax, 0), SANS(28, 600)) + 14 : 0;
  const xV = MG + Math.ceil(Math.max(wTick(EV), APS.has('100') ? wTick(EC) : 0)) + 18;
  const yNomEjeV = MG + legV + 16 + DL(28) / 2, yTop = MG + legV + (eje ? 48 + DL(28) : 0) + 46 + DL(28), yBase = yTop + Hd;
  const VN = { x0: {}, yNom: yBase + 32 + DL(28) / 2, yTit: yBase + (hayNom ? 78 + DL(28) + DL(30) / 2 : 32 + DL(30) / 2) }, VS = { xc: {}, xLab: xV + 24 + nP * slotP + 30, yTit: yBase + 32 + DL(30) / 2 };
  paneles.forEach((p, i) => { VN.x0[p.k] = xV + i * (Wv + 48); VS.xc[p.k] = xV + 24 + (i + .5) * slotP; });
  const caja = { 'h-no': [xH + Wd + (wCif ? wCif + 14 : 0) + MG, altoH(HN.yEje)], 'h-si': [xH + Wd + 12 + wTot + MG, altoH(HS.yEje)],
    'v-no': [xV + nP * Wv + (nP - 1) * 48 + MG, (multi ? VN.yTit + DL(30) / 2 : VN.yNom + DL(28) / 2) + 20 + MG], 'v-si': [VS.xLab + wNomL + MG, VS.yTit + DL(30) / 2 + 20 + MG] };
  caja['h-100'] = caja['h-si']; caja['v-100'] = caja['v-si'];
  const W = Math.max(...LAY.map(l => caja[l][0])), H = Math.max(...LAY.map(l => caja[l][1]));
  const XH = (E, v) => xH + (Math.max(E.lo, Math.min(E.hi, v)) - E.lo) / (E.hi - E.lo) * Wd;
  const YV = (E, v) => yBase - (Math.max(E.lo, Math.min(E.hi, v)) - E.lo) / (E.hi - E.lo) * Hd;

  if (sonda) {                                          /* con la letra del estilo: los nombres en columna, las marcas de los ejes y la fila de nombres no se pisan */
    const junta = (E, F, sep) => E.ticks.some((t, i) => i && sep(E, E.ticks[i - 1], t) < F(t)), vNo = LAY.includes('v-no');
    const sueltos = barras.filter(b => paneles[0].barras.includes(b)).reduce((a, b) => a + b.wN + 18, 0);
    LAY.forEach(l => { const E = l.endsWith('100') ? EC : EV;
      if (l[0] === 'h' ? junta(E, t => ancho(fmtT(t), FNUM) + 10, (e, a, b) => XH(e, b.v) - XH(e, a.v)) : junta(E, () => T(26) * 1.05, (e, a, b) => YV(e, a.v) - YV(e, b.v))) falla(); });
    if ((vNo && (barras.some(b => b.wN > slot - 8) || wCif > slot - 4)) || (apilado && !conLey && ORS.has('h') && sueltos > W - 2 * MG)) falla();
    if (wPan && paneles.some((p, i) => p.wT && paneles.slice(i + 1, i + 6).some((q, j) => q.wT && (p.wT + q.wT) / 2 + 8 > (j + 1) * slotP))) falla();   /* los títulos angostos no se pisan */
  }

  /* ---------- el SVG: un eje por disposición (se funden entre sí), los marcos del todo y las barras ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-barras');
  svg.classList.add('flex');
  L_.poner(svg);
  const raiz = M.svg('g', { class: 'd-raiz' }, svg), rejilla = si(op('rejilla'), true);
  const AX = {};
  LAY.forEach(l => {
    const g = M.svg('g', { class: 'eje-barras eje-' + l }, raiz), E = l.endsWith('100') ? EC : EV, nom = l.endsWith('100') ? ejeTodo : eje;
    AX[l] = g;
    if (l[0] === 'h') {
      const yE = l === 'h-no' ? HN.yEje : HS.yEje, yA = (l === 'h-no' ? Math.min(...Object.values(HN.yb)) : MG + topeH) - 8;
      E.ticks.forEach(t => {
        const xx = XH(E, t.v);
        if (rejilla && Math.abs(t.v) > 1e-9) M.svg('line', { class: 'rejilla', x1: r1(xx), y1: r1(yA), x2: r1(xx), y2: r1(yE) }, g);
        M.svg('line', { class: 'marca-eje', x1: r1(xx), y1: r1(yE), x2: r1(xx), y2: r1(yE + 10) }, g);
        texto(g, xx, yE + yNumH, fmtT(t), 'numero');
      });
      M.svg('line', { class: 'eje', x1: r1(xH), y1: r1(yE), x2: r1(xH + Wd), y2: r1(yE) }, g);
      M.svg('line', { class: 'base-barras', x1: r1(XH(E, 0)), y1: r1(yA + 2), x2: r1(XH(E, 0)), y2: r1(yE) }, g);
      if (nom) ricoSVG(texto(g, xH + Wd / 2, yE + 76 + DL(26) + DL(28) / 2, '', 'nombre-eje'), nom);
    } else {
      const xFin = l === 'v-no' ? xV + nP * Wv + (nP - 1) * 48 : VS.xLab - 30;
      E.ticks.forEach(t => {
        const yy = YV(E, t.v);
        if (rejilla && Math.abs(t.v) > 1e-9) M.svg('line', { class: 'rejilla', x1: r1(xV), y1: r1(yy), x2: r1(xFin), y2: r1(yy) }, g);
        M.svg('line', { class: 'marca-eje', x1: r1(xV - 10), y1: r1(yy), x2: r1(xV), y2: r1(yy) }, g);
        texto(g, xV - 16, yy, fmtT(t), 'numero fin');
      });
      M.svg('line', { class: 'eje', x1: r1(xV), y1: r1(yTop - 8), x2: r1(xV), y2: r1(yBase) }, g);
      M.svg('line', { class: 'base-barras', x1: r1(xV), y1: r1(YV(E, 0)), x2: r1(xFin), y2: r1(YV(E, 0)) }, g);
      if (nom) ricoSVG(texto(g, MG, yNomEjeV, '', 'nombre-eje inicio'), nom);
    }
  });
  const gMarcos = M.svg('g', { class: 'marcos-todo' }, raiz);
  paneles.forEach(p => {
    p.marco = M.svg('rect', { class: 'marco-todo' }, gMarcos);
    p.g = M.svg('g', { class: `panel p-${p.cls} tono-${p.tono}` }, raiz);
    p.tT = texto(p.g, 0, 0, '', 'titulo-panel');
    if (p.titulo) ricoSVG(p.tT, M.t(p.titulo));
    p.tS = conTot ? texto(p.g, 0, 0, '', 'cifra-total') : null;
    p.barras.forEach(b => {
      b.g = M.svg('g', { class: `barra b-${b.cls} tono-${b.tono}` }, p.g);
      b.rect = M.svg('rect', { class: 'barra' }, b.g);
      b.guia = M.svg('line', { class: 'guia-barra' }, b.g);
      b.tN = b.nombre ? texto(b.g, 0, 0, '', 'nombre-barra') : null;
      if (b.tN) ricoSVG(b.tN, M.t(b.nombre));
      b.tC = texto(b.g, 0, 0, '', 'cifra-barra');
      b.pal = { nombres: b.tN, detalles: null, cifras: b.tC };
    });
  });

  /* la leyenda (data-leyenda): fija en su lugar; cada categoría se ve si alguna de sus barras se ve, y se atenúa con ellas */
  if (conLey) {
    const gLey = M.svg('g', { class: 'leyenda-barras' }, raiz);
    leyCats.forEach(c => {
      c.g = M.svg('g', { class: `ley-item b-${c.cls} tono-${c.tono}` }, gLey);
      M.svg('rect', { class: 'ley-cuadro', x: r1(c.x), y: r1(c.y - 11), width: 22, height: 22, rx: 4 }, c.g);
      ricoSVG(texto(c.g, c.x + 32, c.y, '', 'ley-nombre inicio'), c.nombre);
    });
  }

  /* ---------- estados ---------- */
  const clon = s => JSON.parse(JSON.stringify(s));
  const ordenOk = t => t === 'perilla' ? 'original' : t;
  const entran = new Set(estados.flatMap(e => e.entra || []));
  const base0 = () => ({ or: or0, ap: ap0, orden: ordenOk(orden0), ver: true, eje: true, v: clon(B), foco: [], aten: [], res: [] });
  const inicialDe = () => Object.assign(base0(), { vis: Object.fromEntries(barras.map(b => [b.id, !entran.has('b:' + b.id)])), foco: lista(op('foco')), aten: lista(op('atenuar')) });
  const llanoDe = () => Object.assign(base0(), { vis: Object.fromEntries(barras.map(b => [b.id, false])), eje: false });
  const siguiente = (s0, e) => {
    const s = clon(s0);
    (e.entra || []).forEach(id => { if (id.startsWith('b:')) s.vis[id.slice(2)] = true; });
    (e.sale || []).forEach(id => { if (id.startsWith('b:')) s.vis[id.slice(2)] = false; });
    if (e.valores) for (const pk in e.valores) { const p = panelDe(pk); if (p) e.valores[pk].forEach((v, j) => { if (p.barras[j]) s.v[p.barras[j].id] = v; }); }
    if (e.foco) s.foco = e.foco;
    if (e.resalta) s.res = e.resalta;
    if (e.puntos != null) s.pts = e.puntos;
    if (e.aten) s.aten = e.aten;
    if (e.ver != null) s.ver = e.ver;
    if (e.orden) s.orden = ordenOk(e.orden);
    if (e.apilar) s.ap = e.apilar;
    if (e.orient) s.or = e.orient;
    return s;
  };

  /* ---------- la geometría de un estado ---------- */
  const ordDe = s => {
    const o = {};
    paneles.forEach(p => {
      const l = [...p.barras];
      if (s.orden === 'desc' || s.orden === 'asc') l.sort((a, b) => {
        const va = s.v[a.id], vb = s.v[b.id], fa = Number.isFinite(va), fb = Number.isFinite(vb);
        if (!fa || !fb) return fa === fb ? a.j - b.j : fa ? -1 : 1;
        return (s.orden === 'desc' ? vb - va : va - vb) || a.j - b.j;
      });
      l.forEach((b, k) => { o[b.id] = k; });
    });
    return o;
  };
  const atenDe = s => {
    const F = new Set(s.foco), A_ = new Set(s.aten), hay = F.size > 0, n = ATEN_D();
    const at = (...ks) => (hay ? !ks.some(k => F.has(k)) : ks.some(k => A_.has(k))) ? n : 1, o = { b: {}, p: {} };
    barras.forEach(b => { const k = 'b:' + b.id, w = g => `w:${b.id}:${g}`; o.b[b.id] = { r: at(k), n: at(k, w('nombres')), c: at(k, w('cifras')) }; });
    paneles.forEach(p => { o.p[p.k] = at('p:' + p.k); });
    return o;
  };
  const valsDe = s => Object.fromEntries(barras.map(b => [b.id, { v: pos(s.v[b.id]), vis: s.vis[b.id] ? 1 : 0, ok: Number.isFinite(s.v[b.id]) ? 1 : 0 }]));
  const mezV = (A, C, t) => { const o = {}; for (const k in A) o[k] = { v: lerp(A[k].v, C[k].v, t), vis: lerp(A[k].vis, C[k].vis, t), ok: t < .5 ? A[k].ok : C[k].ok }; return o; };
  /* los nombres de las apiladas, en una fila (horizontal) o una columna (vertical), separados sin cambiar su orden */
  const repartir = (it, gap, lo, hi) => {
    const n = it.length, x = it.map(i => i.c), d = i => (it[i - 1].w + it[i].w) / 2 + gap;
    if (!n) return x;
    for (let i = 1; i < n; i++) x[i] = Math.max(x[i], x[i - 1] + d(i));
    x[n - 1] = Math.min(x[n - 1], hi - it[n - 1].w / 2);
    for (let i = n - 2; i >= 0; i--) x[i] = Math.min(x[i], x[i + 1] - d(i + 1));
    x[0] = Math.max(x[0], lo + it[0].w / 2);
    for (let i = 1; i < n; i++) x[i] = Math.max(x[i], x[i - 1] + d(i));
    return x;
  };
  const geomL = (lay, s, V) => {
    const [o, a] = lay.split('-'), E = a === '100' ? EC : EV, ord = ordDe(s), A = atenDe(s), Vs = valsDe(s);
    const G = { b: {}, p: {}, ax: {}, ley: {}, raiz: s.ver ? 1 : 0 };
    LAY.forEach(l => { G.ax[l] = l === lay && s.eje ? 1 : 0; });
    leyCats.forEach(c => { G.ley[c.k] = a === 'no' ? 0 : Math.max(0, ...c.bs.map(b => V[b.id].vis * A.b[b.id].n)); });
    paneles.forEach(p => {
      const enOrden = [...p.barras].sort((x1, x2) => ord[x1.id] - ord[x2.id]);
      const suma = VV => p.barras.reduce((acc, b) => acc + VV[b.id].v, 0), tot = suma(V), totS = suma(Vs);
      const esc = (VV, t, b) => { const val = VV[b.id].vis * VV[b.id].v; return a === '100' ? (t > 0 ? val / t * todo : 0) : val; };
      const seg = {}, segS = {};
      let u = 0, uS = 0;
      enOrden.forEach(b => { const w = esc(V, tot, b), wS = esc(Vs, totS, b); seg[b.id] = [u, u + w]; segS[b.id] = [uS, uS + wS]; if (a !== 'no') { u += w; uS += wS; } });
      /* los nombres: los del primer panel arriba (horizontal) o los del último a la derecha (vertical) */
      const lab = {};
      if (a !== 'no' && !conLey && (o === 'h' ? p.i === 0 : p.i === nP - 1)) {
        const it = enOrden.filter(b => b.tN && Vs[b.id].vis && segS[b.id][1] - segS[b.id][0] > 0)
          .map(b => ({ b, c: o === 'h' ? XH(E, (segS[b.id][0] + segS[b.id][1]) / 2) : YV(E, (segS[b.id][0] + segS[b.id][1]) / 2), w: o === 'h' ? b.wN : 34 + DL(28) }));
        if (o === 'v') it.reverse();
        const xs = o === 'h' ? repartir(it, 18, MG, W - MG) : repartir(it, 2, yTop - 30, yBase + 30);
        it.forEach((q, i) => { lab[q.b.id] = xs[i]; });
      }
      const pt = A.p[p.k], fin = a === '100' ? todo : conTot ? p.barras.reduce((q, b) => q + V[b.id].vis * V[b.id].v, 0) : tot;   /* con el total, el marco va en lo que se ve */
      if (o === 'h') {
        if (a === 'no') G.p[p.k] = { t: [MG + p.wT / 2, HN.yt[p.k] ?? 0, multi ? pt : 0], m: [XH(E, 0), HN.yb[p.k], 0, 0, 0] };
        else { const yc = HS.yc[p.k]; G.p[p.k] = { t: [xH - 16 - p.wT / 2, yc, p.titulo ? pt : 0], m: [XH(E, 0), yc - gT / 2, XH(E, fin) - XH(E, 0), gT, 1] }; }
      } else {
        if (a === 'no') G.p[p.k] = { t: [VN.x0[p.k] + Wv / 2, VN.yTit, multi ? pt : 0], m: [VN.x0[p.k], yBase, 0, 0, 0] };
        else { const xc = VS.xc[p.k], yt = YV(E, fin); G.p[p.k] = { t: [xc, VS.yTit, p.titulo ? pt : 0], m: [xc - gTV / 2, yt, gTV, yBase - yt, 1] }; }
      }
      if (conTot) {
        const vt = p.barras.reduce((q, b) => q + V[b.id].vis * V[b.id].v, 0), t = cifraV(vt, Math.max(0, ...p.barras.map(b => decDe(pos(s.v[b.id]))))), op_ = a === 'si' ? Math.max(0, ...p.barras.map(b => V[b.id].v > 0 ? V[b.id].vis * A.b[b.id].c : 0)) : 0;
        G.p[p.k].s = o === 'h' ? [XH(E, vt) + 12 + ancho(t, SANS(28, 600)) / 2, HS.yc[p.k], op_] : [VS.xc[p.k], YV(E, vt) - 18 - DL(28) / 2, op_]; G.p[p.k].st = t;
      }
      p.barras.forEach(b => {
        const vb = V[b.id], at_ = A.b[b.id], [u0, u1] = seg[b.id], vis = vb.vis, k = ord[b.id];
        const ct = !vb.ok || sinCifra ? '' : a === '100' ? cifraC(u1 - u0) : cifraV(vis * vb.v, decDe(Number.isFinite(s.v[b.id]) ? s.v[b.id] : 0));
        const wc = ct ? ancho(ct, FC) : 0, g = { ct, dentro: a !== 'no' }, conC = ct ? 1 : 0;
        if (o === 'h') {
          const xa = XH(E, u0), xb = XH(E, u1), xm = (xa + xb) / 2;
          if (a === 'no') {
            const yc = HN.yb[p.k] + k * pasoH + pasoH / 2;
            Object.assign(g, { r: [xa, yc - gH / 2, xb - xa, gH, at_.r], n: [xH - 16 - b.wN / 2, yc, vis * at_.n], c: [xb + 12 + wc / 2, yc, vis * at_.c * conC], l: [xa, yc, xa, yc, 0] });
          } else {
            const yc = HS.yc[p.k], y0 = yc - gT / 2, cabe = wc + 16 <= xb - xa ? 1 : 0, lx = lab[b.id];
            Object.assign(g, { r: [xa, y0, xb - xa, gT, at_.r], c: [xm, yc, vis * at_.c * conC * cabe] });
            if (lx != null) Object.assign(g, { n: [lx, HS.filas[1], vis * at_.n], l: [lx, HS.filas[1] + 18 + DL(28) / 2, xm, y0 - 4, xb - xa > 1 ? vis * at_.n : 0] });
            else Object.assign(g, { n: [xm, y0 - 34, 0], l: [xm, y0 - 4, xm, y0 - 4, 0] });
          }
        } else {
          const ya = YV(E, u0), yb = YV(E, u1), ym = (ya + yb) / 2;
          if (a === 'no') {
            const xc = VN.x0[p.k] + (k + .5) * slot;
            Object.assign(g, { r: [xc - gV / 2, yb, gV, ya - yb, at_.r], n: [xc, VN.yNom, vis * at_.n], c: [xc, yb - 22 - DL(28) / 2, vis * at_.c * conC], l: [xc, ya, xc, ya, 0] });
          } else {
            const xc = VS.xc[p.k], cabe = ya - yb >= 34 + DL(28) && wc + 10 <= gTV ? 1 : 0, ly = lab[b.id];
            Object.assign(g, { r: [xc - gTV / 2, yb, gTV, ya - yb, at_.r], c: [xc, ym, vis * at_.c * conC * cabe] });
            if (ly != null) Object.assign(g, { n: [VS.xLab + b.wN / 2, ly, vis * at_.n], l: [xc + gTV / 2 + 4, ym, VS.xLab - 8, ly, ya - yb > 1 ? vis * at_.n : 0] });
            else Object.assign(g, { n: [xc, ym, 0], l: [xc, ym, xc, ym, 0] });
          }
        }
        if (!b.tN) g.n = [0, 0, 0];
        G.b[b.id] = g;
      });
    });
    return G;
  };
  const mezA = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
  const mezclar = (A, C, t) => {
    if (t <= 0) return A;
    if (t >= 1) return C;
    const G = { b: {}, p: {}, ax: {}, ley: {}, raiz: lerp(A.raiz, C.raiz, t) };
    for (const k in A.ley) G.ley[k] = lerp(A.ley[k], C.ley[k], t);
    for (const k in A.b) { const a = A.b[k], c = C.b[k]; G.b[k] = { r: mezA(a.r, c.r, t), n: mezA(a.n, c.n, t), c: mezA(a.c, c.c, t), l: mezA(a.l, c.l, t), ct: t < .5 ? a.ct : c.ct, dentro: t < .5 ? a.dentro : c.dentro }; }
    for (const k in A.p) G.p[k] = { t: mezA(A.p[k].t, C.p[k].t, t), m: mezA(A.p[k].m, C.p[k].m, t), s: conTot && mezA(A.p[k].s, C.p[k].s, t), st: C.p[k].st };
    for (const k in A.ax) G.ax[k] = lerp(A.ax[k], C.ax[k], t);
    return G;
  };
  /* orientacion=perilla: entre dos posiciones del selector, la mezcla de las dos disposiciones */
  const per = { hay: false, pos: 0, modos: null };
  const geomS = (s, V) => {
    if (s.or !== 'perilla') return geomL(s.or + '-' + s.ap, s, V);
    const modos = per.hay && per.modos ? per.modos : ['h'], n = modos.length, q = Math.max(0, Math.min(n - 1, per.pos)), i = Math.floor(q), t = q - i;
    const A = geomL(modos[i] + '-' + s.ap, s, V);
    return t < 1e-6 || i + 1 >= n ? A : mezclar(A, geomL(modos[i + 1] + '-' + s.ap, s, V), t);
  };

  /* ---------- pintar ---------- */
  const pon = (el, k, v) => el.setAttribute(k, r1(v));
  const opa = (el, v) => { el.style.opacity = String(Math.round(v * 1000) / 1000); };
  const pintar = G => {
    opa(raiz, G.raiz);
    raiz.classList.toggle('apilada', !!G.b[barras[0].id].dentro);
    for (const l in AX) opa(AX[l], G.ax[l]);
    leyCats.forEach(c => opa(c.g, G.ley[c.k] ?? 0));
    barras.forEach(b => {
      const g = G.b[b.id];
      pon(b.rect, 'x', g.r[0]); pon(b.rect, 'y', g.r[1]); pon(b.rect, 'width', Math.max(0, g.r[2])); pon(b.rect, 'height', Math.max(0, g.r[3])); opa(b.rect, g.r[4]);
      if (b.tN) { pon(b.tN, 'x', g.n[0]); pon(b.tN, 'y', g.n[1]); opa(b.tN, g.n[2]); }
      pon(b.tC, 'x', g.c[0]); pon(b.tC, 'y', g.c[1]); opa(b.tC, g.c[2]);
      if (b.tC.textContent !== g.ct) b.tC.textContent = g.ct;
      b.tC.classList.toggle('dentro', g.dentro);
      ['x1', 'y1', 'x2', 'y2'].forEach((k, i) => pon(b.guia, k, g.l[i])); opa(b.guia, g.l[4]);
    });
    paneles.forEach(p => {
      const q = G.p[p.k];
      pon(p.tT, 'x', q.t[0]); pon(p.tT, 'y', q.t[1]); opa(p.tT, q.t[2]);
      if (p.tS) { pon(p.tS, 'x', q.s[0]); pon(p.tS, 'y', q.s[1]); opa(p.tS, q.s[2]); if (p.tS.textContent !== q.st) p.tS.textContent = q.st; }
      ['x', 'y', 'width', 'height'].forEach((k, i) => pon(p.marco, k, i > 1 ? Math.max(0, q.m[i]) : q.m[i])); opa(p.marco, q.m[4]);
    });
  };
  let st = null;
  const pone = (el, cls, on) => el.classList.toggle(cls, on);
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const V0 = valsDe(s0), V1 = valsDe(s1);
    moverDatos(tl, at, { t: 0 }, { t: 1 }, o => { const V = mezV(V0, V1, o.t); pintar(mezclar(geomS(s0, V), geomS(s1, V), o.t)); }, .9);
    barras.forEach(b => { const z = s1.res.includes(b.id); if (z !== s0.res.includes(b.id)) tl.call(pone, [b.g, 'resaltada', z], at + .1); });
    const F = new Set(s1.foco), F0 = new Set(s0.foco);
    barras.forEach(b => PALABRAS.forEach(g => { const el = b.pal[g]; if (el && F0.has(`w:${b.id}:${g}`) !== F.has(`w:${b.id}:${g}`)) tl.call(pone, [el, 'en-foco', F.has(`w:${b.id}:${g}`)], at + .1); }));
    tl.call(() => fig.dispatchEvent(new CustomEvent('barras:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) })), null, at + .9);
  };
  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = llanoDe();
      pintar(geomS(st, valsDe(st)));
      barras.forEach(b => b.g.classList.remove('resaltada'));
      barras.forEach(b => [b.tN, b.tC].forEach(e => e && e.classList.remove('en-foco')));
    },
    /* el eje y las barras del estado inicial entran juntos (crecen desde 0) */
    entrada(tl, at) { _ir(inicialDe(), tl, at); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? c.normal(cambios(e)) : c.normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    valores(v, tl, at) {
      const V = valoresDe(v);
      if (tl) { _ir(siguiente(st, { valores: V }), tl, at || 0); return; }
      for (const pk in V) { const p = panelDe(pk); if (p) V[pk].forEach((val, j) => { if (p.barras[j]) B[p.barras[j].id] = val; }); }
      if (!st) return;
      pararLibre(x);
      const t = gsap.timeline();
      _ir(siguiente(st, { valores: V }), t, 0);
      t.progress(1); t.kill();
    },
    calculo: () => {
      const s = st || inicialDe(), q = ordDe(s);
      const orient = s.or !== 'perilla' ? s.or : per.modos ? per.modos[Math.round(Math.max(0, Math.min(per.modos.length - 1, per.pos)))] : 'h';
      return { paneles: Object.fromEntries(paneles.map(p => [p.k, p.barras.map(b => s.v[b.id])])), visibles: barras.filter(b => s.vis[b.id]).map(b => b.id),
        orden: s.orden, apilar: s.ap, orientacion: orient === 'v' ? 'vertical' : 'horizontal',
        puestos: Object.fromEntries(paneles.map(p => [p.k, [...p.barras].sort((a, b) => q[a.id] - q[b.id]).map(b => b.k)])),
        porcentajes: Object.fromEntries(paneles.map(p => { const t = p.barras.reduce((a, b) => a + pos(s.v[b.id]), 0); return [p.k, p.barras.map(b => t > 0 ? +(pos(s.v[b.id]) / t * todo).toFixed(4) : null)]; })) };
    }
  });
  /* orientacion=perilla: el selector (botones con data-valor="horizontal" y "vertical") gira las barras */
  if (or0 === 'perilla' || estados.some(e => e.orient === 'perilla')) {
    if (!M.perilla) avisar(`${quien}: orientacion=perilla necesita motor/interaccion.js`);
    else M.perilla.escuchar(fig, (val, d) => {
      const bs = [...d.perilla.querySelectorAll('button[data-valor]')].map(e => e.dataset.valor);
      const l = (bs.length ? bs : String(d.perilla.dataset.valores || '').trim().split(/[;\s]+/)).filter(Boolean).map(orientDe);
      if (!l.length || l.some(t => t === 'perilla')) { avisar(`${quien}: los valores de su perilla deben ser horizontal y vertical`); return; }
      per.hay = true; per.pos = d.posicion; per.modos = l;
      if (st && st.or === 'perilla') {
        pintar(geomS(st, valsDe(st)));
        if (d.final) fig.dispatchEvent(new CustomEvent('barras:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) }));
      }
    });
  }
  return x;
}
/* ======================= P3. la base en bruto ======================= */
/* figure.base-bruto (22 dic 2026; Clase 7 de Estadística PUJ 2027-1; segunda vez: nació local en la Clase 6, .ap-base). La base
   de datos antes de resumirla: una fila por persona, que entra en cascada, y al final «… 78 filas». data-filas (lista de
   listas), data-columnas («Persona | Delito | Meses» o una lista), data-total, data-cuantas (8), data-rotulo-filas («filas»),
   data-anchos («20 45 35», en %). Estado: columna=<nombre o número>|no (SEÑALAR: la columna en el principal, con su recuadro,
   y lo demás atenuado). Va en HTML, con la letra de .tabla y línea entre filas. */
M.componente('figure.base-bruto', fig => {
  const op = opciones(fig), quien = quienEs('base-bruto', fig), F = leer(op('filas')), cols = listaBarra(op('columnas'));
  if (!Array.isArray(F) || !F.length || !Array.isArray(F[0]) || !cols.length) { avisar(`${quien}: faltan data-filas (una lista por persona) y data-columnas`); return null; }
  const filas = F.slice(0, Math.max(1, num(op('cuantas'), 8))), total = num(op('total'), F.length), anchos = numeros(op('anchos')), nC = cols.length;
  const cel = v => typeof v === 'number' ? M.fmt(v, M.decimales(String(v))) : M.t(String(v ?? '')), esNum = cols.map((_, j) => F.every(f => typeof f[j] === 'number'));
  const el = (t, padre, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.innerHTML = txt; padre.append(e); return e; };
  const tabla = document.createElement('table'); tabla.className = 'tabla';
  fig.insertBefore(tabla, [...fig.children].find(c => c.matches('figcaption')) || null);
  const clase = j => `c-${j + 1}` + (esNum[j] ? ' num' : '');
  const h = el('tr', el('thead', tabla)); cols.forEach((c, j) => { const t = el('th', h, clase(j), M.t(c)); if (anchos[j]) t.style.width = anchos[j] + '%'; });
  const cuerpo = el('tbody', tabla), trs = [h, ...filas.map(f => { const r = el('tr', cuerpo); cols.forEach((_, j) => el('td', r, clase(j), cel(f[j]))); return r; })];
  if (total > filas.length) { const r = el('tr', el('tfoot', tabla)); el('td', r, 'mas-filas', `… ${entero(total)} ${M.t(String(op('rotuloFilas') ?? 'filas'))}`).colSpan = nC; trs.push(r); }
  const colDe = v => { const t = String(v ?? '').trim(); if (/^(no|)$/i.test(t)) return 0; const j = /^\d+$/.test(t) ? +t : cols.findIndex(c => nombreClase(c) === nombreClase(t)) + 1; if (j < 1 || j > nC) { avisar(`${quien}: columna=«${t}» no está en la base`); return 0; } return j; };
  const estados = estadosDe(op).map(e => { for (const k in e) if (k !== 'columna') avisar(`${quien}: estado con «${k}» desconocido (columna)`); return { columna: colDe(e.columna) }; });
  let st = { columna: 0 };
  const x = { libre: null }, poner = c => { fig.classList.toggle('con-foco', c > 0); tabla.querySelectorAll('th, td').forEach(t => t.classList.toggle('en-foco', c > 0 && t.classList.contains('c-' + c))); };
  const _ir = (s1, tl, at) => { st = s1; tl.call(poner, [s1.columna], at + .05); };
  return Object.assign(x, {
    reset() { pararLibre(x); st = { columna: 0 }; poner(0); gsap.set(trs, { opacity: 0 }); },
    entrada(tl, at) { trs.forEach((r, i) => tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, at + i * .09)); _ir({ columna: colDe(op('columna')) }, tl, at + trs.length * .09); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(Object.assign({}, st, e), tl, at)),
    aplicar(e, tl, at) { const c = typeof e === 'string' ? cambios(e) : e; correr(x, tl, at, (t, a) => _ir({ columna: colDe(c.columna) }, t, a)); },
    estado: () => Object.assign({}, st)
  });
});

/* ======================= Q. escala de respuesta ======================= */
/* figure.escala (11 dic 2026; GAP A de la Clase 3 de Estadística PUJ 2027-1). La escala de respuesta de un instrumento,
   con su rótulo y sus extremos: verbal (casillas con su palabra y un tinte que sube), numérica (casillas de «de» a «a») y
   analógica visual (una línea de «mm» milímetros). Una marca por persona, con su tono, puesta por estado o arrastrada como
   una perilla con tutorial tácito; la casilla «Se registra» sigue a la marca. Todo lo que se ve es una función de los
   valores en vivo (pintar), así el estado se reconstruye igual al ir que al volver y el arrastre recalcula la cota, el
   tramo de la comparación y la resta. */
M.componente('figure.escala', conLetra(fig => {
  const op = base(fig, 'escala');
  if (!op) return null;
  const quien = quienEs('escala', fig);
  /* con data-filas: varias filas con las casillas en las mismas columnas y el perfil de cada persona (Q2, abajo) */
  if (op('filas') != null) return escalaFilas(fig, op, quien);
  const llano = s => sinTags(String(s ?? '')).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const catsOp = listaBarra(op('categorias')).filter(Boolean);
  const t0 = llano(op('tipo') ?? '');
  const tipo = /^(verb|categ|likert)/.test(t0) ? 'verbal' : /^num/.test(t0) ? 'numerica' : /^(anal|visual|linea)/.test(t0) ? 'analogica'
    : catsOp.length ? 'verbal' : op('mm') != null ? 'analogica' : (op('de') != null || op('a') != null) ? 'numerica' : null;
  if (!tipo) { avisar(`${quien}: falta data-tipo (verbal, numerica o analogica) o los datos de la escala (categorias; de y a; mm)`); return null; }
  if (tipo === 'verbal' && catsOp.length < 2) { avisar(`${quien}: una escala verbal pide dos categorías o más (data-categorias="No dolor | Dolor leve | …")`); return null; }
  const discreta = tipo !== 'analogica';
  const de = tipo === 'verbal' ? 0 : num(op('de'), 0);
  const hasta = tipo === 'verbal' ? catsOp.length - 1 : num(tipo === 'analogica' ? (op('mm') ?? op('a')) : op('a'), tipo === 'analogica' ? 100 : 10);
  if (!(hasta > de)) { avisar(`${quien}: la escala va de ${de} a ${hasta}; el final debe ser mayor`); return null; }
  const salto = tipo === 'verbal' ? 1 : Math.abs(num(op('salto'), 1)) || 1;
  const dec = tipo === 'verbal' ? 0 : Math.max(0, Math.round(num(op('decimales'), M.decimales(String(op('salto') ?? '1')))));
  const unidad = tipo === 'verbal' ? '' : String(op('unidad') ?? (tipo === 'analogica' ? 'mm' : '')).trim();
  const unidadT = unidad ? ' ' + (unidad.length > 3 ? sinTags(M.t(unidad)) : unidad) : '';
  const nCas = discreta ? Math.round((hasta - de) / salto) + 1 : 0;
  if (discreta && nCas > 21) { avisar(`${quien}: ${nCas} casillas no caben; agrande data-salto o use una analógica`); return null; }
  const regs = listaBarra(op('registro')), clavesCat = (() => { let c = leer(op('claves')); if (typeof c === 'string') c = c.includes('|') ? c.split('|') : c.trim().split(/\s+/); return Array.isArray(c) ? c.map(s => String(s).trim()) : []; })();
  const cats = Array.from({ length: nCas }, (_, i) => tipo === 'verbal'
    ? { i, nombre: catsOp[i], reg: regs[i] || catsOp[i], k: nombreClase(clavesCat[i] || sinTags(regs[i] || catsOp[i])) }
    : { i, v: de + i * salto, k: String(i + 1) });
  const lim = v => Math.max(de, Math.min(hasta, v));
  const red = v => lim(+(de + Math.round((v - de) / salto) * salto).toFixed(6));
  const idx = v => (v - de) / salto;
  /* lo que se registra: la palabra, el número o «57 mm» */
  const textoDe = v => { v = red(v); return tipo === 'verbal' ? sinTags(M.t(cats[v].reg)) : M.fmt(v, dec) + unidadT; };
  const valorDe = t => {
    t = String(t ?? '').trim();
    if (tipo === 'verbal') {
      const l = llano(t), nc = nombreClase(t);
      let i = cats.findIndex(c => c.k === nc || llano(c.reg) === l || llano(c.nombre) === l);
      if (i < 0 && /^\d+$/.test(t)) i = +t - 1;
      return i >= 0 && i < nCas ? i : null;
    }
    const v = num(t, NaN);
    return Number.isFinite(v) ? red(v) : null;
  };

  /* ---------- las personas: «a b», «a=principal | b=secundario» o una lista de { clave, tono, <tipo>: valor } ---------- */
  const TONOS = ['principal', 'secundario', 'tinta'];
  const personas = (() => {
    let v = op('personas');
    v = v == null ? 'a' : leer(v);
    const l = Array.isArray(v) ? v : v && typeof v === 'object' ? [v] : String(v).split(/[\s|,]+/).filter(Boolean);
    return l.map((o, j) => {
      let k, tono, def = null;
      if (o && typeof o === 'object') { k = String(o.clave ?? o.k ?? j + 1); tono = o.tono; def = o[tipo] ?? o.valor ?? null; }
      else { const m = String(o).split('='); k = m[0].trim(); tono = m[1]; }
      tono = TONOS.includes(String(tono ?? '').trim()) ? String(tono).trim() : TONOS[Math.min(j, 2)];
      return { j, k, cls: nombreClase(k), tono, def, ultimo: -1 };
    });
  })();
  if (!personas.length) { avisar(`${quien}: data-personas está vacío`); return null; }
  const P = Object.fromEntries(personas.map(p => [p.k.toLowerCase(), p]));
  const persona = (t, callar) => { const p = P[String(t).toLowerCase().trim()]; if (!p && !callar) avisar(`${quien}: «${t}» no es una de sus personas (${personas.map(q => q.k).join(', ')})`); return p || null; };
  const listaP = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[oa]s?$/i.test(s)) return personas.map(p => p.k);
    return [...new Set(s.split(/[\s,]+/).filter(Boolean).map(t => persona(t)).filter(Boolean).map(p => p.k))];
  };
  /* «a:moderado b:leve», «a» (su valor de los datos), «moderado» (con una sola persona), «a:no» o «no» */
  const marcas = v => {
    const out = {}, s = String(v ?? '').trim();
    if (!s) return out;
    if (/^no$/i.test(s)) { personas.forEach(p => { out[p.k] = null; }); return out; }
    s.split(/[\s,]+/).filter(Boolean).forEach(tok => {
      const i = tok.indexOf(':');
      let p = persona(i < 0 ? tok : tok.slice(0, i), true), val = i < 0 ? null : tok.slice(i + 1);
      if (!p && i < 0 && personas.length === 1) { p = personas[0]; val = tok; }
      if (!p) { avisar(`${quien}: marca=«${tok}» va como «persona:valor» (${personas.map(q => q.k).join(', ')})`); return; }
      if (val == null) { if (p.def == null) { avisar(`${quien}: marca=«${tok}» no trae valor y la persona no tiene uno en sus datos`); return; } val = p.def; }
      if (/^no$/i.test(String(val).trim())) { out[p.k] = null; return; }
      const x = typeof val === 'number' ? red(val) : valorDe(val);
      if (x == null) avisar(`${quien}: marca=«${tok}»: «${val}» no es un valor de la escala`); else out[p.k] = x;
    });
    return out;
  };
  const par = (v, que) => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return null;
    const l = listaP(s);
    if (l.length !== 2) { avisar(`${quien}: ${que}=«${s}» pide dos personas (${que}=a b)`); return null; }
    return l;
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['marca', 'cota', 'comparar', 'resta', 'negar', 'atenuar', 'arrastrar', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (k === 'n') { o.n = e[k0]; continue; }
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'marca') o.m = marcas(v);
      else if (k === 'cota') o.cota = /^no$/i.test(v) || !v ? null : (persona(v) || { k: null }).k;
      else if (k === 'comparar') {
        if (tipo === 'verbal' && !/^no$/i.test(v)) avisar(`${quien}: en una escala verbal no hay cantidades que comparar; use resta=a b y negar=si`);
        else o.comp = par(v, 'comparar');
      }
      else if (k === 'resta') o.resta = par(v, 'resta');
      else if (k === 'negar') o.negar = si(v, true);
      else if (k === 'atenuar') { if (/^(no|resto|todo)$/i.test(v)) o.aten = v.toLowerCase(); else avisar(`${quien}: atenuar=«${v}» (no, resto o todo)`); }
      else if (k === 'arrastrar') o.arr = listaP(v);
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map((e, i) => Object.assign(normal(e), { n: i + 1 }));
  estados.forEach((e, i) => { if (e.m) for (const k in e.m) P[k.toLowerCase()].ultimo = i; });
  const clon = s => JSON.parse(JSON.stringify(s));
  const llanoS = { ver: true, n: 0, m: Object.fromEntries(personas.map(p => [p.k, null])), cota: null, comp: null, resta: null, negar: false, aten: 'no', arr: [] };
  const siguiente = (s0, e) => {
    const s = clon(s0);
    if (e.m) Object.assign(s.m, e.m);
    ['cota', 'comp', 'resta', 'negar', 'aten', 'arr', 'ver', 'n'].forEach(q => { if (e[q] !== undefined) s[q] = e[q]; });
    return s;
  };
  const inicial = (() => {
    const e = {};
    ['marca', 'cota', 'comparar', 'resta', 'negar', 'atenuar', 'arrastrar'].forEach(k => { if (op(k) != null) e[k] = op(k); });
    return Object.assign(siguiente(llanoS, normal(e)), { n: 0 });
  })();
  const todosS = [inicial, ...estados];
  const usaTramo = si(op('anotacion'), false) || todosS.some(e => e.cota || e.comp);
  const usaRotulo = si(op('anotacion'), false) || todosS.some(e => e.comp || e.resta);

  /* ---------- geometría: fija para la escala (el mismo dibujo en cada recorrido) ---------- */
  /* 22 dic 2026 (estilo «a los lados», fase 2): data-letra (el tamaño mínimo de toda su letra), data-disposicion="vertical"
     (una opción por renglón: la casilla y, a su derecha, la palabra) y data-numeros="si" en la verbal (el número dentro de la
     casilla, de 1 en adelante). Las tres están apagadas si no se piden */
  const L_ = letraDe(num(op('letra'), 0)), { T, X: DL, S: SANS, MO: MONO } = L_;
  const W = num(op('ancho'), 1400), MG = 8;
  const vert = /^vert/i.test(String(op('disposicion') ?? '').trim()) && (discreta || (avisar(`${quien}: disposicion=vertical va con una escala de casillas (verbal o numerica)`), false));
  const conNum = tipo === 'verbal' ? si(op('numeros'), false) : si(op('numeros'), true);
  const nombre = String(op('nombre') ?? '').trim();
  const conReg = si(op('registra'), true);
  const rotReg0 = String(op('rotuloRegistra') ?? 'Se registra').trim(), rotReg = /^no$/i.test(rotReg0) ? '' : rotReg0;
  const wReg = L_.p && conReg ? Math.ceil(Math.max(rotReg ? ancho(sinTags(M.t(rotReg)), SANS(26)) : 0, ...(tipo === 'verbal' ? cats.map(c => sinTags(M.t(c.reg))) : [M.fmt(hasta, dec) + unidadT]).map(t => ancho(t, MONO(30)) + 28))) : 0;
  const RW = conReg ? Math.max(num(op('anchoRegistra'), 250), wReg) : 0, RG = conReg ? 40 : 0;
  const LR = 40 + DL(30), nP = personas.length, hReg = Math.max(60, nP * LR + 20);
  const FE = SANS(28), LHE = 34 * T(28) / 28;
  const ext0 = listaBarra(op('extremos')), ext = vert ? [] : discreta && tipo === 'verbal' ? [] : listaBarra(op('extremos'));
  const maxExt = num(op('anchoExtremos'), 210);
  const extL = ext[0] ? renglonesSVG(ext[0], maxExt, FE) : [], extR = ext[1] ? renglonesSVG(ext[1], maxExt, FE) : [];
  const wExt = l => l.length ? Math.ceil(Math.max(...l.map(r => r.w))) + 22 : 0;
  const x0 = MG + wExt(extL), x1 = W - MG - RW - RG - wExt(extR);
  if (x1 - x0 < 240) falla();
  if (x1 - x0 < 240) avisar(`${quien}: la escala queda de ${Math.round(x1 - x0)} px; agrande data-ancho (${W})`);
  const cw = discreta ? (x1 - x0) / nCas : 0;
  const xa = x0 + 16, xb = x1 - 16;
  const X = v => discreta ? x0 + (idx(v) + .5) * cw : xa + (v - de) / (hasta - de) * (xb - xa);
  const S = 64, wNum = !discreta ? 0 : vert ? 84 : Math.min(84, cw - 10);
  if (tipo === 'numerica' && conNum && Math.max(...cats.map(c => ancho(M.fmt(c.v, dec), MONO(30)))) > wNum - 6) falla();
  /* vertical: la cota y la comparación van en una banda a la izquierda de las casillas; las palabras (o los extremos), a la derecha */
  const bandaV = vert && (si(op('anotacion'), false) || todosS.some(e => e.cota || e.comp)) ? 56 : 0;
  const wCas = tipo === 'verbal' ? S : wNum, xC = MG + 12 + bandaV + wCas / 2, xP = xC + wCas / 2 + 30;
  const conCifras = !discreta && si(op('cifras'), !conReg);
  const conLargo = !discreta && si(op('rotulosLargo'), true);
  let y = 4, yNom = 0;
  const lNom = nombre ? renglonesSVG(nombre, L_.p ? W - 2 * MG : Infinity, SANS(28, 600)) : [];
  if (nombre) { yNom = y + 18 + DL(28) / 2; y += 50 + DL(28) + (lNom.length - 1) * LHE; }
  const filasCifra = conCifras ? Math.min(2, nP) : 0, LC = 32 + DL(26);
  /* vertical: el renglón de cada opción, con el alto de la palabra más larga (data-alto-fila lo agranda) */
  const FV = SANS(28), textosV = !vert ? [] : tipo === 'verbal' ? cats.map(c => c.nombre) : cats.map((c, i) => i === 0 ? ext0[0] || '' : i === nCas - 1 ? ext0[1] || '' : '');
  const palV = textosV.map(t => t ? renglonesSVG(t, x1 - xP, FV) : []);
  if (palV.some(l => l.some(r => r.w > x1 - xP + 1))) falla();
  const fh = vert ? Math.max(num(op('altoFila'), S + 20), Math.max(0, ...palV.map(l => l.length)) * LHE + 14) : 0, y0V = y;
  const yF = i => y0V + (i + .5) * fh, Y = v => yF(idx(v));
  const medio = vert ? nCas * fh / 2 : discreta ? 52 : 50 + filasCifra * LC;
  const yT = y + Math.max(medio, conReg ? hReg / 2 + (rotReg ? 40 + DL(26) : 0) : 0);
  y = vert ? y0V + nCas * fh : yT + (discreta ? 52 : 34);
  /* bajo la pista: las palabras de la verbal o los rótulos del largo de la analógica */
  const FP = SANS(28), palabras = tipo === 'verbal' && !vert ? cats.map(c => renglonesSVG(c.nombre, cw - 16, FP)) : [];
  if (palabras.some(l => l.some(r => r.w > cw - 8))) falla();
  let yPal = 0, yLargo = 0;
  if (vert) { /* las palabras van en su renglón */ }
  else if (tipo === 'verbal') { yPal = y + LHE / 2; y += Math.max(...palabras.map(l => l.length)) * LHE + 6; }
  else if (conLargo) { yLargo = y + 14 + DL(26) / 2; y += 38 + DL(26); }
  y = Math.max(y, conReg ? yT + hReg / 2 + 6 : 0);
  let yTramo = 0, yRot = 0;
  if (usaTramo && !vert) { yTramo = y + 14; y += 32; }
  if (usaRotulo) { yRot = y + 20 + DL(28) / 2; y += 44 + DL(28); }
  const H = Math.ceil(y + 6);
  const bajoMarca = discreta ? yT + 50 : yT + 30;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-escala');
  svg.classList.add('tipo-' + tipo);
  L_.poner(svg);
  if (vert) svg.classList.add('en-vertical');
  const tinte = String(op('tinte') ?? (tipo === 'verbal' && !conNum ? 'principal' : 'no')).trim().toLowerCase();
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const fijos = [];
  if (nombre) lNom.forEach((r, i) => fijos.push(escribirSVG(raiz, MG, yNom + i * LHE, r, 'nombre-escala inicio')));
  const escribirExt = (l, x) => l.forEach((r, i) => fijos.push(escribirSVG(raiz, x, yT + (i - (l.length - 1) / 2) * LHE, r, 'extremo inicio')));
  escribirExt(extL, MG); escribirExt(extR, x1 + 22);
  let linea = null;
  if (discreta) {
    const gCas = M.svg('g', { class: 'casillas' }, raiz);
    fijos.push(gCas);
    cats.forEach((c, i) => {
      c.g = M.svg('g', { class: `casilla c-${c.k}` }, gCas);
      const cx = vert ? xC : X(tipo === 'verbal' ? i : c.v), cy = vert ? yF(i) : yT;
      if (vert) palV[i].forEach((l, j) => escribirSVG(c.g, xP, cy + (j - (palV[i].length - 1) / 2) * LHE, l, 'palabra inicio'));
      if (tipo === 'verbal') {
        const r = M.svg('rect', { class: 'cuadro' + (tinte !== 'no' ? ' tinte-' + (TONOS.includes(tinte) ? tinte : 'principal') : ''), x: r1(cx - S / 2), y: r1(cy - S / 2), width: S, height: S, rx: 6 }, c.g);
        if (tinte !== 'no') r.style.setProperty('--k', String(r3(.1 + .8 * i / Math.max(1, nCas - 1))));
        if (!vert) palabras[i].forEach((l, j) => escribirSVG(c.g, X(i), yPal + j * LHE, l, 'palabra'));
        /* data-numeros="si": el número de la opción, dentro; sobre un tinte fuerte, en el color del fondo */
        if (conNum) texto(c.g, cx, cy, String(i + 1), 'numero-casilla' + (tinte !== 'no' && i / Math.max(1, nCas - 1) > .5 ? ' sobre-tinte' : ''));
      } else {
        M.svg('rect', { class: 'cuadro', x: r1(cx - wNum / 2), y: r1(cy - S / 2), width: r1(wNum), height: S, rx: 8 }, c.g);
        if (conNum) texto(c.g, cx, cy, M.fmt(c.v, dec), 'numero-casilla');   /* numeros=no: casillas vacías */
      }
    });
  } else {
    linea = M.svg('path', { class: 'linea-escala', d: `M${r1(xa)} ${r1(yT)}H${r1(xb)}` }, raiz);
    [xa, xb].forEach(x => fijos.push(M.svg('line', { class: 'tope', x1: r1(x), x2: r1(x), y1: r1(yT - 22), y2: r1(yT + 22) }, raiz)));
    if (conLargo) { fijos.push(texto(raiz, xa, yLargo, M.fmt(de, dec), 'largo')); fijos.push(texto(raiz, xb, yLargo, M.fmt(hasta, dec) + unidadT, 'largo')); }
  }
  /* la casilla «Se registra» */
  const xR = W - MG - RW;
  let gReg = null;
  if (conReg) {
    gReg = M.svg('g', { class: 'registra' }, raiz);
    if (rotReg) escribirSVG(gReg, xR + RW / 2, yT - hReg / 2 - 22 - DL(26) / 2, renglonesSVG(rotReg, Infinity, SANS(26))[0], 'rotulo-registra');
    M.svg('rect', { class: 'caja-registra', x: r1(xR), y: r1(yT - hReg / 2), width: r1(RW), height: r1(hReg), rx: 10 }, gReg);
    fijos.push(gReg);
  }
  /* la pista va encima de las casillas y de la línea: un toque lleva ahí la marca libre más cercana */
  const pista = M.svg('rect', { class: 'pista', x: r1(vert ? xC - wCas / 2 - 10 : x0), y: r1(vert ? y0V : yT - 46), width: r1(vert ? x1 - xC + wCas / 2 + 10 : x1 - x0), height: vert ? r1(nCas * fh) : 92, 'data-libre': 'no' }, raiz);
  /* la cota, la comparación y la resta (debajo de la pista) */
  const gCota = M.svg('g', { class: 'cota' }, raiz), cotaL = M.svg('line', { class: 'cuerpo' }, gCota);
  const cotaT = [0, 1].map(() => M.svg('line', { class: 'tic' }, gCota));
  const gComp = M.svg('g', { class: 'comparar' }, raiz);
  const compG = [0, 1].map(() => M.svg('line', { class: 'guia' }, gComp));
  const compL = M.svg('line', { class: 'tramo' }, gComp), compT = [0, 1].map(() => M.svg('line', { class: 'tic' }, gComp));
  const compR = texto(gComp, 0, yRot, '', 'rotulo-comparar');
  const gResta = M.svg('g', { class: 'resta' }, raiz), restaR = texto(gResta, 0, yRot, '', 'rotulo-resta'), restaX = M.svg('line', { class: 'tachado' }, gResta);
  /* las marcas, una por persona */
  const gM = M.svg('g', { class: 'marcas' }, raiz), gx = vert ? xC : 0, gy = vert ? 0 : yT;   /* el centro del marco dentro de su grupo */
  personas.forEach(p => {
    p.g = M.svg('g', { class: `marca m-${p.cls} tono-${p.tono}`, role: 'slider', 'aria-label': sinTags(M.t(nombre || 'valor')) + ' (' + p.k + ')' }, gM);
    if (discreta) {
      const w = tipo === 'verbal' ? S : wNum;
      p.marco = M.svg('rect', { class: 'marco', x: r1(gx - w / 2 - 9), y: r1(gy - S / 2 - 9), width: r1(w + 18), height: S + 18, rx: 12 }, p.g);
      p.w = w;
    } else {
      p.aro = M.svg('circle', { class: 'aro', cy: r1(yT - 30), r: 17 }, p.g);
      M.svg('line', { class: 'trazo', x1: 0, x2: 0, y1: r1(yT - 26), y2: r1(yT + 26) }, p.g);
      M.svg('circle', { class: 'cabeza', cy: r1(yT - 30), r: 10 }, p.g);
      if (conCifras) p.tC = texto(p.g, 0, yT - 68 - DL(26) / 2, '', 'cifra-marca');
    }
    p.toque = vert ? M.svg('rect', { class: 'toque', x: r1(xC - wCas / 2 - 10), y: r1(-fh / 2), width: r1(x1 - xC + wCas / 2 + 10), height: r1(fh) }, p.g) : M.svg('rect', { class: 'toque', x: discreta ? r1(-cw / 2) : -34, y: r1(yT - 46), width: discreta ? r1(cw) : 68, height: 92 }, p.g);
    if (conReg) p.tR = texto(gReg, xR + RW / 2, yT + (p.j - (nP - 1) / 2) * LR, '', `valor-registra r-${p.cls} tono-${p.tono}`);
  });

  /* ---------- pintar: todo lo que depende de los valores en vivo ---------- */
  const nuevoVivo = () => ({ v: Object.fromEntries(personas.map(p => [p.k, null])), aten: 'no', cota: null, cotaF: 1, comp: null, resta: null, negF: 0 });
  let vivo = nuevoVivo(), st = null;
  const linea4 = (l, xA, yA, xB, yB) => { l.setAttribute('x1', r1(xA)); l.setAttribute('y1', r1(yA)); l.setAttribute('x2', r1(xB)); l.setAttribute('y2', r1(yB)); };
  const FR = SANS(28, 600);
  const pintar = () => {
    const n = ATEN_D(), marcadas = new Set(), vistos = [];
    personas.forEach(p => {
      const v = vivo.v[p.k];
      if (v == null) { if (p.tR) p.tR.textContent = ''; if (p.tC) p.tC.textContent = ''; p.g.removeAttribute('aria-valuenow'); p.g.removeAttribute('aria-valuetext'); return; }
      const x = X(v), rv = red(v), t = textoDe(v);
      p.g.setAttribute('transform', vert ? `translate(0 ${r1(Y(v))})` : `translate(${r1(x)} 0)`);
      p.g.setAttribute('aria-valuenow', String(rv)); p.g.setAttribute('aria-valuetext', t);
      if (p.tR) p.tR.textContent = t;
      if (discreta) {
        /* dos personas en la misma casilla: el marco de la segunda va por fuera */
        const extra = vistos.filter(q => red(vivo.v[q.k]) === rv).length * 14;
        p.marco.setAttribute('x', r1(gx - p.w / 2 - 9 - extra / 2)); p.marco.setAttribute('y', r1(gy - S / 2 - 9 - extra / 2));
        p.marco.setAttribute('width', r1(p.w + 18 + extra)); p.marco.setAttribute('height', r1(S + 18 + extra));
        marcadas.add(Math.round(idx(rv)));
      } else if (p.tC) {
        p.tC.textContent = t;
        const choca = vistos.some(q => Math.abs(X(vivo.v[q.k]) - x) < (ancho(t, MONO(26)) + 20));
        p.tC.setAttribute('y', r1(yT - 68 - DL(26) / 2 - (choca ? LC : 0)));
      }
      vistos.push(p);
    });
    if (discreta) cats.forEach(c => opac(c.g, vivo.aten === 'resto' && marcadas.size && !marcadas.has(c.i) ? n : 1));
    /* la cota: del comienzo de la escala a la marca */
    const pc = vivo.cota && vivo.v[vivo.cota] != null ? P[vivo.cota.toLowerCase()] : null;
    gCota.setAttribute('class', pc ? 'cota tono-' + pc.tono : 'cota');
    if (pc && vert) {
      const xv = MG + 20, yi = Y(de), yf = yi + (Y(vivo.v[pc.k]) - yi) * vivo.cotaF;
      linea4(cotaL, xv, yi, xv, yf); linea4(cotaT[0], xv - 9, yi, xv + 9, yi); linea4(cotaT[1], xv - 9, yf, xv + 9, yf);
    } else if (pc) {
      const xi = X(de), xf = xi + (X(vivo.v[pc.k]) - xi) * vivo.cotaF;
      linea4(cotaL, xi, yTramo, xf, yTramo); linea4(cotaT[0], xi, yTramo - 9, xi, yTramo + 9); linea4(cotaT[1], xf, yTramo - 9, xf, yTramo + 9);
    } else [cotaL, ...cotaT].forEach(l => linea4(l, 0, 0, 0, 0));   /* lo que no se ve queda igual al ir que al volver */
    /* la comparación: guías, tramo y «57 − 32 = 25 mm más» */
    if (vivo.comp && vivo.comp.every(k => vivo.v[k] != null)) {
      const [va, vb] = vivo.comp.map(k => red(vivo.v[k])), [xA, xB] = vivo.comp.map(k => X(vivo.v[k]));
      const mayor = Math.max(va, vb), menor = Math.min(va, vb), dif = +(mayor - menor).toFixed(6);
      if (vert) {
        const xv = MG + 20, yA = Y(vivo.v[vivo.comp[0]]), yB = Y(vivo.v[vivo.comp[1]]);
        compG.forEach((g, i) => linea4(g, xC - wCas / 2 - 14, i ? yB : yA, xv, i ? yB : yA));
        linea4(compL, xv, yA, xv, yB);
        compT.forEach((g, i) => linea4(g, xv - 9, i ? yB : yA, xv + 9, i ? yB : yA));
      } else {
      compG.forEach((g, i) => linea4(g, i ? xB : xA, bajoMarca, i ? xB : xA, yTramo));
      linea4(compL, xA, yTramo, xB, yTramo);
      compT.forEach((g, i) => linea4(g, i ? xB : xA, yTramo - 9, i ? xB : xA, yTramo + 9));
      }
      const suf = String(op('sufijoComparar') ?? 'más').trim();
      const t = `${M.fmt(mayor, dec)} − ${M.fmt(menor, dec)} = ${M.fmt(dif, dec)}${unidadT}${dif && suf && !/^no$/i.test(suf) ? ' ' + sinTags(M.t(suf)) : ''}`;
      compR.textContent = t;
      const w = ancho(t, FR) / 2 + 4;
      compR.setAttribute('x', r1(Math.max(MG + w, Math.min(W - MG - w, vert ? 0 : (xA + xB) / 2))));
    } else { [...compG, compL, ...compT].forEach(l => linea4(l, 0, 0, 0, 0)); compR.textContent = ''; compR.setAttribute('x', 0); }
    /* la resta que no se puede hacer: «moderado − leve», y su tachado */
    if (vivo.resta && vivo.resta.every(k => vivo.v[k] != null)) {
      const t = `${textoDe(vivo.v[vivo.resta[0]])} − ${textoDe(vivo.v[vivo.resta[1]])}`, w = ancho(t, FR) / 2 + 4;
      const xm = Math.max(MG + w, Math.min(W - MG - w, vert ? 0 : (X(vivo.v[vivo.resta[0]]) + X(vivo.v[vivo.resta[1]])) / 2));
      restaR.textContent = t; restaR.setAttribute('x', r1(xm));
      linea4(restaX, xm - w - 6, yRot, xm - w - 6 + (2 * w + 12) * vivo.negF, yRot);
      opac(restaX, vivo.negF > 0 ? 1 : 0);
    } else { restaR.textContent = ''; restaR.setAttribute('x', 0); linea4(restaX, 0, 0, 0, 0); opac(restaX, 0); }
  };

  /* ---------- arrastrar: guiada hasta su último estado; después queda libre ---------- */
  const arr = { mano: {}, clave: '', tween: null, quien: null, oyentes: new Set(), ultimo: null };
  const ESTATICO_E = new URLSearchParams(location.search).has('estatico');
  const claveEst = () => { try { const e = M.estado(); return e.diapositiva + '.' + e.paso; } catch (err) { return ''; } };
  const hayMano = () => Object.keys(arr.mano).length > 0;
  const efectivo = () => { if (!st || !hayMano()) return st; const s = clon(st); Object.assign(s.m, arr.mano); return s; };
  const libreDe = (s, p) => !!s && s.arr.includes(p.k) && s.ver && s.aten !== 'todo' && s.m[p.k] != null && s.n > p.ultimo;
  const calculo = () => {
    const s = efectivo() || inicial, vals = Object.fromEntries(personas.map(p => [p.k, s.m[p.k] == null ? null : tipo === 'verbal' ? cats[s.m[p.k]].k : s.m[p.k]]));
    const nums = personas.map(p => s.m[p.k]).filter(v => v != null);
    return { tipo, valores: vals, registros: Object.fromEntries(personas.map(p => [p.k, s.m[p.k] == null ? null : textoDe(s.m[p.k])])),
      diferencia: tipo !== 'verbal' && nums.length === 2 ? +Math.abs(nums[0] - nums[1]).toFixed(6) : null };
  };
  const emitir = (p, v, origen, final) => {
    const d = { valor: tipo === 'verbal' ? cats[red(v)].k : red(v), indice: discreta ? Math.round(idx(red(v))) : null, posicion: v, texto: textoDe(v), persona: p.k,
      origen, final, instantaneo: !!M.instantaneo, perilla: fig, figura: fig, valores: calculo().valores };
    arr.ultimo = d;
    arr.oyentes.forEach(fn => { try { fn(d.valor, d); } catch (err) { console.error(err); } });
    fig.dispatchEvent(new CustomEvent('motor:perilla', { detail: d, bubbles: true }));
  };
  const cambio = () => fig.dispatchEvent(new CustomEvent('escala:cambio', { bubbles: true, detail: Object.assign(calculo(), { figura: fig }) }));
  const ponerLibre = (p, v, latir) => {
    v = v && !(M.lectura || M.leyendo);
    p.libre = v;
    p.g.classList.toggle('libre', v);
    if (v) { p.g.setAttribute('data-interactivo', ''); p.g.setAttribute('tabindex', '0'); } else { p.g.removeAttribute('data-interactivo'); p.g.removeAttribute('tabindex'); }
    const alguna = personas.some(q => q.libre);
    pista.setAttribute('data-libre', alguna ? 'si' : 'no');
    if (alguna) pista.setAttribute('data-interactivo', ''); else pista.removeAttribute('data-interactivo');
    /* el latido es solo para la clase en vivo (no es estado) */
    if (v && latir && !M.instantaneo && !PRUEBA && !ESTATICO_E && fig.closest('.diapositiva.on, section.secuencia.on')) {
      p.g.classList.add('recien');
      gsap.delayedCall(.7, () => p.g.classList.remove('recien'));
    }
  };
  const soltarArr = () => { if (arr.tween) { arr.tween.kill(); arr.tween = null; } };
  const ponerMano = (p, v, final) => {
    v = red(v);
    arr.mano[p.k] = v; arr.clave = claveEst();
    vivo.v[p.k] = v;
    pintar();
    emitir(p, v, 'mano', final);
    if (final) cambio();
  };
  /* lo hecho a mano dura hasta el próximo cambio de paso: las marcas vuelven a su valor */
  const volverArr = () => {
    soltarArr();
    if (!hayMano() || !st) return;
    const ks = Object.keys(arr.mano).filter(k => st.m[k] != null), o = { f: 0 }, desde = Object.assign({}, arr.mano);
    const poner = f => { ks.forEach(k => { vivo.v[k] = lerp(desde[k], st.m[k], f); }); pintar(); };
    const cerrar = () => { arr.tween = null; arr.mano = {}; poner(1); ks.forEach(k => emitir(P[k.toLowerCase()], st.m[k], 'vuelta', true)); cambio(); };
    if (M.instantaneo || !fig.closest('.diapositiva.on, section.secuencia.on')) { cerrar(); return; }
    arr.tween = gsap.to(o, { f: 1, duration: .6, ease: MOV.cambio, onUpdate: () => poner(o.f), onComplete: cerrar });
  };
  {
    const aValor = e => { const m = svg.getScreenCTM(); if (!m || !m.a) return null; if (vert) return de + (((e.clientY - m.f) / m.d - y0V) / fh - .5) * salto; const x = (e.clientX - m.e) / m.a; return discreta ? de + ((x - x0) / cw - .5) * salto : de + (x - xa) / (xb - xa) * (hasta - de); };
    const empezar = (p, el, e) => {
      e.preventDefault(); e.stopPropagation();
      soltarArr(); pararLibre(x_);
      arr.quien = p; p.g.classList.add('arrastrando');
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* sin captura, sigue con los eventos del elemento */ }
      const v = aValor(e);
      if (v != null) ponerMano(p, v, false);
    };
    const mover = e => { if (!arr.quien) return; const v = aValor(e); if (v != null) ponerMano(arr.quien, v, false); };
    const soltar = e => {
      const p = arr.quien;
      if (!p) return;
      arr.quien = null; p.g.classList.remove('arrastrando');
      const v = aValor(e);
      ponerMano(p, v != null ? v : arr.mano[p.k], true);
      p.g.blur();
    };
    const oir = (el, cual) => {
      el.addEventListener('pointerdown', e => { if (e.button > 0) return; const p = cual(e); if (p) empezar(p, el, e); });
      el.addEventListener('pointermove', mover);
      el.addEventListener('pointerup', soltar);
      el.addEventListener('pointercancel', soltar);
      el.addEventListener('click', e => { if (personas.some(q => q.libre)) e.stopPropagation(); });
    };
    personas.forEach(p => {
      oir(p.g, () => p.libre ? p : null);
      /* con el teclado: las flechas mueven la marca un salto (con Mayús, cinco); Inicio y Fin, a los extremos */
      p.g.addEventListener('keydown', e => {
        if (!p.libre) return;
        const s = { ArrowRight: 1, ArrowUp: vert ? -1 : 1, ArrowLeft: -1, ArrowDown: vert ? 1 : -1 }[e.key], actual = arr.mano[p.k] ?? st.m[p.k];
        let v = null;
        if (s) v = actual + s * salto * (e.shiftKey ? 5 : 1);
        else if (e.key === 'Home') v = de;
        else if (e.key === 'End') v = hasta;
        else if (e.key === 'Escape' || e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); p.g.blur(); return; }
        if (v == null) return;
        e.stopPropagation(); e.preventDefault();
        soltarArr();
        ponerMano(p, v, true);
      });
    });
    /* un toque en la pista lleva ahí la marca libre más cercana */
    oir(pista, e => {
      const libres = personas.filter(q => q.libre), v = aValor(e);
      if (!libres.length || v == null) return null;
      return libres.reduce((a, q) => Math.abs((arr.mano[q.k] ?? st.m[q.k]) - v) < Math.abs((arr.mano[a.k] ?? st.m[a.k]) - v) ? q : a);
    });
    document.addEventListener('motor:cambio', () => {
      if (!hayMano() || arr.clave === claveEst()) return;
      /* si este cambio trae un estado de la figura, _ir ya partió de lo hecho a mano; si no, las marcas vuelven solas */
      queueMicrotask(() => { if (hayMano() && !arr.quien && arr.clave !== claveEst()) volverArr(); });
    });
  }

  /* ---------- de un estado al siguiente ---------- */
  const fundir = (els, a, b, tl, at, dur = .4) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const _ir = (s1, tl, at) => {
    let s0 = st;
    /* lo hecho a mano es el punto de partida del cambio */
    if (hayMano()) { s0 = efectivo(); soltarArr(); arr.mano = {}; }
    st = s1;
    const n = ATEN_D(), R = s => s.ver ? (s.aten === 'todo' ? n : 1) : 0;
    fundir(raiz, R(s0), R(s1), tl, at);
    let entro = false;
    personas.forEach(p => {
      const a = s0.m[p.k], b = s1.m[p.k], els = [p.g, p.tR].filter(Boolean);
      if (a == null && b != null) { entro = true; tl.call(() => { vivo.v[p.k] = b; pintar(); }, null, at); tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at); }
      else if (a != null && b == null) { fundir(els, 1, 0, tl, at, .3); tl.call(() => { vivo.v[p.k] = null; pintar(); }, null, at + .3); }
      else if (a !== b) { const o = { v: a }; tl.fromTo(o, { v: a }, { v: b, duration: .8, ease: MOV.cambio, immediateRender: false, onUpdate: () => { vivo.v[p.k] = o.v; pintar(); } }, at); }
    });
    if (s0.aten !== s1.aten) tl.call(() => { vivo.aten = s1.aten; pintar(); }, null, at);
    /* una pieza que cambia: se va la anterior y entra la nueva */
    const pieza = (campo, g, a, b, entrar) => {
      if (igual(a, b)) return at;
      let t = at;
      if (a) { fundir(g, 1, 0, tl, at, .25); t = at + .25; }
      tl.call(() => { vivo[campo] = b; pintar(); }, null, t);
      if (b) entrar(t + (entro ? .35 : 0));
      return t;
    };
    /* la cota crece desde el comienzo de la escala (ESCALAR) */
    pieza('cota', gCota, s0.cota, s1.cota, t => {
      const o = { f: 0 };
      tl.fromTo(gCota, { opacity: 0 }, { opacity: 1, duration: .2, immediateRender: false }, t);
      tl.fromTo(o, { f: 0 }, { f: 1, duration: .8, ease: MOV.cambio, immediateRender: false, onStart: () => { vivo.cotaF = 0; pintar(); }, onUpdate: () => { vivo.cotaF = o.f; pintar(); } }, t);
    });
    pieza('comp', gComp, s0.comp, s1.comp, t => tl.fromTo(gComp, { opacity: 0 }, { opacity: 1, duration: .5, immediateRender: false }, t));
    const tR = pieza('resta', gResta, s0.resta, s1.resta, t => tl.fromTo(gResta, { opacity: 0 }, { opacity: 1, duration: .5, immediateRender: false }, t));
    /* NEGAR: la resta se tacha de izquierda a derecha */
    const ng0 = !!(s0.resta && s0.negar), ng1 = !!(s1.resta && s1.negar);
    if (ng0 !== ng1 || (ng1 && !igual(s0.resta, s1.resta))) {
      const o = { f: ng1 ? 0 : 1 }, t = tR + (ng1 && !igual(s0.resta, s1.resta) ? .5 : 0);
      tl.fromTo(o, { f: ng1 ? 0 : 1 }, { f: ng1 ? 1 : 0, duration: ng1 ? .5 : .2, ease: 'power2.inOut', immediateRender: false, onUpdate: () => { vivo.negF = o.f; pintar(); } }, t);
    }
    tl.call(() => {
      personas.forEach(p => { const l = libreDe(s1, p); if (l !== !!p.libre) ponerLibre(p, l, true); if (s1.m[p.k] != null && s0.m[p.k] !== s1.m[p.k]) emitir(p, s1.m[p.k], 'paso', true); });
      cambio();
    }, null, at + .85);
  };

  const x_ = { libre: null };
  Object.assign(x_, {
    reset() {
      pararLibre(x_);
      soltarArr(); arr.mano = {}; arr.quien = null;
      st = clon(llanoS);
      vivo = nuevoVivo();
      personas.forEach(p => { p.g.classList.remove('arrastrando', 'recien'); ponerLibre(p, false, false); gsap.set([p.g, p.tR].filter(Boolean), { opacity: 0 }); p.g.removeAttribute('transform'); });
      gsap.set(raiz, { opacity: 1 });
      gsap.set(fijos, { opacity: 0 });
      gsap.set([gCota, gComp, gResta], { opacity: 0 });
      opac(restaX, 0);
      if (linea) A.ocultarTrazo(linea);
      pintar();
    },
    /* la escala se dibuja de izquierda a derecha; después, el estado inicial */
    entrada(tl, at) {
      if (linea) A.dibujar(linea, tl, at, .7);
      tl.fromTo(fijos, { opacity: 0 }, { opacity: 1, duration: .4, stagger: .03, immediateRender: false }, at + (linea ? .2 : 0));
      _ir(clon(inicial), tl, at + .5);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); soltarArr(); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x_, tl, at, (t, a2) => _ir(siguiente(st, nn), t, a2)); },
    estado: () => clon(st),
    /* como una perilla: fn(valor, d) en cada cambio de una marca; d = { valor, persona, texto, posicion, origen, final, valores } */
    escuchar(fn) { arr.oyentes.add(fn); if (arr.ultimo) fn(arr.ultimo.valor, arr.ultimo); return () => arr.oyentes.delete(fn); },
    /* lleva una marca a un valor como si se arrastrara (dura hasta el próximo cambio de paso) */
    poner(k, v) { const p = persona(k); if (!p || !st || st.m[p.k] == null) return; const val = typeof v === 'number' ? v : valorDe(v); if (val != null) { soltarArr(); ponerMano(p, val, true); } },
    calculo,
    medidas: () => ({ ancho: W, alto: H, pista: vert ? [r1(yF(0) - fh / 2), r1(yF(nCas - 1) + fh / 2)] : [r1(x0), r1(x1)], centro: r1(yT) })
  });
  return x_;
}));

/* ======================= Q2. escala de respuesta con filas y perfil ======================= */
/* figure.escala con data-filas (11 dic 2026; GAP A de la Clase 3b de Estadística PUJ 2027-1). Varias filas con la misma
   escala numérica en una sola figura, con las casillas en las mismas columnas: los pares de un diferencial semántico bajo
   su concepto, las subescalas de un instrumento con la media de cada grupo, los pares de Osgood de una palabra. Cada
   persona (o grupo) tiene un valor por fila, y su perfil es la línea quebrada que une sus marcas de arriba abajo. Todo lo
   que se ve es una función del estado (opacidades) y de los valores en vivo (pintar): se reconstruye igual al ir que al
   volver, y el perfil sigue a la marca que se arrastra. */
function escalaFilas(fig, op, quien) {
  const de = num(op('de'), 1), hasta = num(op('a'), 7), salto = Math.abs(num(op('salto'), 1)) || 1;
  if (!(hasta > de)) { avisar(`${quien}: la escala va de ${de} a ${hasta}; el final debe ser mayor`); return null; }
  const t0 = String(op('tipo') ?? 'numerica').trim().toLowerCase();
  if (!/^num/.test(t0)) avisar(`${quien}: con data-filas la escala es numérica (de, a y salto); tipo=«${t0}» no se usa`);
  const nCas = Math.round((hasta - de) / salto) + 1;
  if (nCas > 21) { avisar(`${quien}: ${nCas} casillas no caben; agrande data-salto`); return null; }
  const lim = v => Math.max(de, Math.min(hasta, v));
  const idx = v => (v - de) / salto;
  let maxDec = 0, fuera = false;
  const anotarV = (v, t) => { maxDec = Math.max(maxDec, Math.min(2, M.decimales(String(t ?? v).replace(/^.*:/, '')))); if (Math.abs(idx(v) - Math.round(idx(v))) > 1e-6) fuera = true; return v; };

  /* ---------- las filas: [{ clave, extremos: «Saludable | Dañina» }], [{ clave, nombre }] o «Buena | Mala; fuerte=Fuerte | Débil» ---------- */
  const filas = (() => {
    let v = leer(op('filas'));
    if (typeof v === 'string') v = v.split(';').map(s => s.trim()).filter(Boolean);
    if (!Array.isArray(v)) return [];
    return v.map((o, i) => {
      let k, ext;
      if (o && typeof o === 'object') { ext = listaBarra(o.extremos ?? o.nombre ?? ''); k = o.clave ?? o.k; }
      else { const m = String(o).match(/^([\w-]+)\s*=\s*(.+)$/); ext = (m ? m[2] : String(o)).split('|').map(s => s.trim()); k = m ? m[1] : null; }
      k = String(k ?? (nombreClase(sinTags(ext[0] || '')) || i + 1));
      return { i, k, cls: nombreClase(k), izq: ext[0] || '', der: ext[1] || '' };
    });
  })();
  const nF = filas.length;
  if (!nF) { avisar(`${quien}: data-filas no trae filas ([{ clave, extremos: "Buena | Mala" }] o «Buena | Mala; Fuerte | Débil»)`); return null; }
  const fila = (t, callar) => {
    const s = String(t).trim().toLowerCase(), c = nombreClase(s);
    const f = filas.find(q => q.k.toLowerCase() === s || q.cls === c) || (/^\d+$/.test(s) ? filas[+s - 1] : null);
    if (!f && !callar) avisar(`${quien}: «${t}» no es una de sus filas (${filas.map(q => q.k).join(', ')})`);
    return f || null;
  };
  const listaF = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[oa]s?$/i.test(s)) return filas.map(f => f.k);
    return [...new Set(s.split(/[\s,]+/).filter(Boolean).map(t => fila(t)).filter(Boolean).map(f => f.k))];
  };

  /* ---------- las personas (o los grupos): «a b», «a=secundario» o [{ clave, nombre, tono, valores }]; sus valores por
     fila salen de respuestas ({ a: [6, 2, 1, 2] }) o de su lista ---------- */
  const TONOS = ['principal', 'secundario', 'tinta'];
  const resp = (() => { const r = leer(op('respuestas') ?? op('valores')); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; })();
  const personas = (() => {
    let v = op('personas');
    v = v == null ? Object.keys(resp).join(' ') || 'a' : leer(v);
    const l = Array.isArray(v) ? v : v && typeof v === 'object' ? [v] : String(v).split(/[\s|,]+/).filter(Boolean);
    return l.map((o, j) => {
      let k, tono, def = null, nombre = '';
      if (o && typeof o === 'object') { k = String(o.clave ?? o.k ?? j + 1); tono = o.tono; def = o.valores ?? o.respuestas ?? null; nombre = String(o.nombre ?? ''); }
      else { const m = String(o).split('='); k = m[0].trim(); tono = m[1]; }
      def = resp[k] ?? def;
      def = Array.isArray(def) ? filas.map((f, i) => { const x = num(def[i], NaN); return Number.isFinite(x) ? anotarV(lim(x)) : null; }) : null;
      tono = TONOS.includes(String(tono ?? '').trim()) ? String(tono).trim() : TONOS[Math.min(j, 2)];
      return { j, k, cls: nombreClase(k), tono, def, nombre, ultimo: -1, m: [] };
    });
  })();
  if (!personas.length) { avisar(`${quien}: data-personas está vacío`); return null; }
  const nP = personas.length;
  const P = Object.fromEntries(personas.map(p => [p.k.toLowerCase(), p]));
  const persona = (t, callar) => { const p = P[String(t).toLowerCase().trim()]; if (!p && !callar) avisar(`${quien}: «${t}» no es una de sus personas (${personas.map(q => q.k).join(', ')})`); return p || null; };
  const listaP = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[oa]s?$/i.test(s)) return personas.map(p => p.k);
    return [...new Set(s.split(/[\s,]+/).filter(Boolean).map(t => persona(t)).filter(Boolean).map(p => p.k))];
  };
  /* «a» (sus valores de los datos), «a:6 2 1 2» (uno por fila, de arriba abajo; «-» deja la fila como está), «a:no» o «no».
     Lo que no se nombra queda como estaba (undefined) */
  const marcas = v => {
    const out = {}, s = String(v ?? '').trim();
    if (!s) return out;
    if (/^no$/i.test(s)) { personas.forEach(p => { out[p.k] = filas.map(() => null); }); return out; }
    let cur = null;
    const poner = tok => {
      if (cur.l.length >= nF) { avisar(`${quien}: marca=«${s}» trae más valores que filas (${nF})`); return; }
      if (/^no$/i.test(tok)) { cur.l.push(null); return; }
      if (/^[-–—_]$/.test(tok)) { cur.l.push(undefined); return; }
      const x = num(tok, NaN);
      if (!Number.isFinite(x) || x < de || x > hasta) { avisar(`${quien}: marca=«${s}»: «${tok}» no es un valor de la escala (de ${de} a ${hasta})`); cur.l.push(undefined); return; }
      cur.l.push(anotarV(x, tok));
    };
    s.split(/\s+/).filter(Boolean).forEach(tok => {
      const i = tok.indexOf(':');
      if (i >= 0) {
        const p = persona(tok.slice(0, i));
        cur = p ? { p, l: [] } : null;
        if (!p) return;
        out[p.k] = cur.l;
        const r = tok.slice(i + 1);
        if (/^no$/i.test(r)) { out[p.k] = filas.map(() => null); cur = null; } else if (r) poner(r);
      }
      else if (cur && (/^(no|[-–—_])$/i.test(tok) || Number.isFinite(num(tok, NaN)))) poner(tok);
      else if (persona(tok, true)) { const p = persona(tok); cur = null; if (!p.def) avisar(`${quien}: marca=«${tok}» no trae valores y «${p.k}» no tiene los suyos en los datos (respuestas)`); else out[p.k] = p.def.slice(); }
      else if (!cur && nP === 1) { cur = { p: personas[0], l: [] }; out[cur.p.k] = cur.l; poner(tok); }
      else avisar(`${quien}: marca=«${tok}» va como «persona» o «persona:valor valor …» (${personas.map(q => q.k).join(', ')})`);
    });
    return out;
  };
  /* foco: una fila, una parte (extremos, casillas, registra, concepto, perfil) o «fila:parte» */
  const PARTES = ['extremos', 'casillas', 'registra', 'concepto', 'perfil'];
  const focoDe = v => {
    const s = String(v ?? '').trim().toLowerCase();
    if (!s || s === 'no') return null;
    if (PARTES.includes(s)) return { fila: null, parte: s };
    const i = s.lastIndexOf(':'), f = fila(i < 0 ? s : s.slice(0, i)), parte = i < 0 ? 'fila' : s.slice(i + 1);
    if (!f) return null;
    if (parte !== 'fila' && !['extremos', 'casillas', 'registra'].includes(parte)) { avisar(`${quien}: foco=«${v}»: de una fila se enfocan sus extremos, sus casillas o su registra`); return null; }
    return { fila: f.k, parte };
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['marca', 'perfil', 'foco', 'atenuar', 'arrastrar', 'entra', 'sale', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (k === 'n') { o.n = e[k0]; continue; }
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (con filas: ${CLAVES_E.join(', ')})`); continue; }
      if (k === 'marca') o.m = marcas(v);
      else if (k === 'perfil') o.perfil = listaP(v);
      else if (k === 'foco') o.foco = focoDe(v);
      else if (k === 'atenuar') o.aten = /^todo$/i.test(v) ? 'todo' : listaP(v);
      else if (k === 'arrastrar') o.arr = listaP(v);
      else if (k === 'entra') o.entra = listaF(v);
      else if (k === 'sale') o.sale = listaF(v);
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map((e, i) => Object.assign(normal(e), { n: i + 1 }));
  estados.forEach((e, i) => { if (e.m) for (const k in e.m) P[k.toLowerCase()].ultimo = i + 1; });
  const clon = s => JSON.parse(JSON.stringify(s));
  const ocultas = listaF(op('ocultas') ?? op('ocultos'));
  const llanoS = { puesto: false, ver: true, n: 0, m: Object.fromEntries(personas.map(p => [p.k, filas.map(() => null)])), perfil: [], foco: null, aten: [], arr: [],
    vis: Object.fromEntries(filas.map(f => [f.k, !ocultas.includes(f.k)])) };
  const siguiente = (s0, e) => {
    const s = clon(s0);
    if (e.m) for (const k in e.m) { const l = e.m[k]; for (let i = 0; i < nF; i++) if (l[i] !== undefined) s.m[k][i] = l[i]; }
    (e.entra || []).forEach(k => { s.vis[k] = true; });
    (e.sale || []).forEach(k => { s.vis[k] = false; });
    ['perfil', 'foco', 'aten', 'arr', 'ver', 'n'].forEach(q => { if (e[q] !== undefined) s[q] = e[q]; });
    return s;
  };
  const inicial = (() => {
    const e = {};
    ['marca', 'perfil', 'foco', 'atenuar', 'arrastrar'].forEach(k => { if (op(k) != null) e[k] = op(k); });
    return Object.assign(siguiente(llanoS, normal(e)), { n: 0, puesto: true });
  })();
  const dec = op('decimales') != null ? Math.max(0, Math.round(num(op('decimales'), 0))) : Math.max(maxDec, M.decimales(String(op('salto') ?? '1')));
  const f0 = String(op('forma') ?? '').trim().toLowerCase(), punto = f0 ? /^punto/.test(f0) : fuera;
  const pasoArr = punto && dec > 0 ? Math.pow(10, -dec) : salto;
  const red = v => lim(+(de + Math.round((v - de) / pasoArr) * pasoArr).toFixed(6));
  const textoDe = v => M.fmt(v, dec);

  /* ---------- geometría: fija (el mismo dibujo en cada recorrido); las casillas de todas las filas, en las mismas columnas ---------- */
  const L_ = letraDe(num(op('letra'), 0)), { T, X: DL, S: SANS, MO: MONO } = L_;    /* data-letra y el piso del estilo (22 dic) */
  if (op('disposicion') != null && /^vert/i.test(String(op('disposicion')))) avisar(`${quien}: disposicion=vertical no va con data-filas (cada fila es una escala horizontal)`);
  const W = num(op('ancho'), 1400), MG = 8;
  const concepto = String(leer(op('concepto') ?? op('nombre') ?? '') ?? '').trim();   /* también una ruta: DATOS.gaseosa.concepto */
  const conReg = si(op('registra'), true);
  const rotReg0 = String(op('rotuloRegistra') ?? 'Se registra').trim(), rotReg = conReg && !/^no$/i.test(rotReg0) ? rotReg0 : '';
  const wReg = L_.p && conReg ? Math.ceil(Math.max(rotReg ? ancho(sinTags(M.t(rotReg)), SANS(26)) : 0, nP * (ancho(textoDe(hasta), MONO(30)) + 24))) : 0;
  const RW = conReg ? Math.max(num(op('anchoRegistra'), Math.max(170, nP * 84 + 16)), wReg) : 0, RG = conReg ? 40 : 0;
  const n0 = String(op('numeros') ?? 'si').trim().toLowerCase(), numeros = /^arriba/.test(n0) ? 'arriba' : si(n0, true) ? 'si' : 'no';
  const FE = SANS(28), LHE = 34 * T(28) / 28, maxExt = num(op('anchoExtremos'), 260);
  filas.forEach(f => { f.rI = f.izq ? renglonesSVG(f.izq, maxExt, FE) : []; f.rD = f.der ? renglonesSVG(f.der, maxExt, FE) : []; f.wI = f.rI.length ? Math.max(...f.rI.map(r => r.w)) : 0; f.wD = f.rD.length ? Math.max(...f.rD.map(r => r.w)) : 0; });
  const wI = Math.ceil(Math.max(...filas.map(f => f.wI))), wD = Math.ceil(Math.max(...filas.map(f => f.wD)));
  const x0 = MG + (wI ? wI + 22 : 0), x1 = W - MG - RW - RG - (wD ? wD + 22 : 0);
  if (x1 - x0 < 240 || (numeros !== 'no' && ancho(M.fmt(hasta, M.decimales(String(op('salto') ?? '1'))), MONO(30)) > (x1 - x0) / nCas - 16)) falla();
  if (x1 - x0 < 240) avisar(`${quien}: las casillas quedan en ${Math.round(x1 - x0)} px; agrande data-ancho (${W}) o reduzca data-ancho-extremos`);
  const cw = (x1 - x0) / nCas, S = 56, wNum = Math.min(84, cw - 10);
  const X = v => x0 + (idx(v) + .5) * cw;
  const FH = Math.max(num(op('altoFila'), 96), Math.max(...filas.map(f => Math.max(f.rI.length, f.rD.length))) * LHE + 16);
  let y = 4, yCon = 0, yCab = 0;
  if (concepto) { yCon = y + 24 + DL(34) / 2; y += 64 + DL(34); }
  if (rotReg || numeros === 'arriba') { yCab = y + 16 + DL(26) / 2; y += 40 + DL(26); }
  const yTop = y;
  filas.forEach((f, i) => { f.y = yTop + FH / 2 + i * FH; });
  const H = Math.ceil(yTop + nF * FH + 6), xR = W - MG - RW;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-escala');
  svg.classList.add('tipo-numerica', 'con-filas');
  L_.poner(svg);
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  /* cada pieza con su opacidad como función del estado: [{ el, op(s, n), tras(s0, s1) }] */
  const piezas = [];
  const pieza = (el, opF, tras) => { piezas.push({ el, op: opF, tras: tras || (() => 0) }); return el; };
  const visF = (s, f) => s.puesto && s.vis[f.k];
  /* ¿qué queda encendido con el foco? (lo demás, al 60 %) */
  const enFoco = (s, parte, f) => {
    const q = s.foco;
    if (!q) return true;
    if (q.parte === 'fila') return !!f && f.k === q.fila;
    if (q.parte === 'perfil') return parte === 'perfil' || parte === 'marca';
    if (q.fila && (!f || f.k !== q.fila)) return false;
    if (q.parte === 'casillas') return parte === 'casillas' || parte === 'marca' || (parte === 'perfil' && !q.fila);
    return parte === q.parte;
  };
  const cascada = (i, cada) => (s0, s1) => (s0.puesto ? 0 : .3) + i * cada;
  let tCon = null, wCon = 0;
  if (concepto) { const r = renglonesSVG(concepto, Infinity, SANS(34, 600))[0]; wCon = r.w; tCon = pieza(escribirSVG(raiz, (x0 + x1) / 2, yCon, r, 'concepto-escala'), (s, n) => !s.puesto ? 0 : enFoco(s, 'concepto') ? 1 : n); }
  if (numeros === 'arriba') {
    const g = pieza(M.svg('g', { class: 'numeros-columna' }, raiz), (s, n) => !s.puesto ? 0 : enFoco(s, 'casillas') ? 1 : n);
    for (let c = 0; c < nCas; c++) texto(g, X(de + c * salto), yCab, M.fmt(de + c * salto, M.decimales(String(op('salto') ?? '1'))), 'numero-columna');
  }
  if (rotReg) pieza(escribirSVG(raiz, xR + RW / 2, yCab, renglonesSVG(rotReg, Infinity, SANS(26))[0], 'rotulo-registra'), (s, n) => !s.puesto ? 0 : enFoco(s, 'registra') ? 1 : n);
  const gF = M.svg('g', { class: 'filas' }, raiz);
  filas.forEach((f, i) => {
    f.g = M.svg('g', { class: `fila f-${f.cls}` }, gF);
    const parte = (el, nombre) => pieza(el, (s, n) => !visF(s, f) ? 0 : enFoco(s, nombre, f) ? 1 : n, (s0, s1) => visF(s0, f) ? 0 : cascada(i, .1)(s0, s1));
    const gE = parte(M.svg('g', { class: 'extremos' }, f.g), 'extremos');
    f.rI.forEach((r, j) => escribirSVG(gE, x0 - 22, f.y + (j - (f.rI.length - 1) / 2) * LHE, r, 'extremo fin'));
    f.rD.forEach((r, j) => escribirSVG(gE, x1 + 22, f.y + (j - (f.rD.length - 1) / 2) * LHE, r, 'extremo inicio'));
    const gC = parte(M.svg('g', { class: 'casillas' }, f.g), 'casillas');
    for (let c = 0; c < nCas; c++) {
      const g = M.svg('g', { class: `casilla c-${c + 1}` }, gC), v = de + c * salto;
      M.svg('rect', { class: 'cuadro', x: r1(X(v) - wNum / 2), y: r1(f.y - S / 2), width: r1(wNum), height: S, rx: 8 }, g);
      if (numeros === 'si') texto(g, X(v), f.y, M.fmt(v, M.decimales(String(op('salto') ?? '1'))), 'numero-casilla');
    }
    if (conReg) {
      f.gR = parte(M.svg('g', { class: 'registra' }, f.g), 'registra');
      M.svg('rect', { class: 'caja-registra', x: r1(xR), y: r1(f.y - S / 2), width: r1(RW), height: S, rx: 10 }, f.gR);
    }
    f.pista = M.svg('rect', { class: 'pista', x: r1(x0), y: r1(f.y - FH / 2 + 4), width: r1(x1 - x0), height: r1(FH - 8), 'data-libre': 'no' }, f.g);
  });
  /* los recuadros del foco (dos: los extremos van a los dos lados) */
  const gFoco = M.svg('g', { class: 'focos' }, raiz), focos = [0, 1].map(() => M.svg('rect', { class: 'foco-escala', rx: 12 }, gFoco));
  /* los perfiles: una línea quebrada por persona, bajo las marcas */
  const gPf = M.svg('g', { class: 'perfiles' }, raiz);
  const atenP = (s, p) => s.aten !== 'todo' && s.aten.includes(p.k);
  const entraMarca = (s0, s1, p) => filas.some((f, i) => s0.m[p.k][i] == null && s1.m[p.k][i] != null);
  personas.forEach(p => {
    p.gP = pieza(M.svg('g', { class: `perfil p-${p.cls} tono-${p.tono}` }, gPf), (s, n) => !s.puesto || !s.perfil.includes(p.k) ? 0 : enFoco(s, 'perfil') && !atenP(s, p) ? 1 : n,
      (s0, s1) => s0.puesto && s0.perfil.includes(p.k) ? 0 : (s0.puesto ? 0 : .3) + (entraMarca(s0, s1, p) ? nF * .12 + .25 : 0));
    p.linea = M.svg('path', { class: 'linea-perfil', d: '' }, p.gP);
    p.nudos = punto ? [] : filas.map(() => M.svg('circle', { class: 'nudo', r: 8 }, p.gP));
  });
  /* las marcas: una por persona y por fila */
  const gM = M.svg('g', { class: 'marcas' }, raiz);
  personas.forEach(p => filas.forEach((f, i) => {
    const m = { p, f, i, libre: false };
    p.m.push(m);
    m.g = pieza(M.svg('g', { class: `marca m-${p.cls} mf-${f.cls} tono-${p.tono}`, role: 'slider', 'aria-label': sinTags(M.t([f.izq, f.der].filter(Boolean).join(' — ') || f.k)) + ' (' + sinTags(M.t(p.nombre || p.k)) + ')' }, gM),
      (s, n) => !visF(s, f) || s.m[p.k][i] == null ? 0 : enFoco(s, 'marca', f) && !atenP(s, p) ? 1 : n,
      (s0, s1) => visF(s0, f) && s0.m[p.k][i] != null ? 0 : (s0.puesto ? 0 : .3) + i * .12);
    if (punto) { m.aro = M.svg('circle', { class: 'aro', cy: r1(f.y), r: 22 }, m.g); m.punto = M.svg('circle', { class: 'punto', cy: r1(f.y), r: 13 }, m.g); }
    else m.marco = M.svg('rect', { class: 'marco', x: r1(-wNum / 2 - 9), y: r1(f.y - S / 2 - 9), width: r1(wNum + 18), height: S + 18, rx: 12 }, m.g);
    m.toque = M.svg('rect', { class: 'toque', x: punto ? -34 : r1(-cw / 2), y: r1(f.y - FH / 2 + 4), width: punto ? 68 : r1(cw), height: r1(FH - 8) }, m.g);
    if (conReg) m.tR = pieza(texto(f.gR, xR + RW * (p.j + .5) / nP, f.y, '', `valor-registra r-${p.cls} tono-${p.tono}`), (s, n) => s.m[p.k][i] == null ? 0 : atenP(s, p) ? n : 1,
      (s0, s1) => s0.m[p.k][i] != null ? 0 : (s0.puesto ? 0 : .3) + i * .12);
  }));

  /* ---------- pintar: todo lo que depende de los valores en vivo ---------- */
  const nuevoVivo = () => ({ v: Object.fromEntries(personas.map(p => [p.k, filas.map(() => null)])), vis: Object.assign({}, llanoS.vis), pf: Object.fromEntries(personas.map(p => [p.k, 0])), foco: null });
  let vivo = nuevoVivo(), st = null;
  const cajaFoco = (r, a, b, c, d) => { r.setAttribute('x', r1(a)); r.setAttribute('y', r1(b)); r.setAttribute('width', r1(Math.max(0, c - a))); r.setAttribute('height', r1(Math.max(0, d - b))); };
  const pintar = () => {
    filas.forEach((f, i) => {
      const vistos = [];
      personas.forEach(p => {
        const m = p.m[i], v = vivo.v[p.k][i];
        if (v == null) {
          if (m.tR) m.tR.textContent = ''; m.g.removeAttribute('aria-valuenow'); m.g.removeAttribute('aria-valuetext');
          /* oculta: vuelve a su tamaño base, para que el estado sea el mismo al ir que al volver */
          if (punto) { m.punto.setAttribute('class', 'punto'); m.punto.setAttribute('r', 13); }
          else { m.marco.setAttribute('x', r1(-wNum / 2 - 9)); m.marco.setAttribute('y', r1(f.y - S / 2 - 9)); m.marco.setAttribute('width', r1(wNum + 18)); m.marco.setAttribute('height', S + 18); }
          return;
        }
        const x = X(v);
        m.g.setAttribute('transform', `translate(${r1(x)} 0)`);
        m.g.setAttribute('aria-valuenow', String(red(v))); m.g.setAttribute('aria-valuetext', textoDe(v));
        if (m.tR) m.tR.textContent = textoDe(v);
        if (punto) {
          /* dos en el mismo lugar: la segunda es un anillo por fuera */
          const junto = vistos.some(q => Math.abs(X(vivo.v[q.k][i]) - x) < 8);
          m.punto.setAttribute('class', junto ? 'punto coincide' : 'punto'); m.punto.setAttribute('r', junto ? 19 : 13);
        } else {
          const extra = vistos.filter(q => Math.abs(X(vivo.v[q.k][i]) - x) < 8).length * 14;
          m.marco.setAttribute('x', r1(-wNum / 2 - 9 - extra / 2)); m.marco.setAttribute('y', r1(f.y - S / 2 - 9 - extra / 2));
          m.marco.setAttribute('width', r1(wNum + 18 + extra)); m.marco.setAttribute('height', r1(S + 18 + extra));
        }
        vistos.push(p);
      });
    });
    /* el perfil: de arriba abajo, hasta la fracción pf de su largo; cada nudo sale cuando la línea llega */
    personas.forEach(p => {
      const pts = filas.filter((f, i) => vivo.vis[f.k] && vivo.v[p.k][i] != null).map(f => ({ f, x: X(vivo.v[p.k][f.i]), y: f.y }));
      const largos = pts.map((q, j) => j ? Math.hypot(q.x - pts[j - 1].x, q.y - pts[j - 1].y) : 0), total = largos.reduce((a, b) => a + b, 0);
      const hasta_ = total * Math.max(0, Math.min(1, vivo.pf[p.k]));
      let d = '', ac = 0;
      const llega = new Set();
      pts.forEach((q, j) => {
        if (!j) { d = `M${r1(q.x)} ${r1(q.y)}`; if (vivo.pf[p.k] > 0) llega.add(q.f.i); return; }
        const l = largos[j];
        if (ac + l <= hasta_ + 1e-6) { d += `L${r1(q.x)} ${r1(q.y)}`; llega.add(q.f.i); }
        else if (ac < hasta_) { const t = (hasta_ - ac) / l, a = pts[j - 1]; d += `L${r1(lerp(a.x, q.x, t))} ${r1(lerp(a.y, q.y, t))}`; }
        ac += l;
      });
      p.linea.setAttribute('d', pts.length > 1 && hasta_ > 0 ? d : '');
      p.nudos.forEach((c, i) => { const q = pts.find(z => z.f.i === i); if (q && llega.has(i)) { c.setAttribute('cx', r1(q.x)); c.setAttribute('cy', r1(q.y)); opac(c, 1); } else { c.setAttribute('cx', 0); c.setAttribute('cy', 0); opac(c, 0); } });
    });
    /* los recuadros del foco */
    const q = vivo.foco, fq = q && q.fila ? filas.find(f => f.k === q.fila) : null;
    const vis = filas.filter(f => vivo.vis[f.k]), a = fq || vis[0] || filas[0], b = fq || vis[vis.length - 1] || filas[nF - 1];
    const ya = a.y - FH / 2 + 3, yb = b.y + FH / 2 - 3;
    focos.forEach(r => cajaFoco(r, 0, 0, 0, 0));
    if (q && q.parte === 'fila') cajaFoco(focos[0], 2, ya, W - 2, yb);
    else if (q && q.parte === 'casillas') cajaFoco(focos[0], x0 - 4, ya, x1 + 4, yb);
    else if (q && q.parte === 'registra' && conReg) cajaFoco(focos[0], xR - 10, fq || !rotReg ? ya : yCab - 22, xR + RW + 10, yb);
    else if (q && q.parte === 'concepto' && tCon) cajaFoco(focos[0], (x0 + x1) / 2 - wCon / 2 - 18, yCon - 28, (x0 + x1) / 2 + wCon / 2 + 18, yCon + 28);
    else if (q && q.parte === 'extremos') {
      const wi = fq ? fq.wI : wI, wd = fq ? fq.wD : wD, hI = fq ? Math.max(1, fq.rI.length) * LHE / 2 + 10 : 0, hD = fq ? Math.max(1, fq.rD.length) * LHE / 2 + 10 : 0;
      if (wi) cajaFoco(focos[0], x0 - 22 - wi - 12, fq ? fq.y - hI : ya, x0 - 10, fq ? fq.y + hI : yb);
      if (wd) cajaFoco(focos[1], x1 + 10, fq ? fq.y - hD : ya, x1 + 22 + wd + 12, fq ? fq.y + hD : yb);
    }
  };

  /* ---------- arrastrar: guiada hasta su último estado con marca=; después queda libre ---------- */
  const arr = { mano: {}, clave: '', tween: null, quien: null, oyentes: new Set(), ultimo: null };
  const ESTATICO_E = new URLSearchParams(location.search).has('estatico');
  const claveEst = () => { try { const e = M.estado(); return e.diapositiva + '.' + e.paso; } catch (err) { return ''; } };
  const hayMano = () => Object.keys(arr.mano).length > 0;
  const idM = m => m.p.k + '|' + m.i;
  const efectivo = () => { if (!st || !hayMano()) return st; const s = clon(st); personas.forEach(p => p.m.forEach(m => { if (arr.mano[idM(m)] != null) s.m[p.k][m.i] = arr.mano[idM(m)]; })); return s; };
  const libreDe = (s, m) => !!s && s.puesto && s.arr.includes(m.p.k) && s.ver && s.aten !== 'todo' && s.vis[m.f.k] && s.m[m.p.k][m.i] != null && s.n >= m.p.ultimo;
  const calculo = () => {
    const s = efectivo() || inicial, vals = Object.fromEntries(personas.map(p => [p.k, s.m[p.k].slice()]));
    const media = l => { const x = l.filter(v => v != null); return x.length ? +(x.reduce((a, b) => a + b, 0) / x.length).toFixed(6) : null; };
    return { tipo: 'numerica', filas: filas.map(f => f.k), valores: vals, registros: Object.fromEntries(personas.map(p => [p.k, s.m[p.k].map(v => v == null ? null : textoDe(v))])),
      medias: Object.fromEntries(personas.map(p => [p.k, media(s.m[p.k])])),
      diferencias: nP === 2 ? filas.map((f, i) => { const a = s.m[personas[0].k][i], b = s.m[personas[1].k][i]; return a == null || b == null ? null : +Math.abs(a - b).toFixed(6); }) : null };
  };
  const emitir = (m, v, origen, final) => {
    const d = { valor: red(v), indice: Math.round(idx(red(v))), posicion: v, texto: textoDe(red(v)), persona: m.p.k, fila: m.f.k,
      origen, final, instantaneo: !!M.instantaneo, perilla: fig, figura: fig, valores: calculo().valores };
    arr.ultimo = d;
    arr.oyentes.forEach(fn => { try { fn(d.valor, d); } catch (err) { console.error(err); } });
    fig.dispatchEvent(new CustomEvent('motor:perilla', { detail: d, bubbles: true }));
  };
  const cambio = () => fig.dispatchEvent(new CustomEvent('escala:cambio', { bubbles: true, detail: Object.assign(calculo(), { figura: fig }) }));
  const todasM = personas.flatMap(p => p.m);
  const ponerLibre = (m, v, latir) => {
    v = v && !(M.lectura || M.leyendo);
    m.libre = v;
    m.g.classList.toggle('libre', v);
    if (v) { m.g.setAttribute('data-interactivo', ''); m.g.setAttribute('tabindex', '0'); } else { m.g.removeAttribute('data-interactivo'); m.g.removeAttribute('tabindex'); }
    const alguna = personas.some(q => q.m[m.i].libre);
    m.f.pista.setAttribute('data-libre', alguna ? 'si' : 'no');
    if (alguna) m.f.pista.setAttribute('data-interactivo', ''); else m.f.pista.removeAttribute('data-interactivo');
    if (v && latir && !M.instantaneo && !PRUEBA && !ESTATICO_E && fig.closest('.diapositiva.on, section.secuencia.on')) {
      m.g.classList.add('recien');
      gsap.delayedCall(.7, () => m.g.classList.remove('recien'));
    }
  };
  const soltarArr = () => { if (arr.tween) { arr.tween.kill(); arr.tween = null; } };
  const ponerMano = (m, v, final) => {
    v = red(v);
    arr.mano[idM(m)] = v; arr.clave = claveEst();
    vivo.v[m.p.k][m.i] = v;
    pintar();
    emitir(m, v, 'mano', final);
    if (final) cambio();
  };
  /* lo hecho a mano dura hasta el próximo cambio de paso: las marcas vuelven a su valor */
  const volverArr = () => {
    soltarArr();
    if (!hayMano() || !st) return;
    const ms = todasM.filter(m => arr.mano[idM(m)] != null && st.m[m.p.k][m.i] != null), o = { f: 0 }, desde = Object.assign({}, arr.mano);
    const poner = f => { ms.forEach(m => { vivo.v[m.p.k][m.i] = lerp(desde[idM(m)], st.m[m.p.k][m.i], f); }); pintar(); };
    const cerrar = () => { arr.tween = null; arr.mano = {}; poner(1); ms.forEach(m => emitir(m, st.m[m.p.k][m.i], 'vuelta', true)); cambio(); };
    if (M.instantaneo || !fig.closest('.diapositiva.on, section.secuencia.on')) { cerrar(); return; }
    arr.tween = gsap.to(o, { f: 1, duration: .6, ease: MOV.cambio, onUpdate: () => poner(o.f), onComplete: cerrar });
  };
  const x_ = { libre: null };
  {
    const aValor = e => { const mt = svg.getScreenCTM(); if (!mt || !mt.a) return null; return de + (((e.clientX - mt.e) / mt.a - x0) / cw - .5) * salto; };
    const actual = m => arr.mano[idM(m)] ?? st.m[m.p.k][m.i];
    const empezar = (m, el, e) => {
      e.preventDefault(); e.stopPropagation();
      soltarArr(); pararLibre(x_);
      arr.quien = m; m.g.classList.add('arrastrando');
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* sin captura, sigue con los eventos del elemento */ }
      const v = aValor(e);
      if (v != null) ponerMano(m, v, false);
    };
    const mover = e => { if (!arr.quien) return; const v = aValor(e); if (v != null) ponerMano(arr.quien, v, false); };
    const soltar = e => {
      const m = arr.quien;
      if (!m) return;
      arr.quien = null; m.g.classList.remove('arrastrando');
      const v = aValor(e);
      ponerMano(m, v != null ? v : arr.mano[idM(m)], true);
      m.g.blur();
    };
    const oir = (el, cual) => {
      el.addEventListener('pointerdown', e => { if (e.button > 0) return; const m = cual(e); if (m) empezar(m, el, e); });
      el.addEventListener('pointermove', mover);
      el.addEventListener('pointerup', soltar);
      el.addEventListener('pointercancel', soltar);
      el.addEventListener('click', e => { if (todasM.some(q => q.libre)) e.stopPropagation(); });
    };
    todasM.forEach(m => {
      oir(m.g, () => m.libre ? m : null);
      /* con el teclado: las flechas mueven la marca un salto (con Mayús, cinco); Inicio y Fin, a los extremos */
      m.g.addEventListener('keydown', e => {
        if (!m.libre) return;
        const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        let v = null;
        if (s) v = actual(m) + s * pasoArr * (e.shiftKey ? 5 : 1);
        else if (e.key === 'Home') v = de;
        else if (e.key === 'End') v = hasta;
        else if (e.key === 'Escape' || e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); m.g.blur(); return; }
        if (v == null) return;
        e.stopPropagation(); e.preventDefault();
        soltarArr();
        ponerMano(m, v, true);
      });
    });
    /* un toque en la pista de una fila lleva ahí su marca libre más cercana */
    filas.forEach((f, i) => oir(f.pista, e => {
      const libres = personas.map(p => p.m[i]).filter(m => m.libre), v = aValor(e);
      if (!libres.length || v == null) return null;
      return libres.reduce((a, m) => Math.abs(actual(m) - v) < Math.abs(actual(a) - v) ? m : a);
    }));
    document.addEventListener('motor:cambio', () => {
      if (!hayMano() || arr.clave === claveEst()) return;
      queueMicrotask(() => { if (hayMano() && !arr.quien && arr.clave !== claveEst()) volverArr(); });
    });
  }

  /* ---------- de un estado al siguiente ---------- */
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const _ir = (s1, tl, at) => {
    let s0 = st;
    if (hayMano()) { s0 = efectivo(); soltarArr(); arr.mano = {}; }
    st = s1;
    const n = ATEN_D(), R = s => s.ver ? (s.aten === 'todo' ? n : 1) : 0;
    if (R(s0) !== R(s1)) tl.fromTo(raiz, { opacity: R(s0) }, { opacity: R(s1), duration: .4, immediateRender: false }, at);
    /* las filas que entran o salen (el perfil solo une las que se ven) */
    if (!igual(s0.vis, s1.vis)) tl.call(() => { vivo.vis = Object.assign({}, s1.vis); pintar(); }, null, at);
    /* los valores: una marca que entra se pone en su lugar antes de aparecer; la que cambia se desliza; la que sale se va */
    todasM.forEach(m => {
      const k = m.p.k, i = m.i, a = s0.m[k][i], b = s1.m[k][i];
      if (a == null && b != null) tl.call(() => { vivo.v[k][i] = b; pintar(); }, null, at);
      else if (a != null && b == null) tl.call(() => { vivo.v[k][i] = null; pintar(); }, null, at + .3);
      else if (a !== b) { const o = { v: a }; tl.fromTo(o, { v: a }, { v: b, duration: .8, ease: MOV.cambio, immediateRender: false, onUpdate: () => { vivo.v[k][i] = o.v; pintar(); } }, at); }
    });
    /* las opacidades: cada pieza va de la de su estado anterior a la del nuevo; lo que entra, en cascada de arriba abajo */
    piezas.forEach(z => {
      const a = z.op(s0, n), b = z.op(s1, n);
      if (a !== b) tl.fromTo(z.el, { opacity: a }, { opacity: b, duration: a === 0 ? .4 : .3, immediateRender: false }, at + (a === 0 ? z.tras(s0, s1) : 0));
    });
    /* el perfil se dibuja de arriba abajo (CONECTAR) */
    personas.forEach(p => {
      const a = s0.puesto && s0.perfil.includes(p.k), b = s1.perfil.includes(p.k);
      if (!a && b) {
        const o = { f: 0 }, t = at + (s0.puesto ? 0 : .3) + (entraMarca(s0, s1, p) ? nF * .12 + .25 : 0);
        tl.call(() => { vivo.pf[p.k] = 0; pintar(); }, null, at);
        tl.fromTo(o, { f: 0 }, { f: 1, duration: .9, ease: 'power1.inOut', immediateRender: false, onUpdate: () => { vivo.pf[p.k] = o.f; pintar(); } }, t);
      } else if (a && !b) tl.call(() => { vivo.pf[p.k] = 0; pintar(); }, null, at + .3);
    });
    /* el recuadro del foco: se va el anterior y entra el nuevo */
    if (!igual(s0.foco, s1.foco)) {
      let t = at;
      if (s0.foco) { tl.fromTo(gFoco, { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, at); t = at + .25; }
      tl.call(() => { vivo.foco = s1.foco; pintar(); }, null, t);
      if (s1.foco) tl.fromTo(gFoco, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, t);
    }
    tl.call(() => {
      todasM.forEach(m => { const l = libreDe(s1, m); if (l !== !!m.libre) ponerLibre(m, l, true); const b = s1.m[m.p.k][m.i]; if (b != null && s0.m[m.p.k][m.i] !== b) emitir(m, b, 'paso', true); });
      cambio();
    }, null, at + .85);
  };

  Object.assign(x_, {
    reset() {
      pararLibre(x_);
      soltarArr(); arr.mano = {}; arr.quien = null;
      st = clon(llanoS);
      vivo = nuevoVivo();
      todasM.forEach(m => { m.g.classList.remove('arrastrando', 'recien'); ponerLibre(m, false, false); m.g.removeAttribute('transform'); });
      gsap.set(raiz, { opacity: 1 });
      gsap.set(piezas.map(z => z.el), { opacity: 0 });
      gsap.set(gFoco, { opacity: 0 });
      pintar();
    },
    /* el concepto y las filas entran en cascada; después, el estado inicial */
    entrada(tl, at) { _ir(clon(inicial), tl, at); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); soltarArr(); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x_, tl, at, (t, a2) => _ir(siguiente(st, nn), t, a2)); },
    estado: () => clon(st),
    escuchar(fn) { arr.oyentes.add(fn); if (arr.ultimo) fn(arr.ultimo.valor, arr.ultimo); return () => arr.oyentes.delete(fn); },
    /* lleva la marca de una persona en una fila a un valor, como si se arrastrara (dura hasta el próximo cambio de paso) */
    poner(k, f, v) { const p = persona(k), q = fila(f); if (!p || !q || !st || st.m[p.k][q.i] == null) return; const val = num(v, NaN); if (Number.isFinite(val)) { soltarArr(); ponerMano(p.m[q.i], val, true); } },
    calculo,
    medidas: () => ({ ancho: W, alto: H, pista: [r1(x0), r1(x1)], filas: Object.fromEntries(filas.map(f => [f.k, r1(f.y)])), altoFila: FH, registra: conReg ? [r1(xR), r1(xR + RW)] : null })
  });
  return x_;
}

/* ======================= R. tabla esquema ======================= */
/* figure.tabla-esquema (11 dic 2026; GAP F de la Clase 3 de Estadística PUJ 2027-1). Una tabla que se escribe una vez en
   datos/esquemas.js y vuelve con data-esquema: arriba, una banda «campo: valor» y, debajo, columnas con una fila por
   caso (la ficha de la variable, la tabla de operacionalización, la tabla de especificaciones). Es HTML, de solo lectura:
   el texto se parte solo en su celda y la letra no cambia con el ancho. Los estados ponen columnas en tenue, un recuadro
   en el principal sobre una columna, una fila o un campo (lo demás al 60 %), hacen entrar filas, columnas o campos y
   llenan celdas.
   17 dic 2026 (Clase 6 de Estadística PUJ 2027-1, la tabla que gana columnas: categoría → f → f/N → %): orden=<columna>
   desc|asc|original como estado (ORDENAR: las filas viajan a su puesto; la fila «total» y data-fijas se quedan) y
   data-contar="si|<columnas>" (ESCALAR: las cifras cuentan al llenarse). Sin esas opciones, todo igual. */
M.componente('figure.tabla-esquema', fig => {
  const op = base(fig, 'tabla-esquema');
  if (!op) return null;
  const quien = quienEs('tabla-esquema', fig);
  const llano = s => sinTags(String(s ?? '')).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  /* «Concepto | Definición», «concepto=Concepto | …» o [{ clave, nombre }] */
  const partes = (v, pre) => {
    v = leer(v);
    if (v == null) return [];
    const l = Array.isArray(v) ? v : String(v).split('|').map(s => s.trim()).filter(Boolean);
    return l.map((o, i) => {
      let k, nombre;
      if (o && typeof o === 'object') { nombre = String(o.nombre ?? o.clave ?? ''); k = String(o.clave ?? nombreClase(sinTags(nombre))); }
      else { const m = String(o).match(/^([\w-]+)\s*=\s*(.+)$/); nombre = m ? m[2].trim() : String(o); k = m ? m[1] : nombreClase(sinTags(nombre)); }
      return { i, id: pre + ':' + k, k, cls: nombreClase(k), nombre };
    });
  };
  const campos = partes(op('banda'), 'b'), cols = partes(op('columnas'), 'c');
  if (!cols.length) { avisar(`${quien}: faltan las columnas (data-columnas="Pregunta | Opciones | …", o columnas en su esquema)`); return null; }
  const filas = (() => {
    const v = leer(op('filas') ?? 3);
    if (typeof v === 'number' || /^\d+$/.test(String(v).trim())) return Array.from({ length: Math.max(1, +v) }, (_, i) => ({ i, id: 'f:' + (i + 1), k: String(i + 1), cls: String(i + 1) }));
    return partes(Array.isArray(v) ? v : String(v).includes('|') ? v : String(v).trim().split(/\s+/).join('|'), 'f');
  })();
  /* a quién nombra un estado: la clave o el nombre de un campo o una columna; una fila por su número, «f2» o su clave */
  const REF = new Map();
  const anotar = (r, id) => { r = String(r).toLowerCase(); if (r && !REF.has(r)) REF.set(r, id); };
  campos.forEach(c => [c.k, c.cls, llano(c.nombre)].forEach(r => anotar(r, c.id)));
  cols.forEach(c => [c.k, c.cls, llano(c.nombre)].forEach(r => anotar(r, c.id)));
  filas.forEach(f => [f.k, f.cls, 'f' + (f.i + 1), String(f.i + 1)].forEach(r => anotar(r, f.id)));
  const TODO = [...campos, ...cols, ...filas].map(o => o.id);
  const ref = (t, callar) => { const r = REF.get(String(t).toLowerCase().trim()) || REF.get(llano(t)); if (!r && !callar) avisar(`${quien}: «${t}» no es un campo (${campos.map(c => c.k).join(', ') || 'no hay'}), una columna (${cols.map(c => c.k).join(', ')}) ni una fila (1 a ${filas.length})`); return r || null; };
  const lista = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    const out = [];
    s.split(/[\s,]+/).filter(Boolean).forEach(t => {
      if (/^tod[oa]s?$/i.test(t)) out.push(...TODO);
      else if (/^banda$/i.test(t)) out.push(...campos.map(c => c.id));
      else if (/^columnas$/i.test(t)) out.push(...cols.map(c => c.id));
      else if (/^filas$/i.test(t)) out.push(...filas.map(f => f.id));
      else { const r = ref(t); if (r) out.push(r); }
    });
    return [...new Set(out)];
  };
  /* los textos: «fila:columna:texto» o «campo:texto» (varios con «;»), una ruta a un texto, o un objeto
     { campo: texto, fila: { columna: texto } } (o una lista de filas [{ columna: texto }]). «no» los quita */
  const leerTexto = t => { t = String(t ?? '').trim(); if (/^no$/i.test(t)) return ''; if (RUTA.test(t)) { const r = leer(t); return r == null ? '' : String(r); } return t; };
  const celdaId = (f, c) => f + '|' + c;
  const textos = v => {
    const out = {};
    if (v == null) return out;
    let x = typeof v === 'string' ? v.trim() : v;
    if (typeof x === 'string' && (RUTA.test(x) || /^[{[]/.test(x))) x = leer(x);
    const fila = (fid, o) => { for (const c in o) { const cid = ref(c); if (cid && cid[0] === 'c') out[celdaId(fid, cid)] = leerTexto(o[c]); } };
    if (Array.isArray(x)) { x.forEach((o, i) => { if (filas[i] && o && typeof o === 'object') fila(filas[i].id, o); }); return out; }
    if (x && typeof x === 'object') {
      for (const r in x) { const id = ref(r); if (!id) continue; if (id[0] === 'b') out[id] = leerTexto(x[r]); else if (id[0] === 'f' && x[r] && typeof x[r] === 'object') fila(id, x[r]); }
      return out;
    }
    const s = String(x ?? '').trim();
    if (!s) return out;
    if (/^no$/i.test(s)) { campos.forEach(c => { out[c.id] = ''; }); filas.forEach(f => cols.forEach(c => { out[celdaId(f.id, c.id)] = ''; })); return out; }
    s.split(/;(?=\s*[\w-]+\s*:)/).forEach(parte => {
      const i = parte.indexOf(':');
      if (i < 1) { avisar(`${quien}: «${parte.trim()}» va como «fila:columna:texto» o «campo:texto»`); return; }
      const id = ref(parte.slice(0, i).trim()), resto = parte.slice(i + 1);
      if (!id) return;
      if (id[0] === 'b') { out[id] = leerTexto(resto); return; }
      const j = resto.indexOf(':'), cid = j > 0 ? ref(resto.slice(0, j).trim()) : null;
      if (id[0] !== 'f' || !cid || cid[0] !== 'c') { avisar(`${quien}: «${parte.trim()}» va como «fila:columna:texto» o «campo:texto»`); return; }
      out[celdaId(id, cid)] = leerTexto(resto.slice(j + 1));
    });
    return out;
  };

  /* ---------- orden de las filas y cifras que cuentan (17 dic 2026; Clase 6 de Estadística PUJ 2027-1) ----------
     orden=<columna> desc|asc (u original): las filas viajan a su puesto según la cifra de esa columna (ORDENAR); las filas
     fijas (data-fijas; por defecto la que se llama «total») no se mueven. data-contar="si|<columnas>": al llenarse, una
     celda con cifra cuenta desde 0 (o desde la cifra que tenía) hasta su valor, fila por fila (ESCALAR) */
  const ordenTE = v => {
    const t = String(v ?? '').trim();
    if (!t || /^(original|no|natural)$/i.test(t)) return null;
    const [c, d] = t.split(/\s+/), cid = ref(c);
    if (!cid || cid[0] !== 'c') { avisar(`${quien}: orden=«${t}» va como «<columna> desc» o «original»`); return null; }
    return { c: cid, dir: /^(asc|menor)/i.test(d || '') ? 'asc' : 'desc' };
  };
  const fijas = new Set(op('fijas') != null ? lista(op('fijas')).filter(id => id[0] === 'f') : filas.filter(f => /^total$/i.test(f.k) || /^total$/i.test(f.cls)).map(f => f.id));
  const cifraTE = t => { const m = sinTags(String(t ?? '')).match(/^(\D*?)([−-]?\d+(?:[.,]\d+)?)(\D*)$/); return m ? { pre: m[1], v: M.numero(m[2]), d: M.decimales(m[2]), suf: m[3] } : null; };
  const contarCols = (() => { const v = op('contar'); if (v == null || !si(v, true)) return new Set(); return /^(si|tod[oa]s?|true)$/i.test(String(v).trim()) ? new Set(cols.map(c => c.id)) : new Set(lista(v).filter(id => id[0] === 'c')); })();
  /* el puesto (0, 1, …) de cada fila en el estado s */
  const puestosTE = s => {
    const out = {}, txt = s.txt || {};
    filas.forEach(f => { out[f.id] = f.i; });
    if (!s.orden) return out;
    const mov = filas.filter(f => !fijas.has(f.id)), lugares = mov.map(f => f.i);
    const val = f => { const c = cifraTE(txt[celdaId(f.id, s.orden.c)]); return c && Number.isFinite(c.v) ? c.v : null; };
    mov.slice().sort((a, b) => { const va = val(a), vb = val(b); if (va == null || vb == null) return va == null && vb == null ? a.i - b.i : va == null ? 1 : -1; return (s.orden.dir === 'asc' ? va - vb : vb - va) || a.i - b.i; })
      .forEach((f, k) => { out[f.id] = lugares[k]; });
    return out;
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['tenue', 'foco', 'entra', 'sale', 'llenar', 'ver', 'orden'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'orden') o.orden = ordenTE(v) || 'original';
      else if (k === 'llenar') o.txt = textos(v);
      else if (k === 'ver') o.ver = si(v, true);
      else o[k] = lista(v);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const inicial = { ver: true, tenue: lista(op('tenue')), foco: lista(op('foco')), ocultos: lista(op('ocultos')), txt: textos(op('llenar') ?? op('datos')) };
  { const o0 = op('orden') != null ? ordenTE(op('orden')) : null; if (o0) inicial.orden = o0; }
  const siguiente = (s0, e) => {
    const s = clon(s0);
    if (e.orden) { if (e.orden === 'original') delete s.orden; else s.orden = e.orden; }
    if (e.tenue) s.tenue = e.tenue;
    if (e.foco) { s.foco = e.foco; s.tenue = s.tenue.filter(id => !e.foco.includes(id)); }   /* lo que toma el foco deja de ser tenue */
    if (e.entra) s.ocultos = s.ocultos.filter(id => !e.entra.includes(id));
    if (e.sale) s.ocultos = [...new Set([...s.ocultos, ...e.sale])];
    if (e.txt) Object.assign(s.txt, e.txt);
    if (e.ver != null) s.ver = e.ver;
    return s;
  };

  /* ---------- el HTML ---------- */
  const nuevo = (tag, cls, padre) => { const e = document.createElement(tag); if (cls) e.className = cls; padre.append(e); return e; };
  [...fig.children].forEach(c => { if (!c.matches('script, figcaption')) c.remove(); });
  fig.classList.add('d-tabla-esquema');
  const raiz = nuevo('div', 'te-raiz', fig);
  const figcap = fig.querySelector(':scope > figcaption');
  if (figcap) fig.append(figcap);
  const anchoOp = num(op('ancho'), 0), letra = Math.max(LETRA_MIN, num(op('letra'), 28)), lineas = Math.max(1, Math.round(num(op('lineas'), 1)));
  if (anchoOp) raiz.style.maxWidth = anchoOp + 'px';
  raiz.style.setProperty('--te-letra', letra + 'px');
  raiz.style.setProperty('--te-lineas', String(lineas));
  const U = [];                                             /* las unidades: cada campo, cada encabezado y cada celda */
  const unidad = (el, datos) => { const caja = nuevo('div', 'te-celda', el), txt = nuevo('span', 'te-texto', caja); el.dataset.tenue = 'no'; el.dataset.foco = 'no'; el.dataset.borde = ''; const u = Object.assign({ el, caja, txt }, datos); U.push(u); return u; };
  if (campos.length) {
    const dl = nuevo('div', 'te-banda', raiz);
    campos.forEach(c => {
      const el = nuevo('div', `te-campo b-${c.cls}`, dl), caja = nuevo('div', 'te-celda', el);
      nuevo('span', 'te-nombre', caja).innerHTML = M.t(c.nombre);
      const txt = nuevo('span', 'te-texto', caja);
      el.dataset.tenue = 'no'; el.dataset.foco = 'no'; el.dataset.borde = '';
      U.push({ el, caja, txt, campo: c.id, id: c.id });
    });
  }
  const tabla = nuevo('table', 'te-tabla', raiz);
  /* data-traspuesta="si" (22 dic 2026; estilo «a los lados», fase 2): los mismos datos, girados. Cada columna pasa a ser un
     renglón, con su nombre a la izquierda, y cada fila (cada caso), una columna, así un caso se lee de arriba abajo. Los
     estados nombran lo mismo que antes; data-anchos trae entonces el ancho de los nombres y el de cada caso */
  const tras = si(op('traspuesta'), false);
  if (tras) tabla.classList.add('te-traspuesta');
  const anchos = numeros(op('anchos'));
  if (anchos.length === (tras ? filas.length + 1 : cols.length)) { const tot = anchos.reduce((a, b) => a + b, 0) || 1, cg = nuevo('colgroup', '', tabla); anchos.forEach(a => { nuevo('col', '', cg).style.width = r1(a / tot * 100) + '%'; }); }
  if (tras) {
    const tb = nuevo('tbody', '', tabla);
    filas.forEach(f => { f.els = []; });
    cols.forEach(c => {
      const tr = nuevo('tr', `c-${c.cls}`, tb), th = nuevo('th', `c-${c.cls}`, tr);
      th.scope = 'row';
      const u = unidad(th, { col: c.id, fila: null, gi: c.i, gj: 0, id: 'h|' + c.id }); u.txt.innerHTML = M.t(c.nombre); u.fijo = true;
      filas.forEach(f => { const td = nuevo('td', `c-${c.cls} f-${f.cls}`, tr); f.els.push(td); unidad(td, { col: c.id, fila: f.id, gi: c.i, gj: f.i + 1, id: celdaId(f.id, c.id) }); });
    });
  } else {
  const trH = nuevo('tr', '', nuevo('thead', '', tabla));
  cols.forEach(c => { const th = nuevo('th', `c-${c.cls}`, trH); th.scope = 'col'; const u = unidad(th, { col: c.id, fila: null, gi: 0, gj: c.i, id: 'h|' + c.id }); u.txt.innerHTML = M.t(c.nombre); u.fijo = true; });
  const tbody = nuevo('tbody', '', tabla);
  filas.forEach(f => { const tr = nuevo('tr', `f-${f.cls}`, tbody); f.els = [tr]; cols.forEach(c => unidad(nuevo('td', `c-${c.cls}`, tr), { col: c.id, fila: f.id, gi: f.i + 1, gj: c.i, id: celdaId(f.id, c.id) })); });
  }
  const rejilla = {};
  U.forEach(u => { if (u.col) rejilla[u.gi + ',' + u.gj] = u; });

  /* ---------- lo que se ve en cada estado ---------- */
  const vista = s => {
    const F = new Set(s.foco), T = new Set(s.tenue), O = new Set(s.ocultos), hay = F.size > 0, v = {};
    const en = (u, C) => !!u && (u.campo ? C.has(u.campo) : C.has(u.col) || (u.fila != null && C.has(u.fila)));
    /* con orden=, los vecinos de una celda son los de su puesto */
    let rej = rejilla, gi = u => u.gi, gj = u => u.gj;
    if (s.orden) { const q = puestosTE(s), g = u => u.fila ? q[u.fila] + 1 : tras ? u.gj : u.gi; if (tras) gj = g; else gi = g; rej = {}; U.forEach(u => { if (u.col) rej[gi(u) + ',' + gj(u)] = u; }); }
    U.forEach(u => {
      const foco = en(u, F);
      let borde = '';
      if (foco && u.campo) borde = 'abid';
      else if (foco) borde = [['a', -1, 0], ['b', 1, 0], ['i', 0, -1], ['d', 0, 1]].filter(([, di, dj]) => !en(rej[(gi(u) + di) + ',' + (gj(u) + dj)], F)).map(l => l[0]).join('');
      v[u.id] = { oculto: en(u, O), foco, aten: hay && !foco, tenue: en(u, T), borde, txt: u.fijo ? null : (s.txt[u.id] || '') };
    });
    return v;
  };
  let st = null;
  const marcar = (u, b) => { u.el.dataset.tenue = b.tenue ? 'si' : 'no'; u.el.dataset.foco = b.foco ? 'si' : 'no'; u.el.dataset.borde = b.borde; };
  const escribir = (u, t) => { u.txt.innerHTML = t ? M.t(t) : ''; };
  const OP = (b, n) => b.oculto ? 0 : b.aten ? n : 1;
  /* cuánto se corre cada fila (px) para quedar en su puesto del estado s */
  const EJE = tras ? 'x' : 'y';                             /* traspuesta, los casos viajan a los lados */
  const desplTE = s => {
    const q = puestosTE(s), out = {};
    const lug = tras ? 'offsetLeft' : 'offsetTop', tam = tras ? 'offsetWidth' : 'offsetHeight';
    let y = Math.min(...filas.map(f => f.els[0][lug]));
    filas.slice().sort((a, b) => q[a.id] - q[b.id]).forEach(f => { out[f.id] = y - f.els[0][lug]; y += f.els[0][tam]; });
    return out;
  };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n = ATEN_D(), v0 = vista(s0), v1 = vista(s1);
    if (s0.ver !== s1.ver) tl.fromTo(raiz, { opacity: s0.ver ? 1 : 0 }, { opacity: s1.ver ? 1 : 0, duration: .45, immediateRender: false }, at);
    /* ORDENAR: cada fila viaja a su puesto (se mide al animar, con la tabla ya a la vista) */
    const q0 = puestosTE(s0), q1 = puestosTE(s1);
    filas.forEach(f => { if (q0[f.id] !== q1[f.id] || (s0.orden && s1.orden && s0.orden.c !== s1.orden.c)) tl.fromTo(f.els, { [EJE]: () => desplTE(s0)[f.id] }, { [EJE]: () => desplTE(s1)[f.id], duration: .8, ease: MOV.cambio, immediateRender: false }, at); });
    /* ESCALAR: las celdas que cuentan, fila por fila en el orden en que se ven */
    const cuentan = U.filter(u => !u.fijo && u.fila && contarCols.has(u.col) && v0[u.id].txt !== v1[u.id].txt && cifraTE(v1[u.id].txt));
    const rangos = [...new Set(cuentan.map(u => q1[u.fila]))].sort((a, b) => a - b);
    U.forEach(u => {
      const a = v0[u.id], b = v1[u.id];
      if (a.tenue !== b.tenue || a.foco !== b.foco || a.borde !== b.borde) tl.call(marcar, [u, b], at + .05);
      if (OP(a, n) !== OP(b, n)) tl.fromTo(u.caja, { opacity: OP(a, n) }, { opacity: OP(b, n), duration: .45, immediateRender: false }, at);
      if (cuentan.includes(u)) {
        const c1 = cifraTE(b.txt), c0 = cifraTE(a.txt), desde = c0 && c0.pre === c1.pre && c0.suf === c1.suf ? c0.v : 0, dec = Math.max(c1.d, c0 ? c0.d : 0);
        const pinta = o => { u.txt.innerHTML = o.v === c1.v ? M.t(b.txt) : c1.pre + M.fmt(o.v, dec) + c1.suf; };
        moverDatos(tl, at + rangos.indexOf(q1[u.fila]) * .22, { v: desde }, { v: c1.v }, pinta, .7);
      } else if (!u.fijo && a.txt !== b.txt) {
        if (a.txt) tl.fromTo(u.txt, { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, at);
        const t = at + (a.txt ? .25 : 0);
        tl.call(escribir, [u, b.txt], t);
        if (b.txt) tl.fromTo(u.txt, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, t);
      }
    });
    tl.call(() => fig.dispatchEvent(new CustomEvent('tabla:cambio', { bubbles: true, detail: Object.assign(x.estado(), { figura: fig }) })), null, at + .5);
  };
  /* la letra con el estilo «a los lados»: 34 px o, si la tabla llena no cabe, la más grande que quepa (nunca menos que la suya).
     Se mide con el texto más largo que cada celda llega a tener en sus estados */
  if (LADOS && letra < PISO_LADOS) {
    const largo = {};
    let s = inicial;
    [null, ...estados].forEach(e => { if (e) s = siguiente(s, e); for (const id in s.txt) if (String(s.txt[id] || '').length > String(largo[id] || '').length) largo[id] = s.txt[id]; });
    U.forEach(u => { if (!u.fijo) u.txt.innerHTML = largo[u.id] ? M.t(largo[u.id]) : ''; });
    const esc = fig.closest('.escenario'), diap = fig.closest('.diapositiva, .secuencia'), e = (diap ? diap.getBoundingClientRect().width / 1920 : 1) || 1;
    const cabeEn = () => {
      if (U.some(u => { const t = u.txt.getBoundingClientRect(), c = u.el.getBoundingClientRect(); return t.width && t.right > c.right + 1; })) return false;
      const b = raiz.getBoundingClientRect();
      if (!esc) return !diap || (b.bottom - diap.getBoundingClientRect().top) / e <= 1000;
      const f = fig.getBoundingClientRect();
      return b.bottom <= f.bottom + 1;
    };
    const cabe = () => {
      if (!esc) return cabeEn();
      const antes = esc.getAttribute('style');
      const ok = cajasEsc(fig, esc).every(([w, h]) => { esc.style.width = w + 'px'; esc.style.height = h + 'px'; return cabeEn(); });
      if (antes == null) esc.removeAttribute('style'); else esc.setAttribute('style', antes);
      return ok;
    };
    let l = PISO_LADOS;
    for (; l > letra; l--) { raiz.style.setProperty('--te-letra', l + 'px'); if (cabe()) break; }
    raiz.style.setProperty('--te-letra', l + 'px');
    U.forEach(u => { if (!u.fijo) u.txt.innerHTML = ''; });
  }
  const nombreDe = id => { const o = [...campos, ...cols, ...filas].find(q => q.id === id); return o ? o.k : id; };
  const x = { libre: null };
  Object.assign(x, {
    /* queda ya en su estado inicial (sin verse): la entrada solo la muestra, así lo oculto no asoma */
    reset() {
      pararLibre(x);
      st = clon(inicial);
      const n = ATEN_D(), v = vista(st);
      gsap.set(raiz, { opacity: 0, y: 0 });
      U.forEach(u => { const b = v[u.id]; marcar(u, b); gsap.set(u.caja, { opacity: OP(b, n) }); gsap.set(u.txt, { opacity: 1 }); if (!u.fijo) escribir(u, b.txt); });
      if (inicial.orden) { const d = desplTE(st); filas.forEach(f => gsap.set(f.els, { [EJE]: d[f.id] })); }
      else if (fijas.size || contarCols.size || estados.some(e => e.orden)) gsap.set(filas.flatMap(f => f.els), { clearProps: 'transform' });
    },
    entrada(tl, at) {
      tl.fromTo(raiz, { opacity: 0, y: 14 }, { opacity: inicial.ver ? 1 : 0, y: 0, duration: .6, ease: MOV.entrada, immediateRender: false }, at);
      if (inicial.orden) filas.forEach(f => tl.set(f.els, { [EJE]: () => desplTE(inicial)[f.id] }, at));
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a2) => _ir(siguiente(st, nn), t, a2)); },
    estado: () => {
      const s = clon(st || inicial), celdas = {};
      for (const id in s.txt) { if (!s.txt[id]) continue; const [a, b] = id.split('|'); if (b) (celdas[nombreDe(a)] = celdas[nombreDe(a)] || {})[nombreDe(b)] = s.txt[id]; else celdas[nombreDe(a)] = s.txt[id]; }
      const q = puestosTE(s);
      return { tenue: s.tenue.map(nombreDe), foco: s.foco.map(nombreDe), ocultos: s.ocultos.map(nombreDe), textos: celdas, ver: s.ver,
        orden: s.orden ? nombreDe(s.orden.c) + ' ' + s.orden.dir : 'original', filas: filas.slice().sort((a, b) => q[a.id] - q[b.id]).map(f => f.k) };
    }
  });
  return x;
});

/* ======================= R2. párrafo que se arma ======================= */
/* figure.parrafo (17 dic 2026; Clase 6 de Estadística PUJ 2027-1). El párrafo que se arma (esquema de la meta): frases
   con huecos «{hueco}» que se llenan con su cifra, escritas una vez en datos/esquemas.js y de vuelta con data-esquema.
   Las frases van en bloques (cada uno con su título opcional y sus frases seguidas en un párrafo). Los estados hacen
   entrar frases (entra=), llenan huecos (llenar=hueco:texto) y ponen el foco: la frase que entra o se llena queda al
   100 % y las ya vistas bajan al 60 % (foco= lo fija a mano; foco=no, todas al 100 %). Es HTML, de solo lectura: el
   texto se parte solo y la letra (data-letra, 34 por defecto) no baja de 26. Sirve para el reporte de cualquier
   resultado (las Clases 7 a 10, el párrafo que suma frases). */
M.componente('figure.parrafo', fig => {
  const op = base(fig, 'parrafo');
  if (!op) return null;
  const quien = quienEs('parrafo', fig);
  /* bloques: [{ clave, titulo, frases: [{ clave, texto } o texto] }]; o solo frases (un bloque, con data-titulo) */
  let nF = 0;
  const frasesDe = l => (Array.isArray(l) ? l : listaBarra(l)).filter(o => o != null && o !== '').map(o => {
    nF++;
    const obj = o && typeof o === 'object', k = obj && o.clave != null ? String(o.clave) : 'f' + nF;
    return { k, cls: nombreClase(k), texto: String(obj ? o.texto ?? '' : o), i: nF - 1, id: 'f:' + k };
  });
  const bl = leer(op('bloques'));
  const bloques = Array.isArray(bl) && bl.length
    ? bl.map((b, i) => { const k = String(b.clave ?? 'b' + (i + 1)); return { k, cls: nombreClase(k), titulo: b.titulo != null ? String(b.titulo) : '', lineas: si(b.lineas, false), frases: frasesDe(leer(b.frases) ?? []) }; })
    : [{ k: 'b1', cls: 'b1', titulo: op('titulo') != null ? String(op('titulo')) : '', lineas: si(op('lineas'), false), frases: frasesDe(leer(op('frases')) ?? []) }];
  const F = bloques.flatMap(b => b.frases.map(f => Object.assign(f, { b })));
  if (!F.length) { avisar(`${quien}: faltan las frases (data-frases, o frases o bloques en su esquema)`); return null; }
  const HUECOS = new Set();
  F.forEach(f => { f.huecos = [...f.texto.matchAll(/\{([\w-]+)\}/g)].map(m => m[1]); f.huecos.forEach(h => HUECOS.add(h)); });
  /* a quién nombra un estado: una frase (su clave o su número), un bloque (sus frases) o todas */
  const REF = new Map();
  const anotar = (r, ids) => { r = String(r).toLowerCase(); if (r && !REF.has(r)) REF.set(r, ids); };
  F.forEach((f, i) => [f.k, f.cls, String(i + 1), 'f' + (i + 1)].forEach(r => anotar(r, [f.id])));
  bloques.forEach(b => [b.k, b.cls].forEach(r => anotar(r, b.frases.map(f => f.id))));
  const lista = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[oa]s?$/i.test(s)) return F.map(f => f.id);
    const out = [];
    s.split(/[\s,]+/).filter(Boolean).forEach(t => { const r = REF.get(t.toLowerCase()); if (r) out.push(...r); else avisar(`${quien}: «${t}» no es una frase (${F.map(f => f.k).join(', ')}) ni un bloque (${bloques.map(b => b.k).join(', ')})`); });
    return [...new Set(out)];
  };
  /* los textos de los huecos: «hueco:texto; hueco:texto», una ruta a un objeto { hueco: texto } o el objeto; «no» los vacía */
  const leerTexto = t => { t = String(t ?? '').trim(); if (/^no$/i.test(t)) return ''; if (RUTA.test(t)) { const r = leer(t); return r == null ? '' : String(r); } return t; };
  const textos = v => {
    const out = {};
    if (v == null) return out;
    let x = typeof v === 'string' ? v.trim() : v;
    if (typeof x === 'string' && (RUTA.test(x) || /^[{[]/.test(x))) x = leer(x);
    if (x && typeof x === 'object') { for (const h in x) { if (HUECOS.has(h)) out[h] = leerTexto(x[h]); else avisar(`${quien}: «${h}» no es un hueco (${[...HUECOS].join(', ')})`); } return out; }
    const s = String(x ?? '').trim();
    if (!s) return out;
    if (/^no$/i.test(s)) { HUECOS.forEach(h => { out[h] = ''; }); return out; }
    s.split(/;(?=\s*[\w-]+\s*:)/).forEach(parte => {
      const i = parte.indexOf(':'), h = i > 0 ? parte.slice(0, i).trim() : '';
      if (!HUECOS.has(h)) { avisar(`${quien}: «${parte.trim()}» va como «hueco:texto» (${[...HUECOS].join(', ')})`); return; }
      out[h] = leerTexto(parte.slice(i + 1));
    });
    return out;
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['entra', 'sale', 'llenar', 'foco', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'llenar') o.txt = textos(v);
      else if (k === 'ver') o.ver = si(v, true);
      else o[k] = lista(v);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const auto = si(op('focoAuto'), true);
  const inicial = { ver: true, ocultas: lista(op('ocultas')), foco: lista(op('foco')), txt: textos(op('llenar')) };
  /* lo que entra o se llena toma el foco (si el estado no dice foco=) */
  const siguiente = (s0, e) => {
    const s = clon(s0), cambia = new Set();
    if (e.entra) { e.entra.forEach(id => { if (s.ocultas.includes(id)) cambia.add(id); }); s.ocultas = s.ocultas.filter(id => !e.entra.includes(id)); }
    if (e.sale) s.ocultas = [...new Set([...s.ocultas, ...e.sale])];
    if (e.txt) for (const h in e.txt) { if ((s.txt[h] || '') !== e.txt[h]) F.forEach(f => { if (f.huecos.includes(h)) cambia.add(f.id); }); s.txt[h] = e.txt[h]; }
    if (e.ver != null) s.ver = e.ver;
    if (e.foco) s.foco = e.foco;
    else if (auto && cambia.size) s.foco = [...cambia];
    return s;
  };

  /* ---------- el HTML ---------- */
  const nuevo = (tag, cls, padre) => { const e = document.createElement(tag); if (cls) e.className = cls; padre.append(e); return e; };
  [...fig.children].forEach(c => { if (!c.matches('script, figcaption')) c.remove(); });
  fig.classList.add('d-parrafo');
  const raiz = nuevo('div', 'pa-raiz', fig);
  const figcap = fig.querySelector(':scope > figcaption');
  if (figcap) fig.append(figcap);
  const anchoOp = num(op('ancho'), 0);
  if (anchoOp) raiz.style.maxWidth = anchoOp + 'px';
  raiz.style.setProperty('--pa-letra', Math.max(LETRA_MIN, num(op('letra'), 34)) + 'px');
  const HUE = {};
  bloques.forEach(b => {
    b.el = nuevo('div', `pa-bloque b-${b.cls}`, raiz);
    if (b.titulo) { b.tit = nuevo('p', 'pa-titulo', b.el); b.tit.innerHTML = M.t(b.titulo); }
    const p = nuevo('p', 'pa-texto' + (b.lineas ? ' lineas' : ''), b.el);
    b.frases.forEach((f, j) => {
      if (j) p.append(' ');
      f.el = nuevo('span', `pa-frase f-${f.cls}`, p);
      M.t(f.texto).split(/(\{[\w-]+\})/).filter(Boolean).forEach(t => {
        const m = t.match(/^\{([\w-]+)\}$/);
        if (!m) { nuevo('span', '', f.el).innerHTML = t; return; }
        const h = nuevo('span', `pa-hueco h-${nombreClase(m[1])} vacio`, f.el);
        h.dataset.hueco = m[1];
        (HUE[m[1]] = HUE[m[1]] || []).push(h);
      });
    });
  });

  /* ---------- lo que se ve en cada estado ---------- */
  let st = null;
  const OPF = (s, f, n) => s.ocultas.includes(f.id) ? 0 : s.foco.length && !s.foco.includes(f.id) ? n : 1;
  const OPB = (s, b, n) => Math.max(0, ...b.frases.map(f => s.ocultas.includes(f.id) ? 0 : 1)) * (s.foco.length && !b.frases.some(f => s.foco.includes(f.id)) ? n : 1);
  const escribir = (h, t) => { h.innerHTML = t ? M.t(t) : ''; h.classList.toggle('vacio', !t); h.classList.toggle('lleno', !!t); };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n = ATEN_D();
    if (s0.ver !== s1.ver) tl.fromTo(raiz, { opacity: s0.ver ? 1 : 0 }, { opacity: s1.ver ? 1 : 0, duration: .45, immediateRender: false }, at);
    F.forEach(f => { const a = OPF(s0, f, n), b = OPF(s1, f, n); if (a !== b) tl.fromTo(f.el, { opacity: a }, { opacity: b, duration: .45, immediateRender: false }, at); });
    bloques.forEach(b => { if (!b.tit) return; const a = OPB(s0, b, n), c = OPB(s1, b, n); if (a !== c) tl.fromTo(b.tit, { opacity: a }, { opacity: c, duration: .45, immediateRender: false }, at); });
    /* APARECER: el hueco se llena (lo de antes se va primero) */
    let k = 0;
    HUECOS.forEach(h => {
      const a = s0.txt[h] || '', b = s1.txt[h] || '';
      if (a === b) return;
      const t = at + (k++) * .15 + (a ? .25 : 0);
      (HUE[h] || []).forEach(el => {
        if (a) tl.fromTo(el, { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, t - .25);
        tl.call(escribir, [el, b], t);
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, t);
      });
    });
    tl.call(() => fig.dispatchEvent(new CustomEvent('parrafo:cambio', { bubbles: true, detail: Object.assign(x.estado(), { figura: fig }) })), null, at + .5);
  };
  const nombreDe = id => id.slice(2);
  const x = { libre: null };
  Object.assign(x, {
    /* queda ya en su estado inicial (sin verse): la entrada solo la muestra */
    reset() {
      pararLibre(x);
      st = clon(inicial);
      const n = ATEN_D();
      gsap.set(raiz, { opacity: 0, y: 0 });
      F.forEach(f => gsap.set(f.el, { opacity: OPF(st, f, n) }));
      bloques.forEach(b => { if (b.tit) gsap.set(b.tit, { opacity: OPB(st, b, n) }); });
      HUECOS.forEach(h => (HUE[h] || []).forEach(el => { escribir(el, st.txt[h] || ''); gsap.set(el, { opacity: 1 }); }));
    },
    entrada(tl, at) { tl.fromTo(raiz, { opacity: 0, y: 14 }, { opacity: inicial.ver ? 1 : 0, y: 0, duration: .6, ease: MOV.entrada, immediateRender: false }, at); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a2) => _ir(siguiente(st, nn), t, a2)); },
    estado: () => { const s = clon(st || inicial); return { ocultas: s.ocultas.map(nombreDe), foco: s.foco.map(nombreDe), textos: Object.fromEntries(Object.entries(s.txt).filter(([, t]) => t)), ver: s.ver }; },
    /* el párrafo tal como se lee (sin las frases ocultas), para copiarlo o comprobarlo */
    texto: () => { const s = st || inicial; return F.filter(f => !s.ocultas.includes(f.id)).map(f => sinTags(f.texto.replace(/\{([\w-]+)\}/g, (m0, h) => s.txt[h] || '__'))).join(' '); }
  });
  return x;
});

/* ======================= S. categorías ======================= */
/* figure.categorias (11 dic 2026; GAP D de la Clase 3 de Estadística PUJ 2027-1). Las categorías de una variable, cada
   una en su caja y con su código, y una marca por persona sobre la suya: en fila (nominal) o sobre una recta con la flecha
   del orden (ordinal). Todo lo que se ve es una función del estado (y de la perilla de distancias, si manda): pintar()
   dibuja una geometría y cada cambio mezcla la de antes con la nueva, así las cajas viajan con sus personas, el estado se
   reconstruye igual al ir que al volver y lo hecho a mano con los botones dura hasta el próximo cambio de paso. */
M.componente('figure.categorias', fig => {
  const op = base(fig, 'categorias');
  if (!op) return null;
  const quien = quienEs('categorias', fig);
  const recta = /^(recta|ordinal)$/i.test(String(op('forma') ?? '').trim());
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- las categorías ---------- */
  let C0 = leer(op('categorias'));
  if (typeof C0 === 'string') C0 = C0.split('|').map(s => s.trim()).filter(Boolean).map(s => { const i = s.indexOf('='); return i > 0 ? { clave: s.slice(0, i).trim(), nombre: s.slice(i + 1).trim() } : { nombre: s }; });
  if (!Array.isArray(C0) || !C0.length) { avisar(`${quien}: faltan las categorías (data-categorias="DATOS.…", una lista de { clave, nombre, codigo }, o «Seguro | Evitativo»)`); return null; }
  const cats = C0.map((o, i) => {
    if (o == null || typeof o !== 'object') o = { nombre: String(o) };
    const nombre = String(o.nombre ?? o.clave ?? i + 1), k = String(o.clave ?? nombreClase(sinTags(nombre)));
    return { i, k, cls: nombreClase(k), nombre, cod0: o.codigo != null ? String(o.codigo) : String(i + 1) };
  });
  const nC = cats.length, porK = Object.fromEntries(cats.map(c => [c.k, c])), CLAVES = cats.map(c => c.k);
  const catDe = t => { const s = String(t ?? '').trim(); if (!s) return null; const c = nombreClase(s); return porK[s] || cats.find(q => q.cls === c || nombreClase(sinTags(q.nombre)) === c) || null; };
  const listaCats = (v, donde) => {
    let l = leer(v);
    if (typeof l === 'string') { const s = l.trim(); if (/^tod[ao]s?$/i.test(s)) return [...CLAVES]; l = s.includes('|') ? s.split('|') : s.split(/[\s,]+/); }
    if (!Array.isArray(l)) return [];
    const out = [];
    l.forEach(t => { if (!String(t ?? '').trim()) return; const c = catDe(t); if (!c) avisar(`${quien}: «${t}» en ${donde} no es una categoría (${CLAVES.join(', ')})`); else if (!out.includes(c.k)) out.push(c.k); });
    return out;
  };

  /* ---------- las personas: objetos con su categoría en un campo (data-campo; si falta, el primero que nombre una) o una lista de categorías ---------- */
  let P0 = leer(op('personas'));
  if (typeof P0 === 'string') P0 = (P0.includes('|') ? P0.split('|') : P0.trim().split(/[\s,]+/)).filter(s => s.trim());
  if (!Array.isArray(P0)) P0 = [];
  const campo = (() => {
    const c = String(op('campo') ?? '').trim();
    if (c) return c;
    const o = P0.find(q => q && typeof q === 'object');
    return o ? ['categoria', 'va', ...Object.keys(o).filter(k => !/^(clave|id|tono)$/.test(k))].find(k => o[k] != null && typeof o[k] !== 'object' && catDe(o[k])) || null : null;
  })();
  const TONOS = ['tinta', 'principal', 'secundario'], tonosP = paresDe(op('tonosPersonas'));
  const personas = [];
  P0.forEach((o, i) => {
    const esO = o && typeof o === 'object', k = String(esO ? (o.clave ?? o.id ?? i + 1) : i + 1), c = catDe(esO ? o[campo] : o);
    if (!c) { avisar(`${quien}: la persona «${k}» no tiene una categoría conocida (data-campo dice en qué campo está)`); return; }
    const t = String((tonosP[k] ?? (esO ? o.tono : '')) || 'tinta').trim().toLowerCase();
    personas.push({ i: personas.length, k, cls: nombreClase(k), c: c.i, tono: TONOS.includes(t) ? t : 'tinta' });
  });
  const nP = personas.length;
  const listaPers = (v, donde) => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[ao]s?$/i.test(s)) return personas.map(p => p.i);
    const out = new Set();
    s.split(/[\s,]+/).forEach(t => {
      const ps = personas.filter(q => q.k === t || q.cls === nombreClase(t)), c = ps.length ? null : catDe(t);
      if (ps.length) ps.forEach(q => out.add(q.i));
      else if (c) personas.filter(q => q.c === c.i).forEach(q => out.add(q.i));
      else avisar(`${quien}: «${t}» en ${donde} no es una persona ni una categoría`);
    });
    return [...out];
  };

  /* ---------- los juegos: códigos, orden y posiciones ---------- */
  const semillaDe = t => { const m = String(t).trim().match(/^azar(?:\s+(\S+))?$/i); return m ? (m[1] != null ? num(m[1], 1) : 1) : null; };
  /* códigos al azar, distintos, de dos cifras: en la recta van de menor a mayor (solo marcan el orden).
     13 dic: data-codigos-azar="0-6" los saca de ese rango (sin repetir); el 0 sale con menos probabilidad (peso 0,3) */
  const RANGO_AZ = (() => { const m = String(op('codigosAzar') ?? '').trim().match(/^(\d+)\s*[-–]\s*(\d+)$/); return m ? [num(m[1], 0), num(m[2], 0)] : null; })();
  if (RANGO_AZ && RANGO_AZ[1] - RANGO_AZ[0] + 1 < nC) avisar(`${quien}: data-codigos-azar="${op('codigosAzar')}" tiene menos valores que las ${nC} categorías`);
  const codAzar = sem => {
    const r = azar(sem), set = new Set(), rango = Math.max(90, nC * 3);
    if (RANGO_AZ && RANGO_AZ[1] - RANGO_AZ[0] + 1 >= nC) {
      const bolsa = []; for (let v = RANGO_AZ[0]; v <= RANGO_AZ[1]; v++) bolsa.push({ v, w: v === 0 ? .3 : 1 });
      while (set.size < nC) {
        const total = bolsa.reduce((t, b) => t + b.w, 0); let x = r() * total, i = 0;
        while (i < bolsa.length - 1 && (x -= bolsa[i].w) > 0) i++;
        set.add(bolsa[i].v); bolsa.splice(i, 1);
      }
    }
    while (set.size < nC) set.add(10 + Math.floor(r() * rango));
    const l = [...set];
    if (recta) l.sort((a, b) => a - b);
    return Object.fromEntries(cats.map((c, i) => [c.k, String(l[i])]));
  };
  const codigosDe = v => {
    const t = String(v ?? '').trim();
    if (/^(original|inicial)$/i.test(t)) return Object.fromEntries(cats.map(c => [c.k, c.cod0]));
    if (/^no$/i.test(t)) return 'no';
    const sem = semillaDe(t);
    if (sem != null) return codAzar(sem);
    let l = leer(t);
    if (typeof l === 'string') l = l.includes('|') ? l.split('|').map(q => q.trim()) : l.split(/\s+/);
    if (Array.isArray(l)) { if (l.length !== nC) avisar(`${quien}: codigos=«${t.slice(0, 40)}» trae ${l.length} códigos y hay ${nC} categorías`); return Object.fromEntries(cats.map((c, i) => [c.k, l[i] != null ? String(l[i]) : c.cod0])); }
    if (l && typeof l === 'object') return Object.fromEntries(cats.map(c => [c.k, l[c.k] != null ? String(l[c.k]) : c.cod0]));
    avisar(`${quien}: no entiendo los códigos «${t.slice(0, 40)}» (una ruta, una lista, original, azar o no)`);
    return null;
  };
  const barajarAzar = (lista, sem) => { const r = azar(sem), l = [...lista]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const ordenDe = v => {
    const t = String(v ?? '').trim();
    if (/^(no|original|natural)$/i.test(t)) return [...CLAVES];
    const sem = semillaDe(t);
    if (sem != null) { let l, n = 0; do { l = barajarAzar(CLAVES, sem + n); n++; } while (nC > 1 && n < 30 && l.every((k, i) => k === CLAVES[i])); return l; }
    const l = listaCats(t, 'barajar');
    CLAVES.forEach(k => { if (!l.includes(k)) l.push(k); });
    return l;
  };
  /* posiciones: null (iguales), «perilla» o un valor por categoría (en el orden de data-categorias) */
  const posDe = v => {
    const t = String(v ?? '').trim();
    if (/^(no|iguales)$/i.test(t)) return null;
    if (/^perilla$/i.test(t)) return 'perilla';
    const l = numeros(t);
    if (l.length !== nC || l.some(q => !Number.isFinite(q))) { avisar(`${quien}: posiciones=«${t.slice(0, 40)}» debe traer un número por categoría (${nC}), «iguales» o «perilla»`); return undefined; }
    return l;
  };
  const reubicarDe = v => {
    const t = String(v ?? '').trim(), o = {};
    if (!t || /^no$/i.test(t)) return o;
    let x = leer(t);
    if (typeof x === 'string') x = Object.fromEntries(x.split(/[\s,;]+/).filter(Boolean).map(p => p.split(':')));
    if (x && typeof x === 'object') for (const k in x) { const a = catDe(k), b = catDe(x[k]); if (a && b) o[a.k] = b.k; else avisar(`${quien}: reubicar=«${k}:${x[k]}» no nombra dos categorías`); }
    return o;
  };
  const BOTONES = ['barajar', 'codigos'];
  const botonesDe = v => { const t = String(v ?? '').trim().toLowerCase(); if (!t || /^no$/.test(t)) return []; if (/^(si|sí|tod[oa]s)$/.test(t)) return [...BOTONES]; return t.split(/[\s,]+/).map(s => /^c[oó]d/.test(s) ? 'codigos' : /^bar/.test(s) ? 'barajar' : (avisar(`${quien}: «${s}» no es un botón (barajar, codigos)`), null)).filter(Boolean); };
  const botones = botonesDe(op('botones'));
  const posPerilla = op('posicionesPerilla') != null ? posDe(op('posicionesPerilla')) : null;
  const dominio = numeros(op('dominio'));

  /* ---------- estados ---------- */
  const CLAVES_E = ['barajar', 'codigos', 'categorias', 'posiciones', 'reubicar', 'entra', 'sale', 'libres', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'barajar') o.ord = ordenDe(v);
      else if (k === 'codigos') { const c = codigosDe(v); if (c === 'no') o.codVer = false; else if (c) { o.cod = c; o.codVer = true; } }
      else if (k === 'categorias') o.vis = listaCats(v, 'categorias');
      else if (k === 'posiciones') { const p = posDe(v); if (p !== undefined) o.pos = { v: p }; }
      else if (k === 'reubicar') o.reu = reubicarDe(v);
      else if (k === 'entra' || k === 'sale') o[k] = listaPers(v, k);
      else if (k === 'libres') o.lib = { v: /^auto$/i.test(v) ? null : botonesDe(v) };
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const entranP = new Set(estados.flatMap(e => e.entra || []));
  const ocultasP = new Set(op('ocultas') != null ? listaPers(op('ocultas'), 'data-ocultas') : []);
  const cod0 = op('codigos') != null ? codigosDe(op('codigos')) : null;
  const inicial = {
    n: 0, ver: true, ord: op('barajar') != null ? ordenDe(op('barajar')) : [...CLAVES], vis: op('visibles') != null ? listaCats(op('visibles'), 'data-visibles') : [...CLAVES],
    cod: cod0 && cod0 !== 'no' ? cod0 : Object.fromEntries(cats.map(c => [c.k, c.cod0])), codVer: cod0 !== 'no',
    pos: op('posiciones') != null ? (posDe(op('posiciones')) ?? null) : null, reu: reubicarDe(op('reubicar')),
    per: personas.map(p => !entranP.has(p.i) && !ocultasP.has(p.i)), lib: op('libres') != null ? (/^auto$/i.test(String(op('libres')).trim()) ? null : botonesDe(op('libres'))) : null
  };
  const llano = Object.assign(clon(inicial), { vis: [], per: personas.map(() => false) });
  const siguiente = (s0, e) => {
    const s = clon(s0);
    s.n++;
    if (e.ord) s.ord = e.ord;
    if (e.cod) s.cod = e.cod;
    if (e.codVer != null) s.codVer = e.codVer;
    if (e.vis) s.vis = e.vis;
    if (e.pos) s.pos = e.pos.v;
    if (e.reu) s.reu = e.reu;
    (e.entra || []).forEach(i => { s.per[i] = true; });
    (e.sale || []).forEach(i => { s.per[i] = false; });
    if (e.lib) s.lib = e.lib.v;
    if (e.ver != null) s.ver = e.ver;
    return s;
  };
  const serie = [inicial];
  estados.forEach(e => serie.push(siguiente(serie[serie.length - 1], e)));
  if (!recta && (serie.some(s => s.pos != null) || posPerilla)) avisar(`${quien}: las posiciones son de la forma recta (data-forma="recta")`);
  /* tutorial tácito de los botones: guiados mientras queden estados que barajen o cambien los códigos; después, libres */
  const ultimo = { barajar: 0, codigos: 0 };
  estados.forEach((e, k) => { if (e.ord) ultimo.barajar = k + 1; if (e.cod || e.codVer != null) ultimo.codigos = k + 1; });
  const libreDe = (s, b) => !!s && s.ver && botones.includes(b) && (s.lib ? s.lib.includes(b) : s.n >= ultimo[b]);
  /* la categoría donde queda cada persona (−1: afuera, sin caja) */
  const destino = (s, p) => { const r = s.reu[cats[p.c].k], c = r != null && porK[r] ? porK[r] : cats[p.c]; return s.vis.includes(c.k) ? c.i : -1; };

  /* ---------- geometría ---------- */
  const MG = 8, LETRA = Math.max(LETRA_MIN, num(op('letra'), 28)), FN = SANS(LETRA, 600), FB = SANS(28, 500), FE = SANS(26);
  const R = num(op('radio'), 13), SP = num(op('separacion'), Math.round(R * 2.6)), HB = Math.round(LETRA * 2.2), PAD = recta ? 12 : 18;
  cats.forEach(c => { c.txt = M.t(c.nombre); c.wN = ancho(sinTags(c.txt), FN); });
  const wMin = Math.max(110, num(op('anchoCaja'), 0)), wTodas = Math.max(wMin, Math.ceil(Math.max(...cats.map(c => c.wN)) + 2 * PAD));
  const hueco0 = num(op('hueco'), 24), W0 = num(op('ancho'), 1200);
  const uniforme = !recta && nC * wTodas + (nC - 1) * hueco0 <= W0 - 2 * MG;
  cats.forEach(c => { c.w = uniforme ? wTodas : Math.max(wMin, Math.ceil(c.wN + 2 * PAD)); c.cols = Math.max(1, Math.floor((c.w - 10) / SP)); });
  const sumaW = cats.reduce((a, c) => a + c.w, 0);
  const hueco = recta || nC < 2 ? hueco0 : Math.max(10, Math.min(hueco0, (W0 - 2 * MG - sumaW) / (nC - 1)));
  const W = recta ? W0 : Math.max(W0, sumaW + (nC - 1) * hueco + 2 * MG);
  const wMax = Math.max(...cats.map(c => c.w)), X0 = MG + wMax / 2, X1 = W - MG - wMax / 2 - 24;
  const extremos = (() => { const v = op('flecha'); if (v == null || !recta || /^(si|sí|no)$/i.test(String(v).trim())) return []; return listaBarra(v).map(s => M.t(s)); })();
  const conPunta = recta && !/^no$/i.test(String(op('flecha') ?? '').trim());
  /* en la recta, una caja que no cabe junto a las de su renglón sube al siguiente, con sus personas */
  const nivelesDe = (cx, vis) => {
    const lv = new Float64Array(nC), l = vis.filter(c => !Number.isNaN(cx[c.i])).sort((p, q) => cx[p.i] - cx[q.i]);
    l.forEach((c, i) => { let n = 0; while (n < 3 && l.slice(0, i).some(d => lv[d.i] === n && cx[c.i] - cx[d.i] < (c.w + d.w) / 2)) n++; lv[c.i] = n; });
    return lv;
  };
  const per = { hay: false, f: 0 };
  /* los puestos de la recta, de 0 a 1: iguales, o según los valores de las categorías a la vista (de menor a mayor, así
     el orden no cambia); con la perilla, de iguales a los de data-posiciones-perilla */
  const puestos = (s, vis, f) => {
    const m = vis.length, igual = vis.map((_, k) => m > 1 ? k / (m - 1) : .5);
    const segun = l => {
      const v = vis.map(c => l[c.i]).sort((a, b) => a - b), lo = dominio.length === 2 ? Math.min(...dominio) : v[0], hi = dominio.length === 2 ? Math.max(...dominio) : v[m - 1];
      return hi > lo ? v.map(q => lim((q - lo) / (hi - lo))) : igual;
    };
    if (!m || s.pos == null) return igual;
    if (s.pos === 'perilla') { if (!Array.isArray(posPerilla)) return igual; const d = segun(posPerilla); if (f == null) f = per.hay ? per.f : 0; return igual.map((q, k) => lerp(q, d[k], f)); }
    return segun(s.pos);
  };
  /* los renglones que hay que guardar arriba: los que pidan los estados (con la perilla, sus dos extremos) */
  const nivMax = !recta ? 0 : Math.max(botones.includes('barajar') && nC > 2 ? 1 : 0, ...serie.flatMap(s => {
    const vis = s.ord.filter(q => s.vis.includes(q)).map(q => porK[q]);
    return (s.pos === 'perilla' ? [0, 1] : [null]).flatMap(f => { const cx = new Float64Array(nC).fill(NaN); puestos(s, vis, f).forEach((q, n) => { cx[vis[n].i] = X0 + q * (X1 - X0); }); return [...nivelesDe(cx, vis)]; });
  }));
  const usaAfuera = serie.some(s => personas.some(p => s.per[p.i] && destino(s, p) < 0));
  const filasMax = Math.max(0, ...serie.flatMap(s => { const n = new Array(nC).fill(0); personas.forEach(p => { const d = destino(s, p); if (s.per[p.i] && d >= 0) n[d]++; }); return cats.map(c => Math.ceil(n[c.i] / c.cols)); }));
  const hayCod = serie.some(s => s.codVer) || botones.includes('codigos');
  let y = MG;
  const yAf = y + R + 2;
  if (usaAfuera) y += 2 * R + 18;
  const HL = recta ? HB + 12 + filasMax * SP + (filasMax ? 10 : 0) : 0;      /* un renglón: la caja y sus personas */
  y += nivMax * HL;
  y += filasMax * SP + (filasMax ? 10 : 0);
  const yB = y;
  y += HB;
  let yLin = 0, yCod = 0, yFl = 0, yBot = 0;
  if (recta) { yLin = y + 30; y = yLin + 12; }
  if (hayCod) { yCod = y + 26; y = yCod + 20; }
  if (extremos.length) { yFl = y + 24; y = yFl + 16; }
  if (botones.length) { yBot = y + 50; y = yBot + 30; }
  const H = y + MG;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-categorias');
  svg.classList.add(recta ? 'recta' : 'fila');
  svg.style.setProperty('--d-letra', LETRA + 'px');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gFijo = M.svg('g', { class: 'orden' }, raiz);
  const tics = [];
  if (recta) {
    M.svg('path', { class: 'linea-orden', d: `M${MG} ${yLin}H${r1(W - MG - (conPunta ? 14 : 0))}` }, gFijo);
    if (conPunta) M.svg('path', { class: 'punta-orden', d: `M${r1(W - MG)} ${yLin}l-22 -11v22z` }, gFijo);
    if (extremos[0]) texto(gFijo, MG, yFl, extremos[0], 'extremo-orden inicio');
    if (extremos[1]) texto(gFijo, W - MG, yFl, extremos[1], 'extremo-orden fin');
    cats.forEach(() => tics.push(M.svg('line', { class: 'tic', x1: 0, y1: yLin - 9, x2: 0, y2: yLin + 9 }, raiz)));
  }
  const gGuias = M.svg('g', { class: 'guias' }, raiz);
  const gCats = M.svg('g', { class: 'cajas' }, raiz);
  cats.forEach(c => {
    c.g = M.svg('g', { class: `categoria c-${c.cls}` }, gCats);
    if (recta) c.guia = M.svg('line', { class: `guia c-${c.cls}`, x1: 0, y1: yB + HB, x2: 0, y2: yLin - 9 }, gGuias);   /* bajo todas las cajas */
    c.cuerpo = M.svg('g', { class: 'cuerpo' }, c.g);
    M.svg('rect', { class: 'caja', x: r1(-c.w / 2), y: yB, width: c.w, height: HB, rx: 8 }, c.cuerpo);
    ricoSVG(texto(c.cuerpo, 0, yB + HB / 2, '', 'nombre-categoria'), c.txt);
    c.gC = M.svg('g', { class: 'codigo-caja' }, c.g);
    c.tC = texto(c.gC, 0, yCod, '', `codigo k-${c.cls}`);
  });
  const gPers = M.svg('g', { class: 'personas' }, raiz);
  personas.forEach(p => { p.el = M.svg('circle', { class: `marca m-${p.cls} de-${cats[p.c].cls} tono-${p.tono}`, r: R, cx: 0, cy: 0, 'data-afuera': 'no' }, gPers); });
  const gBot = M.svg('g', { class: 'botones' }, raiz);
  const ROTULOS = { barajar: M.t(String(op('rotuloBarajar') ?? 'Barajar')), codigos: M.t(String(op('rotuloCodigos') ?? 'Cambiar los códigos')) };
  const bots = (() => {
    const l = botones.map(k => ({ k, w: Math.ceil(ancho(ROTULOS[k], FB)) + 56 })), total = l.reduce((a, b) => a + b.w, 0) + (l.length - 1) * 18;
    let xx = (W - total) / 2;
    l.forEach(b => {
      b.g = M.svg('g', { class: `boton b-${b.k}`, role: 'button', 'aria-label': ROTULOS[b.k] }, gBot);
      M.svg('rect', { x: r1(xx), y: yBot - 28, width: b.w, height: 56, rx: 28 }, b.g);
      texto(b.g, xx + b.w / 2, yBot, ROTULOS[b.k], 'rotulo-boton');
      xx += b.w + 18;
    });
    return l;
  })();
  /* un código: los números siguen el idioma; las letras van como están */
  const ponerCod = (c, t) => { t = String(t ?? ''); c.tC.textContent = /\p{L}/u.test(t) ? t : M.t(t); };

  /* ---------- la geometría de un estado ---------- */
  const nueva = () => ({ cx: new Float64Array(nC).fill(NaN), co: new Float64Array(nC), lv: new Float64Array(nC), arc: new Float64Array(nC), tx: new Float64Array(nC).fill(NaN),
    mx: new Float64Array(nP).fill(NaN), my: new Float64Array(nP).fill(NaN), mo: new Float64Array(nP), ma: new Float64Array(nP), mc: new Int16Array(nP).fill(-1), kv: 0, ver: 1 });
  const geo = s => {
    const g = nueva(), vis = s.ord.filter(k => s.vis.includes(k)).map(k => porK[k]);
    g.kv = s.codVer ? 1 : 0; g.ver = s.ver ? 1 : 0;
    if (recta) {
      puestos(s, vis).forEach((q, k) => { g.cx[vis[k].i] = g.tx[k] = X0 + q * (X1 - X0); });
      g.lv = nivelesDe(g.cx, vis);
    }
    else { let xx = (W - vis.reduce((a, c) => a + c.w, 0) - (vis.length - 1) * hueco) / 2; vis.forEach(c => { g.cx[c.i] = xx + c.w / 2; xx += c.w + hueco; }); }
    vis.forEach(c => { g.co[c.i] = 1; });
    const en = cats.map(() => []), afuera = [];
    personas.forEach(p => { if (!s.per[p.i]) return; const d = destino(s, p); g.mc[p.i] = d; g.mo[p.i] = 1; (d < 0 ? afuera : en[d]).push(p); });
    cats.forEach(c => en[c.i].forEach((p, j) => {
      const n = en[c.i].length, fila = Math.floor(j / c.cols), col = j % c.cols, enFila = Math.min(c.cols, n - fila * c.cols);
      g.mx[p.i] = g.cx[c.i] + (col - (enFila - 1) / 2) * SP; g.my[p.i] = yB - 10 - R - fila * SP;
    }));
    afuera.forEach((p, j) => { g.mx[p.i] = W / 2 + (j - (afuera.length - 1) / 2) * SP; g.my[p.i] = yAf; g.ma[p.i] = 1; });
    return g;
  };
  const mezclaN = (a, b, t) => Number.isNaN(a) ? b : Number.isNaN(b) ? a : lerp(a, b, t);
  /* entre dos geometrías: las cajas viajan (con un arco las que van a la derecha, para pasar sobre las otras), lo que entra
     aparece en su lugar y las personas que entran caen en cascada */
  const mezcla = (a, b, t, I) => {
    if (t >= 1) return b;
    const g = nueva(), arco = Math.sin(Math.PI * t);
    for (let c = 0; c < nC; c++) { g.cx[c] = mezclaN(a.cx[c], b.cx[c], t); g.co[c] = lerp(a.co[c], b.co[c], t); g.lv[c] = lerp(a.lv[c], b.lv[c], t); g.arc[c] = I ? I.arc[c] * arco : 0; g.tx[c] = mezclaN(a.tx[c], b.tx[c], t); }
    for (let i = 0; i < nP; i++) {
      const u = I && I.desf ? lim((t - I.del[i]) / (1 - I.desf)) : t, va = a.mo[i] > 0, vb = b.mo[i] > 0;
      g.mc[i] = b.mc[i];
      if (va && vb) { g.mx[i] = lerp(a.mx[i], b.mx[i], t); g.my[i] = lerp(a.my[i], b.my[i], t); g.mo[i] = 1; g.ma[i] = lerp(a.ma[i], b.ma[i], t); if (a.mc[i] !== b.mc[i]) g.mc[i] = t < .5 ? a.mc[i] : b.mc[i]; }
      else if (vb) { g.mx[i] = b.mx[i]; g.my[i] = b.my[i] - 46 * (1 - u); g.mo[i] = u; g.ma[i] = b.ma[i]; }
      else if (va) { g.mx[i] = a.mx[i]; g.my[i] = a.my[i]; g.mo[i] = 1 - t; g.ma[i] = a.ma[i]; g.mc[i] = a.mc[i]; }
    }
    g.kv = lerp(a.kv, b.kv, t); g.ver = lerp(a.ver, b.ver, t);
    return g;
  };
  let actual = null;
  const pintar = g => {
    actual = g;
    opac(raiz, g.ver);
    const sube = g.lv;
    cats.forEach(c => {
      const xx = g.cx[c.i];
      if (c.guia) { opac(c.guia, Number.isNaN(xx) ? 0 : g.co[c.i]); c.guia.setAttribute('x1', Number.isNaN(xx) ? 0 : r1(xx)); c.guia.setAttribute('x2', Number.isNaN(xx) ? 0 : r1(xx)); }
      if (Number.isNaN(xx)) { opac(c.g, 0); c.g.removeAttribute('transform'); c.cuerpo.removeAttribute('transform'); if (c.guia) c.guia.setAttribute('y1', yB + HB); return; }
      c.g.setAttribute('transform', `translate(${r1(xx)} 0)`);
      opac(c.g, g.co[c.i]);
      const dy = sube[c.i] * HL + g.arc[c.i];
      if (dy > .05) c.cuerpo.setAttribute('transform', `translate(0 ${r1(-dy)})`); else c.cuerpo.removeAttribute('transform');
      if (c.guia) c.guia.setAttribute('y1', r1(yB + HB - dy));
      opac(c.gC, g.kv);
    });
    tics.forEach((t, k) => { const xx = g.tx[k], hay = !Number.isNaN(xx); opac(t, hay ? 1 : 0); t.setAttribute('x1', hay ? r1(xx) : 0); t.setAttribute('x2', hay ? r1(xx) : 0); });
    personas.forEach(p => {
      const i = p.i, hay = g.mo[i] > 0 && !Number.isNaN(g.mx[i]), c = g.mc[i];
      opac(p.el, hay ? g.mo[i] : 0);
      p.el.setAttribute('cx', hay ? r1(g.mx[i]) : 0);
      p.el.setAttribute('cy', hay ? r1(g.my[i] - (c >= 0 ? (1 - g.ma[i]) * (sube[c] * HL + g.arc[c]) : 0)) : 0);
      p.el.setAttribute('data-afuera', hay && g.ma[i] > .5 ? 'si' : 'no');
    });
  };

  /* ---------- lo hecho a mano (los botones): dura hasta el próximo cambio de paso ---------- */
  const arr = { mano: null, clave: '' };
  const ESTATICO_C = new URLSearchParams(location.search).has('estatico');
  const claveEst = () => { try { const e = M.estado(); return e.diapositiva + '.' + e.paso; } catch (err) { return ''; } };
  const efectivo = () => st && arr.mano ? Object.assign(clon(st), arr.mano) : st;
  const aLaVista = s => s.ord.filter(k => s.vis.includes(k));
  const calculo = () => {
    const s = efectivo() || inicial, vis = aLaVista(s);
    return { orden: vis, codigos: s.codVer ? Object.fromEntries(vis.map(k => [k, s.cod[k]])) : null,
      conteos: Object.fromEntries(vis.map(k => [k, personas.filter(p => s.per[p.i] && destino(s, p) === porK[k].i).length])),
      afuera: personas.filter(p => s.per[p.i] && destino(s, p) < 0).map(p => p.k), posiciones: recta ? puestos(s, vis.map(k => porK[k])).map(r3) : null };
  };
  const avisarCambio = () => fig.dispatchEvent(new CustomEvent('categorias:cambio', { bubbles: true, detail: Object.assign(calculo(), { figura: fig }) }));
  const ponerLibres = (s, latir) => bots.forEach(b => {
    const v = libreDe(s, b.k) && !(M.lectura || M.leyendo), antes = b.g.classList.contains('libre');
    b.g.classList.toggle('libre', v);
    if (v) { b.g.setAttribute('data-interactivo', ''); b.g.setAttribute('tabindex', '0'); } else { b.g.removeAttribute('data-interactivo'); b.g.removeAttribute('tabindex'); }
    /* el latido es solo para la clase en vivo (no es estado) */
    if (v && !antes && latir && !M.instantaneo && !PRUEBA && !ESTATICO_C && fig.closest('.diapositiva.on, section.secuencia.on')) {
      b.g.classList.add('recien');
      gsap.delayedCall(.7, () => b.g.classList.remove('recien'));
    }
  });

  /* ---------- de un estado a otro ---------- */
  let st = null;
  const suave = { tween: null, meta: null, de: null, o: null };
  const soltarSuave = () => { if (suave.tween) suave.tween.kill(); suave.tween = null; suave.meta = null; };
  const conSuave = g => { if (suave.tween) for (let c = 0; c < nC; c++) g.lv[c] = lerp(suave.de[c], suave.meta[c], suave.o.t); return g; };
  const repintar = () => { const s = efectivo(); if (s) pintar(conSuave(geo(s))); };
  const x = { libre: null };
  const ENTERO = /^-?\d+$/;
  const animar = (s0, s1, tl, at) => {
    soltarSuave();
    const g0 = geo(s0), g1 = geo(s1), viva = s1.pos === 'perilla';
    const baraja = aLaVista(s0).join() !== aLaVista(s1).join() && [...s0.vis].sort().join() === [...s1.vis].sort().join();
    const I = { arc: new Float64Array(nC), del: new Float64Array(nP), desf: 0 };
    /* ORDENAR: las que van a la derecha pasan por encima */
    if (baraja) cats.forEach(c => { if (g1.cx[c.i] - g0.cx[c.i] > 1) I.arc[c.i] = HB * .6; });
    let nE = 0;
    personas.forEach(p => { if (!(g0.mo[p.i] > 0) && g1.mo[p.i] > 0) I.del[p.i] = nE++; });
    const paso = nE > 1 ? Math.min(.08, .5 / (nE - 1)) : 0, dur = (baraja ? 1 : .8) + paso * Math.max(0, nE - 1);
    I.desf = paso * Math.max(0, nE - 1) / dur;
    for (let i = 0; i < nP; i++) I.del[i] = I.del[i] * paso / dur;
    /* pinta ya el final (los verbos del mismo clic miden la figura en su estado nuevo) y vuelve al comienzo para animar */
    const o = { t: 0 };
    let empezo = false;
    pintar(g1);
    queueMicrotask(() => { if (!empezo) pintar(g0); });
    tl.fromTo(o, { t: 0 }, { t: 1, duration: dur, ease: MOV.cambio, immediateRender: false, onUpdate: () => { empezo = true; pintar(mezcla(g0, viva ? geo(s1) : g1, o.t, I)); } }, at);
    /* TRANSFORMAR: el mismo código cambia; un número cuenta hasta el nuevo y una letra se funde */
    cats.forEach(c => {
      const a = s0.cod[c.k], b = s1.cod[c.k];
      if (a === b) return;
      if (ENTERO.test(a) && ENTERO.test(b)) { const q = { v: +a }; tl.fromTo(q, { v: +a }, { v: +b, duration: .8, ease: MOV.cambio, immediateRender: false, onUpdate: () => ponerCod(c, String(Math.round(q.v))) }, at); }
      else { tl.fromTo(c.tC, { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, at); tl.call(ponerCod, [c, b], at + .25); tl.fromTo(c.tC, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, at + .25); }
    });
    tl.call(() => { ponerLibres(s1, true); avisarCambio(); }, null, at + dur);
  };
  const _ir = (s1, tl, at) => {
    let s0 = st;
    pararLibre(x);
    /* lo hecho a mano es el punto de partida del cambio */
    if (arr.mano) { s0 = efectivo(); arr.mano = null; }
    st = s1;
    animar(s0, s1, tl, at);
  };
  const aMano = cambio => {
    if (!st) return;
    const s0 = efectivo();
    arr.mano = Object.assign({}, arr.mano, cambio); arr.clave = claveEst();
    const s1 = efectivo();
    correr(x, null, 0, (t, a) => animar(s0, s1, t, a));
  };
  const volver = () => {
    if (!arr.mano || !st) return;
    const s0 = efectivo();
    arr.mano = null;
    if (M.instantaneo || !fig.closest('.diapositiva.on, section.secuencia.on')) { pararLibre(x); const t = gsap.timeline(); animar(s0, st, t, 0); t.progress(1); t.kill(); return; }
    correr(x, null, 0, (t, a) => animar(s0, st, t, a));
  };
  /* los dos botones: al azar cuando se tocan (o con la semilla que se les dé desde JavaScript) */
  const barajar = sem => {
    const s = efectivo();
    if (!s || aLaVista(s).length < 2) return;
    const ahora = aLaVista(s).join(), b0 = sem != null ? sem : Math.floor(Math.random() * 1e9);
    let l, n = 0;
    do { l = barajarAzar(s.ord, b0 + n); n++; } while (n < 40 && l.filter(k => s.vis.includes(k)).join() === ahora);
    aMano({ ord: l });
  };
  const recodificar = sem => {
    const s = efectivo();
    if (!s) return;
    const b0 = sem != null ? sem : Math.floor(Math.random() * 1e9);
    let c, n = 0;
    do { c = codAzar(b0 + n); n++; } while (n < 40 && CLAVES.every(k => c[k] === s.cod[k]));
    aMano({ cod: c, codVer: true });
  };
  if (!(M.lectura || M.leyendo)) {
    bots.forEach(b => {
      const tocar = e => { e.preventDefault(); e.stopPropagation(); if (!b.g.classList.contains('libre')) return; (b.k === 'barajar' ? barajar : recodificar)(); };
      b.g.addEventListener('click', tocar);
      b.g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') tocar(e); });
    });
    document.addEventListener('motor:cambio', () => {
      if (!arr.mano || arr.clave === claveEst()) return;
      /* si este cambio trae un estado de la figura, _ir ya partió de lo hecho a mano; si no, vuelve sola */
      queueMicrotask(() => { if (arr.mano && arr.clave !== claveEst()) volver(); });
    });
  }
  /* posiciones=perilla: un deslizador lleva las distancias de iguales (su mínimo) a las de data-posiciones-perilla (su máximo) */
  if (posPerilla || serie.some(s => s.pos === 'perilla')) {
    if (!Array.isArray(posPerilla)) avisar(`${quien}: posiciones=perilla necesita data-posiciones-perilla (un número por categoría)`);
    else if (!M.perilla) avisar(`${quien}: posiciones=perilla necesita motor/interaccion.js`);
    else M.perilla.escuchar(fig, (val, d) => {
      const inp = d.perilla.querySelector('input'), lo = num(inp ? inp.min : d.perilla.dataset.de, 0), hi = num(inp ? inp.max : d.perilla.dataset.a, 1);
      per.hay = true; per.f = hi > lo ? lim((d.posicion - lo) / (hi - lo)) : 0;
      const s = efectivo();
      if (!s || s.pos !== 'perilla' || (x.libre && x.libre.isActive())) return;
      /* al mover la perilla en vivo, una caja que cambia de renglón sube o baja en 0,3 s (al reconstruir, de una vez) */
      const g = geo(s), vivo = actual && !(M.instantaneo || d.instantaneo || PRUEBA || M.lectura);
      if (!vivo) soltarSuave();
      else if (!suave.meta || g.lv.some((v, i) => v !== suave.meta[i])) {
        const de = Float64Array.from(actual.lv);
        soltarSuave();
        if (g.lv.some((v, i) => v !== de[i])) {
          Object.assign(suave, { meta: g.lv, de, o: { t: 0 } });
          suave.tween = gsap.to(suave.o, { t: 1, duration: .3, ease: MOV.cambio, onUpdate: repintar, onComplete: () => { suave.tween = null; repintar(); } });
        } else suave.meta = g.lv;
      }
      conSuave(g);
      pintar(g);
      if (d.final) avisarCambio();
    });
  }

  Object.assign(x, {
    reset() {
      pararLibre(x);
      soltarSuave();
      arr.mano = null;
      st = clon(llano);
      gsap.set(gFijo, { opacity: 0 });
      cats.forEach(c => { ponerCod(c, st.cod[c.k]); gsap.set(c.tC, { opacity: 1 }); });
      bots.forEach(b => b.g.classList.remove('recien'));
      gsap.set(gBot, { opacity: 0 });
      ponerLibres(null, false);
      pintar(geo(st));
    },
    /* la recta y los botones aparecen; las cajas entran en su lugar y las personas del estado inicial caen en cascada */
    entrada(tl, at) {
      tl.fromTo([gFijo, gBot], { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at);
      _ir(clon(inicial), tl, at + .15);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    estado: () => clon(efectivo() || inicial),
    barajar, recodificar, calculo,
    medidas: () => ({ ancho: W, alto: H, caja: [r1(yB), HB], recta: recta ? [r1(X0), r1(X1), yLin] : null })
  });
  return x;
});
/* ======================= asas: arrastre con tutorial tácito (común) ======================= */
/* Lo que figure.escala hace con sus marcas, como pieza común (11 dic 2026): un asa es un elemento del SVG que va guiado por
   los estados y después queda libre (clase «libre», un aro, late una vez con «recien»); se arrastra con el ratón o el dedo y
   con las flechas (con el foco en ella; Mayús, diez pasos; Inicio y Fin, a los extremos), y lo hecho a mano dura hasta el
   próximo cambio de paso. La figura pone qué significa: o = { valorEn(asa, e) → valor | null, poner(asa, v, final),
   actual(asa), paso(asa), extremos(asa) → [de, a], soltar(), hayMano(), volver(), intento(asa) (un asa con fijo: true no
   se mueve: se avisa el intento) }. La usa figure.medida; figure.escala conserva su copia hasta su próxima revisión. */
function asasDe(fig, x_, o) {
  const ESTATICO = new URLSearchParams(location.search).has('estatico');
  let quien = null, clave = '';
  const claveEst = () => { try { const e = M.estado(); return e.diapositiva + '.' + e.paso; } catch (err) { return ''; } };
  const libre = (a, v, latir) => {
    v = !!v && !(M.lectura || M.leyendo);
    a.libre = v;
    a.g.classList.toggle('libre', v);
    if (v) { a.g.setAttribute('data-interactivo', ''); a.g.setAttribute('tabindex', '0'); } else { a.g.removeAttribute('data-interactivo'); a.g.removeAttribute('tabindex'); }
    /* el latido es solo para la clase en vivo (no es estado) */
    if (v && latir && !M.instantaneo && !PRUEBA && !ESTATICO && fig.closest('.diapositiva.on, section.secuencia.on')) {
      a.g.classList.add('recien');
      gsap.delayedCall(.7, () => a.g.classList.remove('recien'));
    }
  };
  const mano = (a, v, final) => { clave = claveEst(); o.poner(a, v, final); };
  const nueva = a => {
    const el = a.g;
    a.libre = false;
    const tomar = (a, e) => {
      const el = a.g;
      e.preventDefault(); e.stopPropagation();
      if (a.fijo) { o.intento(a); return; }
      o.soltar(); pararLibre(x_);
      quien = a; el.classList.add('arrastrando');
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* sin captura, sigue con los eventos del elemento */ }
      const v = o.valorEn(a, e);
      if (v != null) mano(a, v, false);
    };
    /* con asas encimadas (o.cercana), se toma la que está más cerca del toque y no la que quedó encima */
    el.addEventListener('pointerdown', e => {
      if (e.button > 0 || !a.libre) return;
      const b = o.cercana ? o.cercana(e) : null;
      tomar(b && b.libre ? b : a, e);
    });
    el.addEventListener('pointermove', e => { if (quien !== a) return; const v = o.valorEn(a, e); if (v != null) mano(a, v, false); });
    const fin = e => {
      if (quien !== a) return;
      quien = null; el.classList.remove('arrastrando');
      const v = o.valorEn(a, e);
      mano(a, v != null ? v : o.actual(a), true);
      el.blur();
    };
    el.addEventListener('pointerup', fin);
    el.addEventListener('pointercancel', fin);
    el.addEventListener('click', e => { if (a.libre) e.stopPropagation(); });
    el.addEventListener('keydown', e => {
      if (!a.libre) return;
      const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key], [de, hasta] = o.extremos(a);
      let v = null;
      if (s) v = o.actual(a) + s * o.paso(a) * (e.shiftKey ? 10 : 1);
      else if (e.key === 'Home') v = de;
      else if (e.key === 'End') v = hasta;
      else if (e.key === 'Escape' || e.key === 'Enter') { e.stopPropagation(); e.preventDefault(); el.blur(); return; }
      if (v == null) return;
      e.stopPropagation(); e.preventDefault();
      if (a.fijo) { o.intento(a); return; }
      o.soltar();
      mano(a, v, true);
    });
    return a;
  };
  document.addEventListener('motor:cambio', () => {
    if (!o.hayMano() || clave === claveEst()) return;
    /* si este cambio trae un estado de la figura, _ir ya partió de lo hecho a mano; si no, las asas vuelven solas */
    queueMicrotask(() => { if (o.hayMano() && !quien && clave !== claveEst()) o.volver(); });
  });
  return { nueva, libre, arrastrando: () => !!quien };
}

/* ======================= T. recta de medida (esquema de la meta) ======================= */
/* figure.medida (11 dic 2026; GAP A de la Clase 4 de Estadística PUJ 2027-1): «la recta con su cero». Una regla horizontal
   con su unidad (o varias en paralelo, alineadas en el piso y en el techo sobre una misma propiedad) y una marca por caso
   que lee su valor en ella. Discreta (la marca salta de un valor al siguiente) o continua (se desliza y la escala se
   estira: dominio=). El cero es un tirador que corre la numeración mientras las marcas se quedan (cero=<valor>), o está
   fijo, con candado (data-cero="fijo"). Sobre la regla se comparan diferencias (el tramo entre dos marcas, que no cambia al
   correr el cero) y proporciones (copias del tramo desde el cero, «× 2», que sí cambian). Todo lo que se ve es una función
   de los valores en vivo (pintar): el estado se reconstruye igual al ir que al volver y el arrastre lo recalcula.
   13 dic 2026 (puerta 3 de la Clase 4 de Estadística PUJ 2027-1): el diagrama de puntos, puntos= (un punto pequeño por
   valor, por encima de la marca, que se apila cuando el valor se repite: «puntos=4 4 6» los pone, «puntos=+6» suma uno,
   que queda en el principal, y «puntos=no» los quita; en la continua, cada punto en su decimal), y dominio= más allá de
   «de» y «a» (la discreta de 0 a 5 se estira a «dominio=0 6» y sus marcas llegan hasta ahí).
   14 dic 2026 (puerta 3 de la Clase 4 de Estadística PUJ 2027-1, la D21): los rangos, rangos= (bandas bajo la regla, entre
   los límites que se den, cada una con su rótulo y la cuenta de los puntos que caen en ella; los puntos del diagrama bajan
   a su banda y se alinean en el centro: pierden su lugar exacto, TRANSFORMAR; «rangos=no» los devuelve). Sirve para agrupar
   una variable en clases: histogramas y tablas de frecuencias. Y «puntos=DATOS.…» toma la lista de los datos. */
M.componente('figure.medida', conLetra(fig => {
  const op = base(fig, 'medida');
  if (!op) return null;
  const quien = quienEs('medida', fig);
  const TONOS = ['principal', 'secundario', 'tinta'];
  const esq = (() => { const e = fig.dataset.esquema, v = e ? leer(e) : null; return v && typeof v === 'object' ? v : {}; })();
  const rOp = (() => { const v = op('reglas') == null ? null : leer(op('reglas')); return Array.isArray(v) && v.length ? v : null; })();
  const paralelo = !!rOp;
  const tipoT = String(op('tipo') ?? '').trim().toLowerCase();
  const discreta = !paralelo && (/^disc/.test(tipoT) || (!tipoT && op('salto') != null && op('decimales') == null));
  const salto = discreta ? Math.abs(num(op('salto'), 1)) || 1 : 0;
  /* el paso de las marcas numeradas: una potencia de 10 con diez tramos o menos (la mitad si quedan menos de cuatro) */
  const pasoDe = (de, a) => { let p = Math.pow(10, Math.ceil(Math.log10((a - de) / 10) - 1e-9)); if ((a - de) / p < 4) p /= 2; return p; };
  const reglas = (rOp || [{ clave: 'regla', de: op('de'), a: op('a'), decimales: op('decimales'), marcasCada: op('marcasCada') }]).map((o, i) => {
    /* (14 dic) una regla de letras en paralelo: «letras: "D I A S E"», de abajo arriba; va de 1 a n de a 1 y se lee con su letra */
    const L = !paralelo || o.letras == null ? null : Array.isArray(o.letras) ? o.letras.map(String) : String(o.letras).trim().split(/\s+/).filter(Boolean);
    const de = num(o.de, L ? 1 : 0), a = num(o.a, L ? de + L.length - 1 : 10), k = String(o.clave ?? i + 1);
    const paso = L ? 1 : a > de ? Math.abs(num(o.marcasCada, 0)) || (discreta ? salto : pasoDe(de, a)) : 1;
    const dec = L ? 0 : Math.max(0, Math.round(num(o.decimales, discreta ? M.decimales(String(op('salto') ?? '1')) : 0)));
    return { i, k, cls: nombreClase(k), rotulo: String(o.rotulo ?? ''), de, a, paso, dec, decPaso: M.decimales(String(+paso.toFixed(8))), letras: L && L.length ? L : null };
  });
  if (reglas.some(r => !(r.a > r.de))) { avisar(`${quien}: cada regla va de «de» a «a», con «a» mayor (data-de, data-a o data-reglas)`); return null; }
  reglas.forEach(r => { if (r.letras && r.letras.length !== r.a - r.de + 1) avisar(`${quien}: la regla «${r.k}» tiene ${r.letras.length} letras y va de ${r.de} a ${r.a}`); });
  const R0 = reglas[0];
  if (discreta && (R0.a - R0.de) / salto > 40) { avisar(`${quien}: ${Math.round((R0.a - R0.de) / salto) + 1} valores no caben en una regla discreta; agrande data-salto`); return null; }
  const reglaDe = t => reglas.find(r => r.k === String(t).trim() || r.cls === nombreClase(t));
  const unidad = paralelo ? '' : sinTags(M.t(String(op('unidad') ?? ''))).trim();
  const decMin = Math.max(0, Math.round(num(op('decimalesMin'), Math.min(1, R0.dec))));
  const menores = !discreta && si(op('menores'), true);
  /* un número con los decimales que necesita, entre min y dec («4,0», «4,15», «4,152») */
  const corto = (v, dec, min) => { v = +(+v).toFixed(dec); let d = Math.min(min, dec); while (d < dec && +v.toFixed(d) !== v) d++; return M.fmt(v, d); };
  const leeR = (v, R) => R.letras ? (R.letras[Math.round(v - R.de)] ?? '') : M.fmt(v, R.dec);
  const lectura = (v, R) => paralelo ? leeR(v, R) : corto(v, R.dec, decMin);

  /* ---------- el cero: tirador (data-cero="<valor>") o candado (data-cero="fijo") ---------- */
  const ceroOp = paralelo ? null : op('cero'), fijo = /^fijo$/i.test(String(ceroOp ?? '').trim());
  const c0 = !fijo && ceroOp != null && Number.isFinite(num(ceroOp, NaN)) && si(op('tirador'), true) ? num(ceroOp, 0) : null;
  const hayTir = c0 != null;
  const pisoV = op('piso') != null && Number.isFinite(num(op('piso'), NaN)) ? num(op('piso'), 0) : null;
  const techoV = op('techo') != null && Number.isFinite(num(op('techo'), NaN)) ? num(op('techo'), 0) : null;
  const origen0 = hayTir ? c0 : pisoV != null ? pisoV : (R0.de <= 0 && R0.a >= 0 ? 0 : R0.de);
  const cDe = num(op('ceroDe'), R0.de), cA = num(op('ceroA'), R0.a);
  const cPaso = Math.abs(num(op('ceroPaso'), R0.paso)) || R0.paso, cSalto = Math.abs(num(op('ceroSalto'), discreta ? salto : R0.paso / 10)) || R0.paso / 10;
  const limC = v => Math.max(cDe, Math.min(cA, +(Math.round(v / cSalto) * cSalto).toFixed(8)));

  /* ---------- los casos: «a b», «a=secundario | b» o una lista de { clave, valor, tono, rotulo, regla } ---------- */
  const casos = (() => {
    let v = op('casos') ?? op('personas') ?? (esq.marca && typeof esq.marca === 'object' ? esq.marca : null);
    v = v == null ? 'a' : leer(v);
    const l = Array.isArray(v) ? v : v && typeof v === 'object' ? [v] : String(v).split(/[\s|,]+/).filter(Boolean);
    return l.map((o, j) => {
      let k, tono, def = null, rot = '', R = R0;
      if (o && typeof o === 'object') {
        k = String(o.clave ?? o.k ?? j + 1); tono = o.tono; rot = o.rotulo ?? '';
        def = o.valor != null && Number.isFinite(num(o.valor, NaN)) ? num(o.valor, 0) : null;
        if (o.regla != null) { R = reglaDe(o.regla); if (!R) { avisar(`${quien}: el caso «${k}» nombra la regla «${o.regla}», que no existe (${reglas.map(r => r.k).join(', ')})`); R = R0; } }
      } else { const m = String(o).split('='); k = m[0].trim(); tono = m[1]; }
      tono = TONOS.includes(String(tono ?? '').trim()) ? String(tono).trim() : TONOS[Math.min(j, 2)];
      return { j, k, cls: nombreClase(k), tono, def, rot: String(rot), R, id: 'm:' + k, ultimo: -1 };
    });
  })();
  const C = Object.fromEntries(casos.map(c => [c.k.toLowerCase(), c]));
  const caso = (t, callar) => { const c = C[String(t).toLowerCase().trim()]; if (!c && !callar) avisar(`${quien}: «${t}» no es una de sus marcas (${casos.map(q => q.k).join(', ')})`); return c || null; };
  const grano = R => discreta ? salto : Math.pow(10, -R.dec);
  /* hasta dónde llega una marca: la regla y, en una sola regla, lo que sus dominios estiren más allá (13 dic) */
  const ext = { de: R0.de, a: R0.a };
  if (!paralelo) [...estadosDe(op), cambios(String(op('inicial') ?? ''))].forEach(e => {
    for (const k in e) if (k.trim() === 'dominio' && !/^no$/i.test(String(e[k] ?? '').trim())) { const l = numeros(String(e[k] ?? '')); if (l.length === 2 && l[1] > l[0]) { ext.de = Math.min(ext.de, l[0]); ext.a = Math.max(ext.a, l[1]); } }
  });
  const red = (v, R) => { const g = grano(R), L = R === R0 ? ext : R; return Math.max(L.de, Math.min(L.a, +(R.de + Math.round((v - R.de) / g) * g).toFixed(8))); };
  /* (14 dic) las bandas de rangos de los datos: «rangos» = [{ de, a, rotulo }]; un estado «rangos=si» las pone todas */
  const rgDatos = (() => {
    const v = paralelo || op('rangos') == null ? null : leer(op('rangos'));
    return Array.isArray(v) ? v.filter(o => o && typeof o === 'object' && num(o.a, NaN) > num(o.de, NaN)).map(o => ({ de: num(o.de, 0), a: num(o.a, 0), rotulo: String(o.rotulo ?? '') })) : [];
  })();
  /* un valor cae en la banda i si está entre sus límites (el de arriba queda fuera, salvo en la última) */
  const enBanda = (p, l, i) => p >= l[i][0] - 1e-9 && (p < l[i][1] - 1e-9 || (i === l.length - 1 && p <= l[i][1] + 1e-9));
  const desOp = op('desempeno'), tonoDes = desOp && typeof desOp === 'object' && TONOS.includes(desOp.tono) ? desOp.tono : 'principal';

  /* ---------- estados ---------- */
  /* «0>1>2>3»: un camino (la marca pasa por cada valor en el mismo paso y queda en el último) */
  const camino = (t, hacer) => { const l = String(t).split('>').map(s => num(s.trim(), NaN)); return l.length && l.every(Number.isFinite) ? l.map(hacer) : null; };
  const parDe = (v, que) => {
    const l = String(v).trim().split(/[\s,]+/).filter(Boolean).map(t => caso(t)).filter(Boolean).map(c => c.k);
    if (l.length !== 2 || l[0] === l[1]) { avisar(`${quien}: ${que}=«${v}» pide dos marcas (${que}=a b)`); return null; }
    return l;
  };
  const CLAVES_E = ['marca', 'tono', 'cero', 'dominio', 'diferencia', 'veces', 'negar', 'resaltar', 'bajo-piso', 'piso', 'techo', 'desempeno', 'atenuar', 'foco', 'cifras', 'arrastrar', 'ver', 'puntos', 'alinear', 'rangos', 'candado'];
  const soloUna = k => { if (paralelo) avisar(`${quien}: ${k}= es de una sola regla (sin data-reglas)`); return !paralelo; };
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim() === 'bajoPiso' ? 'bajo-piso' : k0.trim(), v = String(e[k0] ?? '').trim(), no = /^no$/i.test(v) || !v;
      if (k === 'n') { o.n = e[k0]; continue; }
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'marca') {
        o.m = {}; o.rutas = {};
        if (/^no$/i.test(v)) { casos.forEach(c => { o.m[c.k] = null; }); continue; }
        v.split(/\s+/).filter(Boolean).forEach(tok => {
          const i = tok.indexOf(':');
          let c = caso(i < 0 ? tok : tok.slice(0, i), true), val = i < 0 ? null : tok.slice(i + 1);
          if (!c && i < 0 && casos.length === 1) { c = casos[0]; val = tok; }
          if (!c) { avisar(`${quien}: marca=«${tok}» va como «marca:valor» (${casos.map(q => q.k).join(', ')})`); return; }
          if (val == null) { if (c.def == null) { avisar(`${quien}: marca=«${tok}» no trae valor y la marca no tiene uno en sus datos`); return; } val = String(c.def).replace('.', ','); }
          if (/^no$/i.test(val)) { o.m[c.k] = null; return; }
          const r = camino(val, x => red(x, c.R));
          if (!r) { avisar(`${quien}: marca=«${tok}»: «${val}» no es un valor de la regla`); return; }
          o.m[c.k] = r[r.length - 1]; o.rutas[c.k] = r;
        });
      }
      else if (k === 'tono') { o.tono = {}; v.split(/\s+/).filter(Boolean).forEach(tok => { const [a, t] = tok.split(':'), c = caso(a); if (c && TONOS.includes(t)) o.tono[c.k] = t; else if (c) avisar(`${quien}: tono=«${tok}» (${TONOS.join(', ')})`); }); }
      else if (k === 'cero') {
        if (/^intenta/i.test(v)) { if (fijo) o.intenta = true; else avisar(`${quien}: cero=intenta es para una regla con data-cero="fijo"`); }
        else if (!hayTir) avisar(`${quien}: cero=«${v}» pide un tirador (data-cero="0" en la figura o «cero» en sus datos)`);
        else { const r = camino(v, limC); if (r) { o.cero = r[r.length - 1]; o.ceroRuta = r; } else avisar(`${quien}: cero=«${v}» no es un valor (cero=500, o cero=300>0)`); }
      }
      else if (k === 'dominio') { if (!soloUna(k)) continue; const l = no ? [] : numeros(v); if (no) o.dom = null; else if (l.length === 2 && l[1] > l[0]) o.dom = l; else avisar(`${quien}: dominio=«${v}» (dominio=4 5, o no)`); }
      else if (k === 'diferencia') o.dif = no ? null : parDe(v, k);
      else if (k === 'veces') { if (soloUna(k)) o.veces = no ? [] : v.split(/[,+]/).map(t => parDe(t, k)).filter(Boolean); }
      else if (k === 'negar') {
        if (no) { o.negP = null; o.negV = false; continue; }
        v.split(/\s+/).forEach(t => { if (/^veces$/i.test(t)) o.negV = true; else if (Number.isFinite(num(t, NaN)) && soloUna(k)) o.negP = num(t, 0); else avisar(`${quien}: negar=«${t}» (un valor de la regla, veces o no)`); });
      }
      else if (k === 'resaltar') { if (!soloUna(k)) continue; const l = no ? [] : numeros(v); if (no) o.resal = null; else if (l.length === 2 && l[1] > l[0]) o.resal = l; else avisar(`${quien}: resaltar=«${v}» (resaltar=2 3, o no)`); }
      else if (k === 'puntos') {                          /* el diagrama de puntos: la lista entera, «+v» (suma) o no */
        if (!soloUna(k)) continue;
        if (no) { o.pts = []; o.ptsU = false; continue; }
        /* (14 dic) «puntos=DATOS.medidas.edad.personas»: la lista sale de los datos */
        const mas = v[0] === '+', deRuta = RUTA.test(v.replace(/^\+/, '').trim());
        const l = deRuta ? numeros(v.replace(/^\+/, '').trim()) : v.replace(/\+/g, ' ').trim().split(/\s+/).filter(Boolean).map(t => num(t, NaN));
        if (!l.length || !l.every(Number.isFinite)) { avisar(`${quien}: puntos=«${v}» (puntos=4 4 6, puntos=+6 o no)`); continue; }
        if (mas) o.ptsMas = l.map(x => red(x, R0)); else { o.pts = l.map(x => red(x, R0)); o.ptsU = false; }
      }
      /* (14 dic) los rangos: los límites en orden («18 30 50 80» da tres bandas), «si» (los de sus datos) o no */
      else if (k === 'rangos') {
        if (!soloUna(k)) continue;
        if (no) { o.rg = null; continue; }
        if (/^(s[ií]|tod[oa]s)$/i.test(v)) { if (rgDatos.length) o.rg = rgDatos.map(b => [b.de, b.a]); else avisar(`${quien}: rangos=si pide «rangos» en sus datos ([{ de, a, rotulo }])`); continue; }
        const l = numeros(v);
        if (l.length >= 2 && l.every((x, i) => Number.isFinite(x) && (!i || x > l[i - 1]))) o.rg = l.slice(1).map((x, i) => [l[i], x]);
        else avisar(`${quien}: rangos=«${v}» (los límites en orden: rangos=18 30 50 80; si, con «rangos» en sus datos; o no)`);
      }
      else if (k === 'bajo-piso' || k === 'piso' || k === 'techo') o[k === 'bajo-piso' ? 'bajo' : k] = si(v, true);
      /* (14 dic; cosecha de la Clase 4) el dibujo del candado del cero fijo se va o vuelve con un fundido; la raya del cero se queda */
      else if (k === 'candado') { if (fijo) o.cand = si(v, true); else avisar(`${quien}: candado= es para una regla con data-cero="fijo"`); }
      else if (k === 'desempeno') {
        if (!paralelo) { avisar(`${quien}: desempeno= es de las reglas en paralelo (data-reglas)`); continue; }
        if (no) { o.des = null; continue; }
        const r = camino(v, x => Math.max(0, Math.min(1, x)));
        if (r) { o.des = r[r.length - 1]; o.desRuta = r; } else avisar(`${quien}: desempeno=«${v}» va de 0 a 1 (desempeno=0,5>0,8)`);
      }
      else if (k === 'atenuar') {
        if (no) o.aten = []; else if (/^todo$/i.test(v)) o.aten = ['todo'];
        else o.aten = v.split(/[\s,]+/).filter(Boolean).map(t => { const c = caso(t, true), r = reglaDe(t); if (c) return c.id; if (r) return 'r:' + r.k; if (/^desempe/i.test(t)) return 'des'; avisar(`${quien}: atenuar=«${t}» no es una marca, una regla, «desempeno» ni «todo»`); return null; }).filter(Boolean);
      }
      else if (k === 'foco') { const t = v.toLowerCase(); if (no) o.foco = 'no'; else if (t === 'valores' || t === 'regla') o.foco = t; else avisar(`${quien}: foco=«${v}» (valores, regla o no)`); }
      else if (k === 'cifras') o.cifras = si(v, true);
      /* (14 dic) en paralelo: «alinear=valores 0 12» pone cada regla en su rango sobre un eje de valores común (las que se
         pasan del eje siguen con una flecha); «alinear=no» vuelve a piso con piso y techo con techo (TRANSFORMAR) */
      else if (k === 'alinear') {
        if (!paralelo) { avisar(`${quien}: alinear= es de varias reglas en paralelo (data-reglas)`); continue; }
        const l = v.split(/\s+/).filter(t => !/^valores?$/i.test(t)).map(M.numero);
        if (no || /^(recorrido|piso)/i.test(v)) o.alin = null; else if (l.length === 2 && l[1] > l[0]) o.alin = l; else avisar(`${quien}: alinear=«${v}» (alinear=valores 0 12, o no)`);
      }
      else if (k === 'arrastrar') {
        o.arr = no ? [] : /^tod[oa]s?$/i.test(v) ? [...casos.map(c => c.id), 'cero', 'des'] : v.split(/[\s,]+/).filter(Boolean).map(t => { if (/^cero$/i.test(t)) return 'cero'; if (/^desempe/i.test(t)) return 'des'; const c = caso(t); return c && c.id; }).filter(Boolean);
      }
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map((e, i) => Object.assign(normal(e), { n: i + 1 }));
  const ultimo = { cero: -1, des: -1 };
  estados.forEach((e, i) => { if (e.m) for (const k in e.m) C[k.toLowerCase()].ultimo = i; if (e.cero != null) ultimo.cero = i; if (e.des !== undefined) ultimo.des = i; });
  const clon = s => JSON.parse(JSON.stringify(s));
  const CAMPOS = ['cero', 'dom', 'dif', 'veces', 'negP', 'negV', 'resal', 'bajo', 'piso', 'techo', 'des', 'aten', 'foco', 'cifras', 'arr', 'ver', 'n', 'pts', 'ptsU', 'alin', 'rg', 'cand'];
  const llanoS = { ver: true, n: 0, m: Object.fromEntries(casos.map(c => [c.k, null])), tono: Object.fromEntries(casos.map(c => [c.k, c.tono])), cero: c0, dom: null, dif: null, veces: [],
    negP: null, negV: false, resal: null, bajo: false, piso: false, techo: false, des: null, aten: [], foco: 'no', cifras: si(op('cifras'), true), arr: [], pts: [], ptsU: false, alin: null, rg: null, cand: true };
  const siguiente = (s0, e) => {
    const s = clon(s0);
    if (e.m) Object.assign(s.m, e.m);
    if (e.tono) Object.assign(s.tono, e.tono);
    CAMPOS.forEach(q => { if (e[q] !== undefined) s[q] = e[q]; });
    if (e.ptsMas) { s.pts = s.pts.concat(e.ptsMas); s.ptsU = true; }
    return s;
  };
  /* el estado inicial va en data-inicial, con la gramática de un estado («marca=a b; diferencia=a b») */
  const eIni = normal(cambios(String(op('inicial') ?? '')));
  const inicial = Object.assign(siguiente(llanoS, eIni), { n: 0 });
  const todosS = [eIni, ...estados];
  const anot = si(op('anotacion'), false);
  const usaVeces = Math.max(anot && !paralelo ? 1 : 0, ...todosS.map(e => (e.veces || []).length));
  const usaDif = anot || todosS.some(e => e.dif);
  const bajoOp = op('bajoPiso'), usaBajo = (bajoOp != null && si(bajoOp, true)) || todosS.some(e => e.bajo);
  /* la pila más alta del diagrama de puntos en esta aparición (para guardarle su alto) */
  const maxPila = (() => { let s = inicial, m = 0; const mira = () => { const n = {}; s.pts.forEach(p => { const k = String(p); n[k] = (n[k] || 0) + 1; m = Math.max(m, n[k]); }); }; mira(); estados.forEach(e => { s = siguiente(s, e); mira(); }); return m; })();

  /* ---------- geometría: fija para la figura (el mismo dibujo en cada recorrido) ---------- */
  const L_ = letraDe(), { T, X: DL, S: SANS, MO: MONO } = L_, D26 = DL(26), D28 = DL(28);   /* cuánto crece cada texto con el piso del estilo (0 sin él) */
  const W = num(op('ancho'), 1400), MG = 8;
  /* (14 dic) la distancia entre reglas en paralelo (data-fila; 106 por defecto, 80 como mínimo) */
  const FILA = (paralelo ? Math.max(80, num(op('fila'), 106)) : 106) + D26 * 1.6;
  const nombre = String(op('nombre') ?? '').trim();
  const FR = SANS(28), FN = MONO(26), FU = SANS(26);
  const wRot = paralelo ? Math.ceil(Math.max(0, ...reglas.map(r => r.rotulo ? ancho(sinTags(M.t(r.rotulo)), FR) : 0))) : 0;
  const wUni = unidad ? Math.ceil(ancho(unidad, FU)) + 18 : 0;
  const xIzq = MG + (wRot ? wRot + 30 : 0) + 34, x1 = W - MG - Math.max(40, wUni + 12);
  const bajoU = Number.isFinite(num(bajoOp, NaN)) ? num(bajoOp, 0) : 0;
  const wBajo = !usaBajo ? 0 : paralelo ? 110 : bajoU > 0 ? (x1 - xIzq) * bajoU / (R0.a - R0.de + bajoU) : (x1 - xIzq) * .2;
  const x0 = xIzq + wBajo;
  if (sonda) {                                          /* los números de la regla no se pisan ni se quitan para que quepan */
    const anchoN = (de, a, paso, d) => { let m = 0; for (let v = de, i = 0; v <= a + 1e-9 && i < 400; v += paso, i++) m = Math.max(m, ancho(M.fmt(+v.toFixed(8), d), FN)); return m; };
    if (x1 - x0 < 300 || (nombre && ancho(sinTags(M.t(nombre)), SANS(28, 600)) > W - 2 * MG)) falla();
    if (paralelo) reglas.forEach(R => { const px = R.paso / (R.a - R.de) * (x1 - x0), w = R.letras ? Math.max(...R.letras.map(l => ancho(l, FN))) : anchoN(R.de, R.a, R.paso, R.decPaso); if (w + 8 > Math.max(1, Math.ceil(60 / px)) * px) falla(); });
    else [[R0.de, R0.a], ...todosS.map(e => e.dom).filter(Boolean)].forEach(([de, a]) => { const px = R0.paso / (a - de) * (x1 - x0); if (anchoN(de, a, R0.paso, R0.decPaso) + 8 > Math.max(1, Math.ceil(56 / px)) * px) falla(); });
  }
  if (x1 - x0 < 300) avisar(`${quien}: la regla queda de ${Math.round(x1 - x0)} px; agrande data-ancho (${W})`);
  /* (14 dic) los rangos: los puntos de cada banda van en renglones, centrados; cuántos renglones pide la banda más llena */
  const PASO_RG = 24;
  const porRenglon = b => Math.max(1, Math.floor(((b[1] - b[0]) / (R0.a - R0.de) * (x1 - x0) - 22) / PASO_RG));
  const filasRg = (() => {
    if (paralelo) return 0;
    let s = inicial, m = 0;
    const mira = () => { if (s.rg) s.rg.forEach((b, i) => { m = Math.max(m, 1, Math.ceil(s.pts.filter(p => enBanda(p, s.rg, i)).length / porRenglon(b))); }); };
    mira(); estados.forEach(e => { s = siguiente(s, e); mira(); });
    return m;
  })();
  let y = 4, yNom = 0;
  if (nombre) { yNom = y + 18 + D28 / 2; y += 50 + D28; }
  const G = {};
  if (!paralelo) {
    const dosFilas = casos.length > 1;
    /* los puntos van por encima de la cabeza de la marca (60 px sobre la línea, 19 px por punto): si no caben, la regla baja */
    if (maxPila) y += Math.max(0, 70 + (maxPila - 1) * 19 - 86 - D26 - (dosFilas ? 30 + D26 : 0) - (nombre ? 0 : 4));
    G.yT = y + (dosFilas ? 30 + D26 : 0) + 18 + 68 + D26; G.yL = G.yT + 46 + D26 / 2; y = G.yT + 64 + D26;
    if (hayTir || fijo || pisoV != null || techoV != null) { G.yK = y + 20 + D26 / 2; y += 48 + D26; }
    G.yV = Array.from({ length: usaVeces }, (_, i) => y + 18 + D28 / 2 + i * (42 + D28)); y += usaVeces * (42 + D28);
    if (usaDif) { G.yD = y + 16; G.yDR = y + 50 + D28 / 2; y += 70 + D28; }
    if (filasRg) { G.yR = y + 12; G.hR = 44 + (filasRg - 1) * 22; G.yRR = G.yR + G.hR + 26 + D26 / 2; G.yRC = G.yRR + 38 + (D26 + DL(30)) / 2; y = G.yRC + 20 + DL(30) / 2; }
  } else {
    G.yTop = y + 14; y += 34; G.yFin = y + 40 + D26 + (reglas.length - 1) * FILA;
    reglas.forEach((r, i) => { r.y = y + 40 + D26 + i * FILA; });
    y = reglas[reglas.length - 1].y + 60 + D26;
    if (usaDif) { G.yD = y + 12; y += 30; }
  }
  const H = Math.ceil(y + 6);

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-medida');
  L_.poner(svg);
  svg.classList.add(paralelo ? 'paralelo' : discreta ? 'discreta' : 'continua');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const linea4 = (l, xA, yA, xB, yB) => { l.setAttribute('x1', r1(xA)); l.setAttribute('y1', r1(yA)); l.setAttribute('x2', r1(xB)); l.setAttribute('y2', r1(yB)); };
  const fijos = [];
  if (nombre) fijos.push(escribirSVG(raiz, MG, yNom, renglonesSVG(nombre, Infinity, SANS(28, 600))[0], 'nombre-medida inicio'));
  /* debajo de las reglas: lo que la regla no alcanza, el tramo de la diferencia y los recuadros */
  const gBajo = M.svg('g', { class: 'bajo-piso' }, raiz);
  const bajoL = reglas.map(() => M.svg('line', { class: 'linea-bajo' }, gBajo)), bajoP = reglas.map(() => M.svg('path', { class: 'punta-bajo' }, gBajo));
  const gDif = M.svg('g', { class: 'tramo' }, raiz);
  const difG = [0, 1].map(() => M.svg('line', { class: 'guia' }, gDif)), difL = M.svg('line', { class: 'cuerpo' }, gDif), difT = [0, 1].map(() => M.svg('line', { class: 'tic' }, gDif));
  const difR = texto(gDif, 0, G.yDR ?? 0, '', 'rotulo-tramo');
  const gResal = M.svg('g', { class: 'resaltar' }, raiz), resalL = M.svg('line', { class: 'lleno' }, gResal), resalR = M.svg('rect', { class: 'recuadro', rx: 10 }, gResal);
  /* el desempeño: una marca que cruza todas las reglas y lee su valor en cada una */
  let gDes = null, desT = [];
  if (paralelo) {
    gDes = M.svg('g', { class: `desempeno tono-${tonoDes}`, role: 'slider', 'aria-label': sinTags(M.t('Desempeño')) }, raiz);
    const yb = G.yFin + 26;
    M.svg('circle', { class: 'aro', cy: r1(G.yTop), r: 17 }, gDes);
    M.svg('line', { class: 'trazo', x1: 0, x2: 0, y1: r1(G.yTop + 4), y2: r1(yb) }, gDes);
    M.svg('circle', { class: 'cabeza', cy: r1(G.yTop), r: 10 }, gDes);
    desT = reglas.map((R, i) => texto(gDes, 0, R.y - 26 - D26 / 2, '', 'lectura'));
    M.svg('rect', { class: 'toque', x: -34, y: r1(G.yTop - 20), width: 68, height: r1(yb - G.yTop + 24) }, gDes);
  }
  /* las reglas */
  const yDe = R => paralelo ? R.y : G.yT;
  reglas.forEach(R => {
    R.g = M.svg('g', { class: `regla r-${R.cls}` }, raiz);
    const yy = yDe(R);
    R.linea = M.svg('path', { class: 'linea-regla', d: `M${r1(x0)} ${r1(yy)}H${r1(x1)}` }, R.g);
    R.gT = M.svg('g', { class: 'ticks' }, R.g);
    if (paralelo) {
      if (R.rotulo) escribirSVG(R.g, MG, yy, renglonesSVG(R.rotulo, Infinity, FR)[0], 'rotulo-regla inicio');
      /* sus marcas y números los dibuja pintarParalelo (14 dic: siguen a alinear=) */
      R.piso = M.svg('g', { class: 'piso' }, R.g); R.techo = M.svg('g', { class: 'techo' }, R.g);
    }
  });
  const gReglas = reglas.map(R => R.g);
  /* piso y techo de una sola regla: dos topes con su rótulo */
  let gPiso = null, gTecho = null;
  if (!paralelo) {
    const tope = (v, t, cls) => {
      const g = M.svg('g', { class: cls }, R0.g);
      if (v == null) return g;
      g.dataset.v = String(v);
      M.svg('line', { class: 'tope', y1: r1(G.yT - 24), y2: r1(G.yT + 24) }, g);
      texto(g, 0, G.yK, sinTags(M.t(t)), 'rotulo-tope');
      return g;
    };
    gPiso = tope(pisoV, String(op('rotuloPiso') ?? 'piso'), 'piso'); gTecho = tope(techoV, String(op('rotuloTecho') ?? 'techo'), 'techo');
    if (unidad) texto(R0.g, x1 + 16, G.yT, unidad, 'unidad inicio');
  }
  /* el tirador del cero (o su candado) */
  let gTir = null, tirCruz = null, tirCand = null;
  if (hayTir || fijo) {
    gTir = M.svg('g', { class: 'tirador' + (fijo ? ' candado' : ''), role: fijo ? 'img' : 'slider', 'aria-label': sinTags(M.t(fijo ? 'El cero está fijo' : 'El cero de la regla')) }, R0.g);
    M.svg('line', { class: 'cero', x1: 0, x2: 0, y1: r1(G.yT - 16), y2: r1(G.yT + 20) }, gTir);
    if (hayTir) {
      texto(gTir, 0, G.yL, '0', 'numero cero');
      M.svg('circle', { class: 'aro', cy: r1(G.yK), r: 23 }, gTir);
      M.svg('circle', { class: 'pomo', cy: r1(G.yK), r: 16 }, gTir);
      M.svg('path', { class: 'flechas', d: `M-5 ${r1(G.yK - 6)}l-6 6l6 6M5 ${r1(G.yK - 6)}l6 6l-6 6` }, gTir);
    } else {
      tirCand = M.svg('g', { class: 'cerrojo' }, gTir);
      M.svg('path', { class: 'arco', d: `M-8 ${r1(G.yK)}v-7a8 8 0 0 1 16 0v7` }, tirCand);
      M.svg('rect', { class: 'cuerpo', x: -13, y: r1(G.yK), width: 26, height: 20, rx: 4 }, tirCand);
    }
    tirCruz = M.svg('path', { class: 'cruz', d: `M-13 ${r1(G.yT - 13)}l26 26M13 ${r1(G.yT - 13)}l-26 26` }, gTir);
    M.svg('rect', { class: 'toque', x: -30, y: r1(G.yT - 24), width: 60, height: r1(G.yK + 28 - (G.yT - 24)) }, gTir);
  }
  /* los recuadros del piso y del techo, el punto negado y las copias */
  const gRecP = M.svg('rect', { class: 'recuadro recuadro-piso', rx: 10 }, raiz), gRecT = M.svg('rect', { class: 'recuadro recuadro-techo', rx: 10 }, raiz);
  {
    const ya = paralelo ? reglas[0].y - 46 - D26 : G.yT - 34, yb = paralelo ? reglas[reglas.length - 1].y + 58 + D26 : (G.yK ?? G.yL) + 22 + D26 / 2;
    const xp = paralelo || pisoV == null ? x0 : x0 + (pisoV - R0.de) / (R0.a - R0.de) * (x1 - x0), xt = paralelo || techoV == null ? x1 : x0 + (techoV - R0.de) / (R0.a - R0.de) * (x1 - x0);
    /* en paralelo el recuadro abarca también las lecturas del desempeño, que quedan del lado de adentro */
    [[gRecP, xp, 1], [gRecT, xt, -1]].forEach(([r, xx, lado]) => { const a = paralelo ? 38 : 34, b = paralelo ? 78 : 34; r.setAttribute('x', r1(lado > 0 ? xx - a : xx - b)); r.setAttribute('y', r1(ya)); r.setAttribute('width', a + b); r.setAttribute('height', r1(yb - ya)); });
  }
  const gNeg = M.svg('path', { class: 'negado' }, raiz);
  const gCop = M.svg('g', { class: 'copias' }, raiz);
  /* el diagrama de puntos (13 dic): un punto por valor, apilado sobre la regla */
  const gRg = M.svg('g', { class: 'rangos' }, raiz);   /* (14 dic) las bandas de los rangos, debajo de los puntos */
  const gPts = M.svg('g', { class: 'apilados' }, raiz);
  /* las marcas, una por caso */
  const gM = M.svg('g', { class: 'marcas' }, raiz);
  casos.forEach(c => {
    const yy = yDe(c.R), h = paralelo ? 22 : 26;
    c.g = M.svg('g', { class: `marca m-${c.cls} tono-${c.tono}`, role: 'slider', 'aria-label': sinTags(M.t(nombre || 'valor')) + ' (' + (c.rot ? sinTags(M.t(c.rot)) : c.k) + ')' }, gM);
    M.svg('circle', { class: 'aro', cy: r1(yy - h - 4), r: 17 }, c.g);
    M.svg('line', { class: 'trazo', x1: 0, x2: 0, y1: r1(yy - h), y2: r1(yy + h) }, c.g);
    M.svg('circle', { class: 'cabeza', cy: r1(yy - h - 4), r: paralelo ? 9 : 10 }, c.g);
    c.t = texto(c.g, 0, paralelo ? yy - 30 - D26 / 2 : yy - 68 - D26 / 2, '', 'cifra-marca');
    c.yy = yy;
    M.svg('rect', { class: 'toque', x: -34, y: r1(yy - h - 24), width: 68, height: r1(2 * h + 34) }, c.g);
  });

  /* ---------- pintar: todo lo que depende de los valores en vivo ---------- */
  const nuevoVivo = () => ({ v: Object.fromEntries(casos.map(c => [c.k, null])), tono: Object.fromEntries(casos.map(c => [c.k, c.tono])), c: c0 ?? origen0, lo: R0.de, hi: R0.a, des: null,
    dif: null, difF: 1, veces: [], vF: 1, negV: 0, negP: null, resal: null, bajo: 0, cifras: true, int: 1, pts: [], ptsN: 0, ptsF: 1, ptsG: 1, ptsU: false, al: 0, vlo: 0, vhi: 1, rg: null, rgF: 0 });
  let vivo = nuevoVivo(), st = null, llave = '';
  /* la posición de un valor: en una sola regla, sobre el dominio en vivo (se estira); en paralelo, entre el piso y el techo */
  /* (14 dic) en paralelo, con alinear=valores, cada regla va hacia su rango en el eje común (vivo.al de 0 a 1); las de letras no */
  const X = (p, R) => {
    if (!paralelo) return x0 + (p - vivo.lo) / (vivo.hi - vivo.lo) * (x1 - x0);
    const xr = x0 + (p - R.de) / (R.a - R.de) * (x1 - x0);
    return !vivo.al || R.letras ? xr : xr + (x0 + (p - vivo.vlo) / (vivo.vhi - vivo.vlo) * (x1 - x0) - xr) * vivo.al;
  };
  /* las marcas y los números de cada regla en paralelo; lo que pasa del eje se corta con una flecha y su último valor */
  const anchoNP = R => R.wN ?? (R.wN = Math.max(...(R.letras || [M.fmt(R.de, R.decPaso), M.fmt(R.a, R.decPaso)]).map(t => ancho(t, FN))));
  let llaveP = '';
  const pintarParalelo = () => {
    const k = [vivo.al, vivo.vlo, vivo.vhi].join('|');
    if (k === llaveP) return;
    llaveP = k;
    reglas.forEach(R => {
      const yy = R.y, g = R.gT, xa = X(R.de, R), xr = X(R.a, R), corta = xr > x1 + .5, xb = Math.min(xr, x1), esc = (xb - xa) / (x1 - x0);
      g.textContent = '';
      /* la línea es el mismo trazo (se dibuja al entrar), llevado a su tramo */
      if (Math.abs(esc - 1) < 1e-6 && Math.abs(xa - x0) < .05) R.linea.removeAttribute('transform');
      else R.linea.setAttribute('transform', `translate(${r1(xa)} 0) scale(${esc.toFixed(5)} 1) translate(${r1(-x0)} 0)`);
      const n = Math.round((R.a - R.de) / R.paso);
      let ult = -Infinity;
      for (let i = 0; i <= n; i++) {
        const v = Math.min(R.a, R.de + i * R.paso), xx = X(v, R), ext = i === 0 || (i === n && !corta);
        if (xx > x1 + .5) break;
        M.svg('line', { class: 'tic' + (ext ? ' tope' : ''), x1: r1(xx), x2: r1(xx), y1: r1(yy - (ext ? 16 : 0)), y2: r1(yy + (ext ? 16 : 12)) }, g);
        if ((ext || xx - ult >= (L_.p ? Math.max(60, anchoNP(R) + 8) : 60)) && !(corta && xx > x1 - 96)) { texto(g, xx, yy + 40 + D26 / 2, R.letras ? R.letras[i] : M.fmt(v, R.decPaso), 'numero' + (ext ? ' extremo' : '')); ult = xx; }
      }
      if (corta) {
        M.svg('path', { class: 'punta-regla', d: `M${r1(x1 - 10)} ${r1(yy - 10)}l12 10l-12 10` }, g);
        texto(g, W - MG, yy + 40 + D26 / 2, '… ' + M.fmt(R.a, R.decPaso), 'numero extremo fin');
      }
    });
  };
  const origen = () => hayTir ? vivo.c : origen0;
  const lee = (p, R) => +(p - (hayTir && R === R0 ? vivo.c : 0)).toFixed(8);
  const dentro = p => p >= vivo.lo - 1e-9 && p <= vivo.hi + 1e-9;
  const pintarRegla = () => {
    const k = [vivo.lo, vivo.hi, vivo.c].join('|');
    if (k === llave) return;
    llave = k;
    const g = R0.gT, lo = vivo.lo, hi = vivo.hi, anc = hayTir ? vivo.c : 0;
    g.textContent = '';
    for (let L = 0; L < 4; L++) {
      const s = R0.paso / Math.pow(10, L), px = s / (hi - lo) * (x1 - x0);
      if (L > 0 && (!menores || px < 9)) break;
      const k0 = Math.ceil((lo - anc) / s - 1e-6), k1 = Math.floor((hi - anc) / s + 1e-6);
      if (k1 - k0 > 400) break;
      const cada = L === 0 ? Math.max(1, Math.ceil(56 / px)) : 1;
      const largo = L === 0 ? 18 : Math.max(7, Math.min(18, 7 + (px - 9) / 51 * 11)), alfa = L === 0 ? 1 : Math.max(0, Math.min(1, (px - 60) / 30));
      for (let i = k0; i <= k1; i++) {
        if (L > 0 && i % 10 === 0) continue;
        const xx = X(anc + i * s);
        if (discreta) M.svg('circle', { class: 'punto', cx: r1(xx), cy: r1(G.yT), r: 9 }, g);
        else M.svg('line', { class: 'tic' + (L === 0 ? ' mayor' : ''), x1: r1(xx), x2: r1(xx), y1: r1(G.yT), y2: r1(G.yT + largo) }, g);
        if (alfa > 0 && !(hayTir && i === 0 && L === 0) && (L > 0 || i % cada === 0)) { const t = texto(g, xx, G.yL, M.fmt(+(i * s).toFixed(8), R0.decPaso + L), 'numero'); if (alfa < 1) opac(t, alfa); }
      }
    }
    [gPiso, gTecho].forEach(t => { if (t && t.dataset.v != null) { const p = +t.dataset.v; t.setAttribute('transform', `translate(${r1(X(p))} 0)`); t.style.display = dentro(p) ? '' : 'none'; } });
  };
  const FC = MONO(26), FT = SANS(28, 600);
  const pintar = () => {
    const n = ATEN_D();
    if (!paralelo) pintarRegla(); else pintarParalelo();
    /* el tirador: tiembla cuando se intenta correr un cero fijo (vivo.int va de 0 a 1 y vuelve al reposo) */
    if (gTir) {
      const f = vivo.int, dx = f < 1 ? Math.sin(f * Math.PI * 6) * 11 * (1 - f) : 0, p = origen();
      gTir.setAttribute('transform', `translate(${r1(X(p, R0) + dx)} 0)`);
      gTir.style.display = dentro(p) ? '' : 'none';
      opac(tirCruz, f < 1 ? Math.min(1, f / .12, (1 - f) / .3) : 0);
      if (tirCand) tirCand.setAttribute('transform', f < 1 ? `translate(0 ${r1(G.yK)}) scale(${r3(1 + .3 * Math.sin(f * Math.PI))}) translate(0 ${r1(-G.yK)})` : '');
      if (hayTir) { gTir.setAttribute('aria-valuenow', String(vivo.c)); }
    }
    /* las marcas: su lugar no cambia con el cero; su lectura, sí */
    const vistos = [];
    casos.forEach(c => {
      const p = vivo.v[c.k];
      c.g.setAttribute('class', `marca m-${c.cls} tono-${vivo.tono[c.k]}` + ['libre', 'arrastrando', 'recien'].filter(q => c.g.classList.contains(q)).map(q => ' ' + q).join(''));
      if (p == null) { c.t.textContent = ''; c.t.setAttribute('x', 0); c.t.setAttribute('class', 'cifra-marca'); if (!paralelo) c.t.setAttribute('y', r1(c.yy - 68 - D26 / 2)); c.g.style.display = ''; c.g.removeAttribute('transform'); c.g.removeAttribute('aria-valuenow'); c.g.removeAttribute('aria-valuetext'); return; }
      let xx = X(p, c.R), dy = 0, pv = p;
      if (discreta) {                                    /* la marca salta: no hay lugares entre un valor y el siguiente */
        const u = (p - R0.de) / salto, i = Math.floor(u + 1e-9), f = u - i;
        if (f > 1e-6) { const e = f < .5 ? 2 * f * f : 1 - 2 * (1 - f) * (1 - f); xx = X(R0.de + (i + e) * salto, R0); dy = -26 * Math.sin(Math.PI * f); }
        pv = red(p, R0);
      }
      c.g.setAttribute('transform', `translate(${r1(xx)} ${r1(dy)})`);
      c.g.style.display = paralelo || dentro(p) ? '' : 'none';
      const val = lectura(lee(pv, c.R), c.R), rot = c.rot ? sinTags(M.t(c.rot)) : '';
      const t = vivo.cifras ? (rot ? rot + ' · ' : '') + val : rot;
      c.t.textContent = t;
      c.g.setAttribute('aria-valuenow', String(lee(pv, c.R))); c.g.setAttribute('aria-valuetext', val);
      const w = ancho(t, FC);
      if (paralelo) { const der = xx + 26 + w <= W - MG; c.t.setAttribute('x', der ? 26 : -26); c.t.setAttribute('class', 'cifra-marca ' + (der ? 'inicio' : 'fin')); }
      else {
        const choca = vistos.some(q => Math.abs(q.x - xx) < (q.w + w) / 2 + 16);
        c.t.setAttribute('y', r1(c.yy - 68 - D26 / 2 - (choca ? 30 + D26 : 0)));
        c.t.setAttribute('x', r1(Math.max(MG + w / 2 - xx, Math.min(W - MG - w / 2 - xx, 0))));
      }
      vistos.push({ x: xx, w });
    });
    /* el desempeño */
    if (gDes) {
      const u = vivo.des ?? 0, xx = x0 + u * (x1 - x0);
      gDes.setAttribute('transform', `translate(${r1(xx)} 0)`);
      reglas.forEach((R, i) => {
        const t = vivo.des == null ? '' : leeR(R.de + u * (R.a - R.de), R), der = xx + 16 + ancho(t, FC) <= W - MG;
        desT[i].textContent = t; desT[i].setAttribute('x', der ? 16 : -16); desT[i].setAttribute('class', 'lectura ' + (der ? 'inicio' : 'fin'));
      });
      if (vivo.des != null) gDes.setAttribute('aria-valuenow', String(r3(u))); else gDes.removeAttribute('aria-valuenow');
    }
    /* lo que la regla no alcanza: la propiedad sigue, en tenue, a la izquierda del piso */
    reglas.forEach((R, i) => {
      const xa = paralelo || pisoV == null ? x0 : X(pisoV, R0), xb = xa - (wBajo - 6) * vivo.bajo, yy = yDe(R);
      linea4(bajoL[i], xa, yy, xb, yy);
      bajoP[i].setAttribute('d', vivo.bajo > .02 ? `M${r1(xb + 12)} ${r1(yy - 9)}L${r1(xb)} ${r1(yy)}L${r1(xb + 12)} ${r1(yy + 9)}` : '');
    });
    /* el tramo entre dos marcas: la diferencia, que no cambia al correr el cero */
    const pd = vivo.dif && vivo.dif.every(k => vivo.v[k] != null) ? vivo.dif.map(k => C[k.toLowerCase()]) : null;
    if (pd) {
      const [xa, xb] = pd.map(c => X(vivo.v[c.k], c.R)), xf = xa + (xb - xa) * vivo.difF, yy = G.yD;
      linea4(difL, xa, yy, xf, yy);
      difT.forEach((t, i) => linea4(t, i ? xf : xa, yy - 9, i ? xf : xa, yy + 9));
      difG.forEach((g, i) => { if (paralelo) linea4(g, i ? xb : xa, pd[i].R.y + 26, i ? xb : xa, yy); else linea4(g, 0, 0, 0, 0); });
      const d = Math.abs(vivo.v[pd[0].k] - vivo.v[pd[1].k]);
      const t = paralelo ? sinTags(M.t(String(op('rotuloDiferencia') ?? ''))) : corto(d, R0.dec, 0) + (unidad ? ' ' + unidad : ''), w = ancho(t, FT) / 2 + 4;
      difR.textContent = t; difR.setAttribute('x', r1(Math.max(MG + w, Math.min(W - MG - w, (xa + xb) / 2))));
    } else { [difL, ...difT, ...difG].forEach(l => linea4(l, 0, 0, 0, 0)); difR.textContent = ''; difR.setAttribute('x', 0); }
    /* las copias: desde el cero, el tramo hasta «a», una tras otra hacia «b» (la proporción, que cambia con el cero) */
    gCop.textContent = '';
    vivo.veces.forEach((par, i) => {
      const [a, b] = par.map(k => vivo.v[k]), o = origen();
      if (a == null || b == null) return;
      const g = M.svg('g', { class: `fila f-${i + 1} tono-${vivo.tono[par[0]]}` }, gCop), yy = G.yV[i] ?? G.yV[G.yV.length - 1], ult = i === vivo.veces.length - 1;
      if (!ult) opac(g, n);
      const r = (b - o) / (a - o), ok = a - o > 1e-9 && r > 0 && r <= 24, f = ult ? vivo.vF : 1;
      let xf = X(o, R0);
      const centros = [];
      if (ok) {
        const L = X(a, R0) - X(o, R0), tot = r * f;
        for (let j = 0; j < Math.ceil(tot - 1e-6); j++) {
          const xa = X(o, R0) + j * L, xb = xa + Math.min(1, tot - j) * L;
          if (xb - xa < 5) continue;
          M.svg('line', { class: 'copia' + (j % 2 ? ' par' : ''), x1: r1(xa + 3), x2: r1(xb - 3), y1: r1(yy), y2: r1(yy) }, g);
          [xa, xb].forEach(xx => M.svg('line', { class: 'tic', x1: r1(xx), x2: r1(xx), y1: r1(yy - 9), y2: r1(yy + 9) }, g));
          xf = xb; centros.push((xa + xb) / 2);
        }
      }
      const t = ok ? '× ' + corto(r, 2, 0) : '', w = ancho(t, FT);
      const xt = Math.min(xf + 16, W - MG - w);
      if (t && f > .98) texto(g, xt, yy, t, 'rotulo-veces inicio');
      /* NEGAR: una barra sobre cada copia, de izquierda a derecha, y al final el «× 2» tachado */
      if (ult && ok && vivo.negV > 0) {
        const m = centros.length + 1;
        centros.forEach((xc, j) => { if (vivo.negV >= (j + 1) / m) M.svg('line', { class: 'tachado', x1: r1(xc - 13), y1: r1(yy + 13), x2: r1(xc + 13), y2: r1(yy - 13) }, g); });
        if (vivo.negV >= 1) M.svg('line', { class: 'tachado', x1: r1(xt - 5), y1: r1(yy), x2: r1(xt + w + 5), y2: r1(yy) }, g);
      }
    });
    /* el diagrama de puntos: cada valor en su lugar y, si se repite, uno sobre otro; los que llegan (los ptsN últimos)
       aparecen uno tras otro (ptsF) y el último que se sumó queda en el principal */
    /* (14 dic) los rangos: cada punto que cae en una banda baja a ella y se alinea en su centro, uno tras otro (rgF de
       0 a 1); la cuenta de la banda sube con cada punto que llega */
    const hayRg = !!vivo.rg && G.yR != null, bajan = {}, cuentas = hayRg ? vivo.rg.map(() => 0) : [];
    const xBanda = b => [X(Math.max(b[0], vivo.lo), R0), X(Math.min(b[1], vivo.hi), R0)];
    if (hayRg) {
      const grupos = vivo.rg.map(() => []);
      vivo.pts.forEach((p, i) => { const b = vivo.rg.findIndex((q, j) => enBanda(p, vivo.rg, j)); if (b >= 0 && dentro(p)) grupos[b].push(i); });
      const N = grupos.reduce((n, g) => n + g.length, 0);
      let orden = 0;
      grupos.forEach((g, b) => {
        const [xa, xb] = xBanda(vivo.rg[b]), por = porRenglon(vivo.rg[b]);
        g.forEach((i, q) => {
          const ren = Math.floor(q / por), enRen = Math.min(por, g.length - ren * por), u = Math.max(0, Math.min(1, vivo.rgF * 1.6 - .6 * (N > 1 ? orden / (N - 1) : 0)));
          bajan[i] = { b, x: (xa + xb) / 2 + (q - ren * por - (enRen - 1) / 2) * PASO_RG, y: G.yR + 22 + ren * 22, f: u * u * (3 - 2 * u) };
          orden++;
        });
      });
    }
    gPts.textContent = '';
    if (vivo.pts.length && vivo.ptsG > 0) {
      const pila = {}, nP = vivo.pts.length, i0 = nP - vivo.ptsN;
      vivo.pts.forEach((p, i) => {
        const k = String(p), j = pila[k] = (pila[k] || 0) + 1;
        if (!dentro(p)) return;
        const d = bajan[i], xp = X(p, R0), yp = G.yT - 60 - (j - 1) * 19;
        const c = M.svg('circle', { class: 'dato' + (vivo.ptsU && i === nP - 1 ? ' ultimo' : ''), cx: r1(d ? lerp(xp, d.x, d.f) : xp), cy: r1(d ? lerp(yp, d.y, d.f) : yp), r: 8 }, gPts);
        const a = vivo.ptsG * (i >= i0 ? Math.max(0, Math.min(1, vivo.ptsF * vivo.ptsN - (i - i0))) : 1);
        if (a < 1) opac(c, a);
        if (d && d.f > .995 && a > .5) cuentas[d.b]++;
      });
    }
    gRg.textContent = '';
    if (hayRg) vivo.rg.forEach((b, j) => {
      const [xa, xb] = xBanda(b);
      if (xb - xa < 12) return;
      const g = M.svg('g', { class: `rango b-${j + 1}` }, gRg), dato = rgDatos.find(q => q.de === b[0] && q.a === b[1]);
      M.svg('rect', { class: 'caja-rango', x: r1(xa + 3), y: r1(G.yR), width: r1(xb - xa - 6), height: G.hR, rx: 10 }, g);
      texto(g, (xa + xb) / 2, G.yRR, dato && dato.rotulo ? sinTags(M.t(dato.rotulo)) : corto(b[0], R0.dec, 0) + '–' + corto(b[1], R0.dec, 0), 'rotulo-rango');
      texto(g, (xa + xb) / 2, G.yRC, M.fmt(cuentas[j], 0), 'cuenta-rango');
    });
    /* un punto que no es un valor de la regla, tachado */
    gNeg.setAttribute('d', vivo.negP != null ? `M${r1(X(vivo.negP, R0) - 13)} ${r1(G.yT - 13)}l26 26m0 -26l-26 26` : '');
    /* un tramo de la regla, en un recuadro (en la continua, lleno) */
    if (vivo.resal) {
      const [xa, xb] = vivo.resal.map(p => X(p, R0));
      Object.entries({ x: xa - 14, y: G.yT - 30, width: xb - xa + 28, height: 60 }).forEach(([k, v]) => resalR.setAttribute(k, r1(v)));
      linea4(resalL, discreta ? 0 : xa, discreta ? 0 : G.yT, discreta ? 0 : xb, discreta ? 0 : G.yT);
      resalL.style.display = discreta ? 'none' : '';
    } else { ['x', 'y', 'width', 'height'].forEach(k => resalR.setAttribute(k, 0)); linea4(resalL, 0, 0, 0, 0); resalL.style.display = 'none'; }
    /* una línea de largo cero con borde redondeado se pinta como un punto en el origen: se oculta (12 dic, 02-contar-medir de la Clase 4) */
  };

  /* ---------- las asas: las marcas, el tirador del cero y el desempeño ---------- */
  const arr = { mano: {}, tween: null, oyentes: new Set(), ultimo: null };
  const hayMano = () => Object.keys(arr.mano).length > 0;
  const efectivo = () => {
    if (!st || !hayMano()) return st;
    const s = clon(st);
    for (const id in arr.mano) { if (id === 'cero') s.cero = arr.mano[id]; else if (id === 'des') s.des = arr.mano[id]; else s.m[id.slice(2)] = arr.mano[id]; }
    return s;
  };
  const vecesDe = s => s.veces.map(par => { const [a, b] = par.map(k => s.m[k]), o = hayTir ? s.cero : origen0; return a != null && b != null && a - o > 1e-9 ? +((b - o) / (a - o)).toFixed(6) : null; });
  const calculo = () => {
    const s = efectivo() || inicial, c = hayTir ? s.cero : 0;
    return { cero: hayTir ? s.cero : fijo ? 'fijo' : null,
      valores: Object.fromEntries(casos.map(q => [q.k, s.m[q.k] == null ? null : +(s.m[q.k] - (q.R === R0 ? c : 0)).toFixed(8)])),
      posiciones: Object.fromEntries(casos.map(q => [q.k, s.m[q.k]])),
      diferencia: s.dif && s.dif.every(k => s.m[k] != null) ? +Math.abs(s.m[s.dif[0]] - s.m[s.dif[1]]).toFixed(8) : null,
      veces: vecesDe(s), desempeno: s.des,
      rangos: s.rg ? s.rg.map((b, i) => ({ de: b[0], a: b[1], cuenta: s.pts.filter(p => enBanda(p, s.rg, i)).length })) : null,
      lecturas: paralelo && s.des != null ? Object.fromEntries(reglas.map(R => [R.k, +(R.de + s.des * (R.a - R.de)).toFixed(R.dec)])) : null };
  };
  const asaDe = id => id === 'cero' ? aTir : id === 'des' ? aDes : (C[id.slice(2).toLowerCase()] || {}).asa;
  const valorAsa = (s, id) => id === 'cero' ? s.cero : id === 'des' ? s.des : s.m[id.slice(2)];
  const emitir = (id, v, origenE, final) => {
    const k = calculo(), c = id.startsWith('m:') ? C[id.slice(2).toLowerCase()] : null;
    const valor = c ? k.valores[c.k] : v;
    const d = Object.assign({ valor, quien: c ? c.k : id === 'des' ? 'desempeno' : 'cero', posicion: v, texto: c ? lectura(valor, c.R) : id === 'cero' ? lectura(v, R0) : M.fmt(v, 2),
      origen: origenE, final, instantaneo: !!M.instantaneo, perilla: fig, figura: fig }, k);
    arr.ultimo = d;
    arr.oyentes.forEach(fn => { try { fn(d.valor, d); } catch (err) { console.error(err); } });
    fig.dispatchEvent(new CustomEvent('motor:perilla', { detail: d, bubbles: true }));
  };
  const cambio = () => fig.dispatchEvent(new CustomEvent('medida:cambio', { bubbles: true, detail: Object.assign(calculo(), { figura: fig }) }));
  const soltarArr = () => { if (arr.tween) { arr.tween.kill(); arr.tween = null; } };
  const ajustar = (id, v) => {
    if (id === 'cero') return limC(v);
    if (id === 'des') return Math.max(0, Math.min(1, Math.round(v * 100) / 100));
    const c = C[id.slice(2).toLowerCase()];
    return paralelo ? red(v, c.R) : Math.max(vivo.lo, Math.min(vivo.hi, red(v, c.R)));
  };
  const ponerVivo = (id, v) => { if (id === 'cero') vivo.c = v; else if (id === 'des') vivo.des = v; else vivo.v[id.slice(2)] = v; };
  const ponerMano = (id, v, final) => {
    v = ajustar(id, v);
    arr.mano[id] = v;
    ponerVivo(id, v);
    pintar();
    emitir(id, v, 'mano', final);
    if (final) cambio();
  };
  /* lo hecho a mano dura hasta el próximo cambio de paso: las asas vuelven a su valor */
  const volverArr = () => {
    soltarArr();
    if (!hayMano() || !st) return;
    const ids = Object.keys(arr.mano).filter(id => valorAsa(st, id) != null), o = { f: 0 }, desde = Object.assign({}, arr.mano);
    const poner = f => { ids.forEach(id => ponerVivo(id, lerp(desde[id], valorAsa(st, id), f))); pintar(); };
    const cerrar = () => { arr.tween = null; arr.mano = {}; poner(1); ids.forEach(id => emitir(id, valorAsa(st, id), 'vuelta', true)); cambio(); };
    if (M.instantaneo || !fig.closest('.diapositiva.on, section.secuencia.on')) { cerrar(); return; }
    arr.tween = gsap.to(o, { f: 1, duration: .6, ease: MOV.cambio, onUpdate: () => poner(o.f), onComplete: cerrar });
  };
  /* el cero fijo no se corre: el tirador tiembla y vuelve, con una cruz breve, y el candado late */
  const temblar = (tl, at) => {
    const o = { f: 0 }, pinta = () => { vivo.int = o.f; pintar(); };
    if (tl) { tl.fromTo(o, { f: 0 }, { f: 1, duration: .9, ease: 'none', immediateRender: false, onUpdate: pinta }, at); return; }
    if (M.instantaneo || M.lectura) return;
    soltarArr();
    arr.tween = gsap.fromTo(o, { f: 0 }, { f: 1, duration: .9, ease: 'none', onUpdate: pinta, onComplete: () => { arr.tween = null; vivo.int = 1; pintar(); } });
  };
  const x_ = { libre: null };
  const asas = asasDe(fig, x_, {
    valorEn: (a, e) => {
      const m = svg.getScreenCTM();
      if (!m || !m.a) return null;
      const u = ((e.clientX - m.e) / m.a - x0) / (x1 - x0);
      if (a.id === 'des') return u;
      const R = a.id === 'cero' ? R0 : C[a.id.slice(2).toLowerCase()].R;
      return paralelo ? R.de + u * (R.a - R.de) : vivo.lo + u * (vivo.hi - vivo.lo);
    },
    poner: (a, v, final) => ponerMano(a.id, v, final),
    actual: a => arr.mano[a.id] ?? valorAsa(st, a.id),
    paso: a => a.id === 'cero' ? cPaso : a.id === 'des' ? .05 : discreta ? salto : Math.max(grano(C[a.id.slice(2).toLowerCase()].R), (paralelo ? C[a.id.slice(2).toLowerCase()].R.paso : R0.paso * (vivo.hi - vivo.lo) / (R0.a - R0.de)) / 10),
    extremos: a => a.id === 'cero' ? [cDe, cA] : a.id === 'des' ? [0, 1] : paralelo ? [C[a.id.slice(2).toLowerCase()].R.de, C[a.id.slice(2).toLowerCase()].R.a] : [vivo.lo, vivo.hi],
    soltar: soltarArr, hayMano, volver: volverArr, intento: () => temblar()
  });
  casos.forEach(c => { c.asa = asas.nueva({ id: c.id, g: c.g }); });
  const aTir = gTir ? asas.nueva({ id: 'cero', g: gTir, fijo }) : null;
  const aDes = gDes ? asas.nueva({ id: 'des', g: gDes }) : null;
  const libreDe = (s, id) => !!s && s.arr.includes(id) && s.ver && !s.aten.includes('todo') && (id === 'cero' ? (fijo || s.n > ultimo.cero) : id === 'des' ? s.des != null && s.n > ultimo.des : s.m[id.slice(2)] != null && s.n > C[id.slice(2).toLowerCase()].ultimo);

  /* ---------- de un estado al siguiente ---------- */
  const fundir = (els, a, b, tl, at, dur = .4) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const linea0 = paralelo ? null : R0.linea;
  const niveles = (s, n) => {
    const o = { raiz: s.ver ? (s.aten.includes('todo') ? n : 1) : 0, des: s.des != null ? (s.aten.includes('des') ? n : 1) : 0, linea: s.foco === 'valores' ? n : 1 };
    casos.forEach(c => { o[c.id] = s.m[c.k] != null ? (s.aten.includes(c.id) ? n : 1) : 0; });
    reglas.forEach(R => { o['r:' + R.k] = s.aten.includes('r:' + R.k) ? n : 1; });
    return o;
  };
  const elDe = k => k === 'raiz' ? raiz : k === 'des' ? gDes : k === 'linea' ? linea0 : k.startsWith('r:') ? reglaDe(k.slice(2)).g : C[k.slice(2).toLowerCase()].g;
  /* un valor que viaja (por un camino, si lo hay); devuelve cuándo termina */
  const viajar = (tl, t, desde, ruta, poner, salta) => {
    ruta.forEach(v => {
      if (v === desde) return;
      const o = { v: desde }, dur = salta ? Math.max(.45, Math.min(.9, .3 + .15 * Math.abs(v - desde) / salto)) : .8;
      tl.fromTo(o, { v: desde }, { v, duration: dur, ease: MOV.cambio, immediateRender: false, onUpdate: () => { poner(o.v); pintar(); } }, t);
      t += dur + .12; desde = v;
    });
    return t;
  };
  const _ir = (s1, tl, at, e = {}) => {
    let s0 = st;
    /* lo hecho a mano es el punto de partida del cambio */
    if (hayMano()) { s0 = efectivo(); soltarArr(); arr.mano = {}; }
    st = s1;
    const n = ATEN_D(), N0 = niveles(s0, n), N1 = niveles(s1, n);
    let fin = at + .85, finM = at;
    for (const k in N1) { const el = elDe(k); if (el) fundir(el, N0[k], N1[k], tl, at, N1[k] === 0 ? .3 : .4); }
    if (!igual(s0.tono, s1.tono) || s0.cifras !== s1.cifras) tl.call(() => { vivo.tono = clon(s1.tono); vivo.cifras = s1.cifras; pintar(); }, null, at);
    if (s0.foco !== s1.foco) tl.call(() => { svg.classList.toggle('foco-valores', s1.foco === 'valores'); svg.classList.toggle('foco-regla', s1.foco === 'regla'); }, null, at);
    /* las marcas: aparecen en su primer valor y viajan (la discreta salta) */
    casos.forEach(c => {
      const a = s0.m[c.k], b = s1.m[c.k], ruta = (e.rutas && e.rutas[c.k]) || (b != null ? [b] : []);
      if (b == null) { if (a != null) tl.call(() => { vivo.v[c.k] = null; pintar(); }, null, at + .3); return; }
      let t = at, desde = a;
      if (a == null) { desde = ruta[0]; tl.call(() => { vivo.v[c.k] = ruta[0]; pintar(); }, null, at); t = at + .5; }
      const fv = viajar(tl, t, desde, ruta, v => { vivo.v[c.k] = v; }, discreta);
      finM = Math.max(finM, fv); fin = Math.max(fin, fv);
    });
    /* el diagrama de puntos (APARECER): los que se suman llegan cuando la marca termina su camino («deja su punto»);
       si la lista cambia, salen los de antes y entran los nuevos */
    if (!igual(s0.pts, s1.pts) || s0.ptsU !== s1.ptsU) {
      const suma = s1.pts.length >= s0.pts.length && igual(s0.pts, s1.pts.slice(0, s0.pts.length));
      let t = finM > at + .01 ? Math.max(at, finM - .3) : at;
      if (!suma && s0.pts.length) {
        const q = { f: 1 };
        tl.fromTo(q, { f: 1 }, { f: 0, duration: .3, immediateRender: false, onUpdate: () => { vivo.ptsG = q.f; pintar(); } }, at);
        t = Math.max(t, at + .3);
      }
      const nN = suma ? s1.pts.length - s0.pts.length : s1.pts.length, o = { f: 0 }, dur = Math.min(1.2, .45 + .12 * Math.max(0, nN - 1));
      const pon = f => { vivo.pts = s1.pts.slice(); vivo.ptsU = s1.ptsU; vivo.ptsN = nN; vivo.ptsG = 1; vivo.ptsF = f; pintar(); };
      if (nN) { tl.fromTo(o, { f: 0 }, { f: 1, duration: dur, ease: 'none', immediateRender: false, onStart: () => pon(0), onUpdate: () => pon(o.f) }, t); fin = Math.max(fin, t + dur + .05); }
      else tl.call(() => pon(1), null, t);
    }
    /* el cero: corre la numeración y las marcas se quedan (TRANSFORMAR) */
    if (hayTir && (s0.cero !== s1.cero || e.ceroRuta)) fin = Math.max(fin, viajar(tl, at, s0.cero, e.ceroRuta || [s1.cero], v => { vivo.c = v; }, false));
    if (e.intenta) { temblar(tl, at); fin = Math.max(fin, at + .95); }
    /* (14 dic) candado=no|si: el dibujo del candado se funde */
    if (tirCand && s0.cand !== s1.cand) fundir(tirCand, s0.cand ? 1 : 0, s1.cand ? 1 : 0, tl, at, .35);
    /* el desempeño */
    if (gDes && s1.des == null && s0.des != null) tl.call(() => { vivo.des = null; pintar(); }, null, at + .3);
    else if (gDes && s1.des != null) {
      const ruta = e.desRuta || [s1.des];
      let t = at, desde = s0.des;
      if (desde == null) { desde = ruta[0]; tl.call(() => { vivo.des = ruta[0]; pintar(); }, null, at); t = at + .5; }
      fin = Math.max(fin, viajar(tl, t, desde, ruta, v => { vivo.des = v; }, false));
    }
    /* la escala se estira (TRANSFORMAR): el tramo crece como una lupa, con un punto que no se mueve */
    if (!igual(s0.dom, s1.dom)) {
      const A0 = s0.dom || [R0.de, R0.a], B0 = s1.dom || [R0.de, R0.a], sa = A0[1] - A0[0], sb = B0[1] - B0[0], o = { f: 0 };
      const pinta = () => {
        const sp = Math.abs(sa - sb) < 1e-12 ? sa : sa * Math.pow(sb / sa, o.f), u = Math.abs(sa - sb) < 1e-12 ? o.f : (sp - sa) / (sb - sa);
        vivo.lo = o.f >= 1 ? B0[0] : A0[0] + (B0[0] - A0[0]) * u; vivo.hi = o.f >= 1 ? B0[1] : vivo.lo + sp;
        pintar();
      };
      tl.fromTo(o, { f: 0 }, { f: 1, duration: 1, ease: MOV.cambio, immediateRender: false, onUpdate: pinta }, at);
      fin = Math.max(fin, at + 1.05);
    }
    /* (14 dic) las reglas en paralelo pasan de su rango en el eje común a piso con piso y techo con techo, o al revés */
    if (paralelo && !igual(s0.alin, s1.alin)) {
      const A0 = s0.alin || s1.alin, B0 = s1.alin || s0.alin, a0 = s0.alin ? 1 : 0, a1 = s1.alin ? 1 : 0, o = { f: 0 };
      tl.fromTo(o, { f: 0 }, { f: 1, duration: 1.2, ease: MOV.cambio, immediateRender: false, onUpdate: () => {
        vivo.al = a0 + (a1 - a0) * o.f; vivo.vlo = A0[0] + (B0[0] - A0[0]) * o.f; vivo.vhi = A0[1] + (B0[1] - A0[1]) * o.f; pintar();
      } }, at);
      fin = Math.max(fin, at + 1.25);
    }
    /* (14 dic) los rangos (TRANSFORMAR): entran las bandas y los puntos bajan a la suya, uno tras otro; al quitarlos, los
       puntos vuelven a su lugar sobre la regla y las bandas se van; si cambian los límites, vuelven y bajan de nuevo */
    if (!igual(s0.rg, s1.rg)) {
      if (G.yR == null) avisar(`${quien}: rangos= necesita estar en sus estados o en data-inicial (ahí se guarda su espacio)`);
      const o = { f: 0 }, baja = (t, a, b, dur) => tl.fromTo(o, { f: a }, { f: b, duration: dur, ease: 'none', immediateRender: false, onUpdate: () => { vivo.rgF = o.f; pintar(); } }, t);
      let t = at;
      if (s0.rg) { baja(at, 1, 0, s1.rg ? .5 : .9); t = at + (s1.rg ? .5 : .9); fundir(gRg, 1, 0, tl, t - .3, .3); }
      tl.call(() => { vivo.rg = s1.rg ? clon(s1.rg) : null; vivo.rgF = 0; pintar(); }, null, t);
      if (s1.rg) {
        tl.fromTo(gRg, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, t);
        const q = { f: 0 }, dur = Math.max(.9, Math.min(1.8, .5 + .12 * s1.pts.length));
        tl.fromTo(q, { f: 0 }, { f: 1, duration: dur, ease: 'none', immediateRender: false, onUpdate: () => { vivo.rgF = q.f; pintar(); } }, t + .4);
        fin = Math.max(fin, t + .4 + dur + .05);
      } else fin = Math.max(fin, t + .05);
    }
    /* una pieza que cambia: se va la anterior y entra la nueva */
    const pieza = (g, a, b, poner, entrar) => {
      if (igual(a, b)) return;
      let t = at;
      if (a) { fundir(g, 1, 0, tl, at, .25); t = at + .25; }
      tl.call(() => { poner(b); pintar(); }, null, t);
      if (b) { entrar(t); fin = Math.max(fin, t + .8); }
    };
    const crece = (g, campo, dur) => t => {
      const o = { f: 0 };
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, t);
      tl.fromTo(o, { f: 0 }, { f: 1, duration: dur, ease: MOV.cambio, immediateRender: false, onStart: () => { vivo[campo] = 0; pintar(); }, onUpdate: () => { vivo[campo] = o.f; pintar(); } }, t);
    };
    const entra = g => t => tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: .45, immediateRender: false }, t);
    pieza(gDif, s0.dif, s1.dif, b => { vivo.dif = b; }, crece(gDif, 'difF', .7));
    pieza(gResal, s0.resal, s1.resal, b => { vivo.resal = b; }, entra(gResal));
    pieza(gNeg, s0.negP == null ? null : [s0.negP], s1.negP == null ? null : [s1.negP], b => { vivo.negP = b ? b[0] : null; }, entra(gNeg));
    pieza(gBajo, s0.bajo, s1.bajo, () => {}, crece(gBajo, 'bajo', .7));
    if (!s1.bajo && s0.bajo) tl.call(() => { vivo.bajo = 0; pintar(); }, null, at + .25);
    pieza(gRecP, s0.piso, s1.piso, () => {}, entra(gRecP));
    pieza(gRecT, s0.techo, s1.techo, () => {}, entra(gRecT));
    /* las copias (MULTIPLICAR): una fila más se suma a las que hay; si cambian, salen y entran las nuevas, una tras otra */
    if (!igual(s0.veces, s1.veces)) {
      const suma = s0.veces.length > 0 && s1.veces.length > s0.veces.length && igual(s0.veces, s1.veces.slice(0, s0.veces.length));
      let t = at;
      if (s0.veces.length && !suma) { fundir(gCop, 1, 0, tl, at, .25); t = at + .25; }
      tl.call(() => { vivo.veces = clon(s1.veces); pintar(); }, null, t);
      if (s1.veces.length) {
        const o = { f: 0 }, r = vecesDe(s1)[s1.veces.length - 1] || 2, dur = Math.max(.7, Math.min(1.6, .4 * r));
        if (!suma) tl.fromTo(gCop, { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, t);
        tl.fromTo(o, { f: 0 }, { f: 1, duration: dur, ease: 'none', immediateRender: false, onStart: () => { vivo.vF = 0; pintar(); }, onUpdate: () => { vivo.vF = o.f; pintar(); } }, t);
        fin = Math.max(fin, t + dur + .05);
      }
    }
    /* NEGAR: las copias se tachan de izquierda a derecha */
    const ng0 = !!(s0.veces.length && s0.negV), ng1 = !!(s1.veces.length && s1.negV);
    if (ng0 !== ng1) {
      const o = { f: ng1 ? 0 : 1 }, t = ng1 ? Math.max(at, fin - .8) : at;
      tl.fromTo(o, { f: ng1 ? 0 : 1 }, { f: ng1 ? 1 : 0, duration: ng1 ? .5 : .2, ease: 'power2.inOut', immediateRender: false, onUpdate: () => { vivo.negV = o.f; pintar(); } }, t);
      fin = Math.max(fin, t + .55);
    }
    tl.call(() => {
      [...casos.map(c => c.id), 'cero', 'des'].forEach(id => {
        const a = asaDe(id);
        if (!a) return;
        const l = libreDe(s1, id);
        if (l !== !!a.libre) asas.libre(a, l, true);
        const v0 = valorAsa(s0, id), v1 = valorAsa(s1, id);
        if (v1 != null && v0 !== v1) emitir(id, v1, 'paso', true);
      });
      cambio();
    }, null, fin);
  };

  Object.assign(x_, {
    reset() {
      pararLibre(x_);
      soltarArr(); arr.mano = {};
      st = clon(llanoS);
      vivo = nuevoVivo(); llave = ''; llaveP = '';
      svg.classList.remove('foco-valores', 'foco-regla');
      casos.forEach(c => { c.g.classList.remove('arrastrando', 'recien'); asas.libre(c.asa, false, false); gsap.set(c.g, { opacity: 0 }); });
      [aTir, aDes].forEach(a => { if (a) { a.g.classList.remove('arrastrando', 'recien'); asas.libre(a, false, false); } });
      gsap.set([raiz, ...gReglas], { opacity: 1 });
      gsap.set([...fijos, ...reglas.flatMap(R => [...R.g.children].filter(c => c !== R.linea))], { opacity: 0 });
      gsap.set([gDif, gResal, gNeg, gBajo, gRecP, gRecT, gCop, gDes, gRg].filter(Boolean), { opacity: 0 });
      if (tirCand) gsap.set(tirCand, { opacity: 1 });
      reglas.forEach(R => { gsap.set(R.linea, { opacity: 1 }); A.ocultarTrazo(R.linea); });
      pintar();
    },
    /* las reglas se dibujan de izquierda a derecha; después, el estado inicial */
    entrada(tl, at) {
      reglas.forEach((R, i) => {
        A.dibujar(R.linea, tl, at + i * .12, .7);
        tl.fromTo([...R.g.children].filter(c => c !== R.linea), { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .25 + i * .12);
      });
      if (fijos.length) tl.fromTo(fijos, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at);
      /* (14 dic) con alinear= en data-inicial, las reglas entran ya en su rango (sin transformarse al entrar) */
      if (paralelo && inicial.alin) {
        st = Object.assign(clon(st), { alin: inicial.alin });
        tl.call(() => { vivo.al = 1; vivo.vlo = inicial.alin[0]; vivo.vhi = inicial.alin[1]; pintar(); }, null, at);
      }
      /* (14 dic) con candado=no en data-inicial, la regla entra ya sin el dibujo del candado */
      if (tirCand && !inicial.cand) { st = Object.assign(clon(st), { cand: false }); tl.set(tirCand, { opacity: 0, immediateRender: false }, at); }
      _ir(clon(inicial), tl, at + .5 + (reglas.length - 1) * .12, eIni);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at, e)),
    detener() { revisarLetra(fig, svg, quien); soltarArr(); if (vivo.int < 1) { vivo.int = 1; pintar(); } },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x_, tl, at, (t, a2) => _ir(siguiente(st, nn), t, a2, nn)); },
    estado: () => clon(st),
    /* como una perilla: fn(valor, d) en cada cambio de una marca, del cero o del desempeño; d = { valor, quien, posicion,
       texto, origen, final, cero, valores, posiciones, diferencia, veces, desempeno, lecturas } */
    escuchar(fn) { arr.oyentes.add(fn); if (arr.ultimo) fn(arr.ultimo.valor, arr.ultimo); return () => arr.oyentes.delete(fn); },
    /* lleva una marca («a»), el cero («cero») o el desempeño («desempeno») a un valor, como si se arrastrara */
    poner(k, v) {
      const id = /^cero$/i.test(k) ? 'cero' : /^desempe/i.test(k) ? 'des' : (caso(k) || {}).id;
      if (!id || !st || !asaDe(id) || (id === 'cero' && !hayTir) || valorAsa(st, id) == null) return;
      soltarArr(); ponerMano(id, num(v, NaN), true);
    },
    calculo,
    medidas: () => ({ ancho: W, alto: H, regla: [r1(x0), r1(x1)], centro: paralelo ? null : r1(G.yT), filas: paralelo ? reglas.map(R => r1(R.y)) : null })
  });
  return x_;
}));

/* ======================= U. escalera acumulativa (esquema de la meta) ======================= */
/* figure.escalera (11 dic 2026; GAP B de la Clase 4 de Estadística PUJ 2027-1). N peldaños de abajo arriba, alineados a la
   izquierda. Cada peldaño es una barra de segmentos: los de los peldaños de abajo, en tinta, y el suyo, con su símbolo, en
   el principal; así la escalera sube hacia la derecha y cada peldaño conserva lo de los de abajo (las escalas de medida y
   sus operaciones, la taxonomía de Bloom, lo que permite concluir cada diseño). El nombre va a la izquierda y, a la
   derecha, columnas de texto con su encabezado, que cambian con un fundido. La geometría es fija para la aparición: el
   alto de los peldaños lo dan los textos de todas las columnas que esa aparición usa. */
M.componente('figure.escalera', fig => {
  const op = base(fig, 'escalera');
  if (!op) return null;
  const quien = quienEs('escalera', fig);
  const llano = s => sinTags(String(s ?? '')).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  /* los peldaños, de abajo arriba: [{ clave, nombre, ops }] o «nominal=Nominal | ordinal=Ordinal», con data-ops="= ≠ | > <" */
  const crudos = (() => {
    const v = leer(op('peldanos'));
    if (Array.isArray(v)) return v.map(p => typeof p === 'object' && p ? p : { nombre: String(p) });
    const o = listaBarra(op('ops'));
    return listaBarra(v).filter(Boolean).map((s, i) => { const m = s.match(/^([\w-]+)\s*=\s*(.+)$/); return { clave: m ? m[1] : null, nombre: m ? m[2].trim() : s, ops: o[i] || '' }; });
  })();
  if (crudos.length < 2) { avisar(`${quien}: faltan los peldaños (peldanos: [{ clave, nombre, ops }] en su esquema, de abajo arriba)`); return null; }
  const P = crudos.map((p, i) => {
    const nombre = String(p.nombre ?? p.clave ?? i + 1), k = String(p.clave ?? nombreClase(sinTags(nombre)));
    return { i, k, cls: nombreClase(k), nombre, ops: String(p.ops ?? p.simbolo ?? '') };
  });
  const N = P.length, TODOS = P.map(p => p.k);
  const REF = new Map();
  P.forEach(p => [p.k, p.cls, llano(p.nombre), 'p' + (p.i + 1)].forEach(r => { r = String(r).toLowerCase(); if (r && !REF.has(r)) REF.set(r, p.k); }));
  const ref = t => {
    const r = REF.get(String(t).toLowerCase().trim()) || REF.get(llano(t));
    if (!r) avisar(`${quien}: «${t}» no es un peldaño (${TODOS.join(', ')}, o p1 a p${N})`);
    return r || null;
  };
  const lista = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[oa]s?$/i.test(s)) return [...TODOS];
    return [...new Set(s.split(/[\s,]+/).filter(Boolean).map(ref).filter(Boolean))];
  };

  /* ---------- los conjuntos de columnas: { encabezados: [..], <peldaño>: [..], anchos } ---------- */
  /* «columnas» en el esquema es el diccionario de conjuntos ({ d24: {…}, d27: {…} }); un estado nombra uno por su clave
     (columnas=d24) o por su ruta (columnas=DATOS.esquemas.escalera.columnas.d24) */
  const dic = (() => { const e = fig.dataset.esquema ? leer(fig.dataset.esquema) : null, v = e && typeof e === 'object' ? e.columnas : null; return v && typeof v === 'object' && !v.encabezados ? v : {}; })();
  const SETS = new Map();
  const conjunto = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return '';
    if (SETS.has(s)) return s;
    const o = dic[s] && typeof dic[s] === 'object' ? dic[s] : RUTA.test(s) ? leer(s) : null;
    if (!o || typeof o !== 'object' || !Array.isArray(o.encabezados)) { avisar(`${quien}: columnas=${s} no es un conjunto de columnas ({ encabezados: […], <peldaño>: […] })`); return ''; }
    const enc = o.encabezados.map(String), filas = {};
    P.forEach(p => { const f = o[p.k] ?? o[p.cls]; filas[p.k] = enc.map((_, j) => Array.isArray(f) ? String(f[j] ?? '') : j ? '' : String(f ?? '')); });
    SETS.set(s, { enc, filas, n: enc.length, anchos: numeros(o.anchos) });
    return s;
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['entra', 'sale', 'foco', 'atenuar', 'columnas', 'celdas', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'entra') o.entra = lista(v);
      else if (k === 'sale') o.sale = lista(v);
      else if (k === 'foco') o.foco = lista(v);
      else if (k === 'atenuar') o.aten = /^resto$/i.test(v) ? 'resto' : lista(v);
      else if (k === 'columnas') o.cols = conjunto(v);
      else if (k === 'celdas') o.cel = /^tod[oa]s?$/i.test(v) ? 'todas' : v[0] === '+' ? { mas: lista(v.slice(1)) } : lista(v);
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  /* el estado inicial va en data-inicial, escrito como un estado o como la ruta a un momento del esquema */
  const eIni = (() => { let s = String(op('inicial') ?? '').trim(); if (RUTA.test(s)) { const r = ruta(s); if (typeof r === 'string') s = r; } return normal(cambios(s)); })();
  const clon = s => JSON.parse(JSON.stringify(s));
  const siguiente = (s0, e) => {
    const s = clon(s0);
    (e.entra || []).forEach(k => { s.vis[k] = true; });
    (e.sale || []).forEach(k => { s.vis[k] = false; });
    if (e.foco) s.foco = e.foco;
    if (e.aten !== undefined) s.aten = e.aten;
    if (e.cols !== undefined) s.cols = e.cols;
    if (e.cel !== undefined) s.cel = e.cel.mas ? (s.cel === 'todas' ? 'todas' : [...new Set([...s.cel, ...e.cel.mas])]) : e.cel;
    if (e.ver != null) s.ver = e.ver;
    return s;
  };
  /* lo que entra en algún estado empieza oculto; data-ocultos suma lo que esta aparición no muestra al entrar */
  const ocultos = new Set([...lista(op('ocultos')), ...estados.flatMap(e => e.entra || [])]);
  const llanoS = { ver: true, vis: Object.fromEntries(TODOS.map(k => [k, false])), foco: [], aten: [], cols: '', cel: 'todas' };
  const inicial = siguiente(Object.assign(clon(llanoS), { vis: Object.fromEntries(TODOS.map(k => [k, !ocultos.has(k)])) }), eIni);

  /* ---------- geometría: fija para la aparición ---------- */
  const L = Math.max(LETRA_MIN, num(op('letra'), 28)), LH = Math.round(L * 1.25);
  const FN = SANS(30, 600), FS = SANS(28, 600), FL = SANS(L), FH = SANS(L, 600);
  const MG = 6, HV = 6, PADV = 12, HC = 28;
  const anchoDe = (html, f) => Math.max(0, ...renglonesSVG(html, Infinity, f).map(l => l.w));
  const wN = Math.ceil(Math.max(...P.map(p => anchoDe(p.nombre, FN)))) + 18;
  const wS = Math.max(40, num(op('segmento'), Math.max(64, Math.ceil(Math.max(...P.map(p => anchoDe(p.ops, FS)))) + 30)));
  const xB = MG + wN, xC0 = xB + N * wS + num(op('hueco'), 32);
  const usados = [...new Set([eIni, ...estados].map(e => e.cols).filter(Boolean))].map(k => SETS.get(k));
  const natural = xB + N * wS + MG;
  const W = Math.max(natural, num(op('ancho'), usados.length ? 1640 : natural));
  const anchosOp = String(op('anchos') ?? '').split(';').map(s => numeros(s)).filter(a => a.length);
  usados.forEach(S => {
    const disp = W - MG - xC0 - (S.n - 1) * HC;
    let pesos = S.anchos.length === S.n ? S.anchos : anchosOp.find(a => a.length === S.n);
    if (!pesos) pesos = S.enc.map((h, j) => Math.sqrt(Math.max(80, anchoDe(h, FH), ...P.map(p => anchoDe(S.filas[p.k][j], FL)))));
    const suma = pesos.reduce((a, b) => a + b, 0) || 1;
    S.w = pesos.map(p => disp * p / suma);
    S.x = S.w.map((_, j) => xC0 + S.w.slice(0, j).reduce((a, b) => a + b, 0) + j * HC);
    S.lineas = Math.max(...P.flatMap(p => S.filas[p.k].map((t, j) => t ? renglonesSVG(t, S.w[j], FL).length : 0)));
    S.lineasEnc = Math.max(...S.enc.map((h, j) => renglonesSVG(h, S.w[j], FH).length));
    const palabra = j => Math.max(0, ...[S.enc[j], ...P.map(p => S.filas[p.k][j])].flatMap(t => palabrasSVG(M.t(String(t))).map(pl => pl.reduce((a, q) => a + ancho(q.t, FH), 0))));
    const corto = S.w.findIndex((w, j) => palabra(j) > w);
    if (corto >= 0) avisar(`${quien}: la columna «${S.enc[corto]}» mide ${Math.round(S.w[corto])} px y una de sus palabras no cabe; agrande data-ancho (${Math.round(W)}) o reparta con data-anchos`);
  });
  const nL = Math.max(Math.round(num(op('lineas'), 0)), 1, ...usados.map(S => S.lineas));
  const hR = Math.max(num(op('alto'), 64), 2 * PADV + nL * LH + HV);
  const hEnc = usados.length ? Math.max(...usados.map(S => S.lineasEnc)) * LH + 18 : 0;
  const yTop = MG + hEnc, H = Math.ceil(yTop + N * hR + MG);
  const yDe = i => yTop + (N - 1 - i) * hR;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-escalera');
  svg.style.setProperty('--d-letra', L + 'px');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gCols = M.svg('g', { class: 'columnas' }, raiz), gEnc = M.svg('g', { class: 'encabezado' }, gCols), gP = M.svg('g', { class: 'peldanos' }, raiz);
  P.forEach(p => {
    const y = yDe(p.i), yc = y + hR / 2;
    p.g = M.svg('g', { class: `peldano p-${p.cls}` }, gP);
    p.tN = escribirSVG(p.g, xB - 18, yc, renglonesSVG(p.nombre, Infinity, FN)[0], 'nombre-peldano fin');
    for (let j = 0; j <= p.i; j++) {
      const s = M.svg('g', { class: `segmento s-${P[j].cls} ${j === p.i ? 'propio' : 'heredado'}` }, p.g), x = xB + j * wS;
      M.svg('rect', { class: 'marco-segmento', x: r1(x + 2), y: r1(y + HV / 2), width: r1(wS - 4), height: r1(hR - HV), rx: 8 }, s);
      if (P[j].ops) escribirSVG(s, x + wS / 2, yc, renglonesSVG(P[j].ops, Infinity, FS)[0], 'simbolo');
    }
    /* las celdas del peldaño: un grupo para que se vea o no (celdas=) y otro, adentro, para atenuarlo con su peldaño */
    p.gCel = M.svg('g', { class: `celdas cel-${p.cls}` }, gCols);
    p.gCelT = M.svg('g', { class: 'textos-celdas' }, p.gCel);
  });
  const vaciar = g => { while (g.firstChild) g.firstChild.remove(); };
  const escribirCelda = (g, cls, t, x, yc, w, f, clsT) => {
    const c = M.svg('g', { class: cls }, g), ls = t ? renglonesSVG(t, w, f) : [];
    ls.forEach((l, k) => escribirSVG(c, x, yc + (k - (ls.length - 1) / 2) * LH, l, clsT));
  };
  /* pinta el conjunto de columnas (o ninguno): el encabezado y las celdas de cada peldaño */
  const pintar = k => {
    vaciar(gEnc); P.forEach(p => vaciar(p.gCelT));
    const S = k ? SETS.get(k) : null;
    if (!S) return;
    S.enc.forEach((h, j) => escribirCelda(gEnc, `celda e-${j + 1}`, h, S.x[j], MG + (hEnc - 18) / 2, S.w[j], FH, 'encabezado-columna inicio'));
    M.svg('line', { class: 'raya', x1: r1(xC0), x2: r1(W - MG), y1: r1(yTop - 6), y2: r1(yTop - 6) }, gEnc);
    P.forEach(p => {
      const y = yDe(p.i);
      S.filas[p.k].forEach((t, j) => escribirCelda(p.gCelT, `celda c-${j + 1}`, t, S.x[j], y + hR / 2, S.w[j], FL, 'texto-celda inicio'));
      if (p.i) M.svg('line', { class: 'renglon', x1: r1(xC0), x2: r1(W - MG), y1: r1(y + hR), y2: r1(y + hR) }, p.gCelT);
    });
  };

  /* ---------- lo que se ve en cada estado ---------- */
  const vista = s => {
    const F = new Set(s.foco), hay = F.size > 0, v = {};
    P.forEach(p => {
      const vis = !!s.vis[p.k], foco = F.has(p.k);
      v[p.k] = { vis, foco, sin: hay && !foco, aten: s.aten === 'resto' ? hay && !foco : s.aten.includes(p.k),
        cel: vis && !!s.cols && (s.cel === 'todas' || s.cel.includes(p.k)) };
    });
    return v;
  };
  let st = null;
  const pone = (el, cls, on) => el.classList.toggle(cls, on);
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n = ATEN_D(), v0 = vista(s0), v1 = vista(s1);
    if (s0.ver !== s1.ver) fundir(raiz, s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    /* SOPORTAR: cada peldaño que entra se coloca sobre el anterior, de abajo arriba */
    let k = 0;
    P.forEach(p => {
      const a = v0[p.k], b = v1[p.k];
      if (b.vis && !a.vis) { tl.fromTo(p.g, { opacity: 0, y: -34 }, { opacity: b.aten ? n : 1, y: 0, duration: .5, ease: 'power2.in', immediateRender: false }, at + k * .28); k++; }
      else if (!b.vis && a.vis) fundir(p.g, a.aten ? n : 1, 0, tl, at, .3);
      else if (b.vis) fundir(p.g, a.aten ? n : 1, b.aten ? n : 1, tl, at);
      fundir(p.gCelT, a.aten ? n : 1, b.aten ? n : 1, tl, at);
      if (a.foco !== b.foco) tl.call(pone, [p.g, 'en-foco', b.foco], at + .1);
      if (a.sin !== b.sin) tl.call(pone, [p.g, 'sin-foco', b.sin], at + .1);
    });
    const tC = at + (k ? k * .28 + .2 : 0);
    if (s0.cols !== s1.cols) {
      /* otras columnas: las que hay se van, se escriben las nuevas y entran (el mismo dibujo, otra tabla) */
      const t = tC + (s0.cols ? .25 : 0);
      if (s0.cols) fundir(gCols, 1, 0, tl, tC, .25);
      tl.call(pintar, [s1.cols], t);
      P.forEach(p => tl.set(p.gCel, { opacity: v1[p.k].cel ? 1 : 0, immediateRender: false }, t));
      tl.set(gEnc, { opacity: s1.cols ? 1 : 0, immediateRender: false }, t);
      if (s1.cols) tl.fromTo(gCols, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, t);
    } else if (s1.cols) {
      P.forEach(p => {
        const a = v0[p.k].cel, b = v1[p.k].cel;
        if (b && !a) tl.fromTo(p.gCel, { opacity: 0 }, { opacity: 1, duration: .45, immediateRender: false }, tC + .15);
        else if (a && !b) fundir(p.gCel, 1, 0, tl, at, .3);
      });
    }
    tl.call(() => fig.dispatchEvent(new CustomEvent('escalera:cambio', { bubbles: true, detail: Object.assign(x.estado(), { figura: fig }) })), null, at + .6);
  };
  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = clon(llanoS);
      pintar('');
      gsap.set([raiz, gCols], { opacity: 1 });
      gsap.set(gEnc, { opacity: 0 });
      P.forEach(p => {
        p.g.classList.remove('en-foco', 'sin-foco');
        gsap.set(p.g, { opacity: 0, y: 0 }); gsap.set(p.gCel, { opacity: 0 }); gsap.set(p.gCelT, { opacity: 1 });
      });
    },
    /* los peldaños que están desde el comienzo se colocan uno sobre otro; después, lo demás del estado inicial */
    entrada(tl, at) { _ir(clon(inicial), tl, at); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    estado: () => {
      const s = clon(st || inicial), v = vista(s);
      return { visibles: TODOS.filter(k => s.vis[k]), foco: s.foco, atenuados: TODOS.filter(k => v[k].aten), columnas: s.cols,
        celdas: TODOS.filter(k => v[k].cel), ver: s.ver };
    },
    medidas: () => ({ ancho: Math.round(W), alto: H, natural: Math.round(natural), peldano: Math.round(hR), segmento: Math.round(wS), nombres: Math.round(wN), lineas: nL,
      columnas: Object.fromEntries(usados.map(S => [[...SETS.entries()].find(([, v]) => v === S)[0], S.w.map(Math.round)])) })
  });
  return x;
});
/* ======================= R. fila de datos ======================= */
/* figure.fila (12 dic 2026; cosecha de la Clase 2 de Estadística PUJ 2027-1, D16). La fila de datos de un participante,
   por grupos de casillas con su rótulo: sus horas de sueño, un 1 o un 0 por cada secuencia y por cada intento; o las
   respuestas a los ítems de una escala, por subescala. En varios renglones (un grupo por renglón, el rótulo a la
   izquierda) o en uno solo (data-disposicion="fila": los grupos lado a lado, cada rótulo encima). Abajo a la derecha,
   «Datos de ejemplo» (data-rotulo). Los grupos aparecen y se señalan uno por uno con los estados. */
M.componente('figure.fila', fig => {
  const op = base(fig, 'fila');
  if (!op) return null;
  const quien = quienEs('fila', fig);
  const crudos = listaBarra(op('grupos')).filter(Boolean);
  if (!crudos.length) { avisar(`${quien}: faltan los grupos (data-grupos="clave=Rótulo | …")`); return null; }
  /* los valores: una ruta o JSON a un objeto { clave: valor o lista }, o «clave=5,0; s=1 1 0 0» */
  let V = leer(op('valores'));
  if (typeof V === 'string') V = pares(V);
  if (!V || typeof V !== 'object') { avisar(`${quien}: faltan los valores (data-valores="DATOS.x.filas[0]" o «clave=1 0 1; …»)`); V = {}; }
  const decs = (() => { const d = op('decimales'); if (d == null) return {}; const s = String(d).trim(); return /=/.test(s) ? pares(s) : { '*': s }; })();
  const anchos = op('anchos') != null ? pares(String(op('anchos'))) : {};
  const fmtV = (k, v) => {
    if (v == null || v === '') return '';
    const n = typeof v === 'number' ? v : NaN;
    if (!Number.isFinite(n)) return M.t(String(v));
    const d = decs[k] != null ? decs[k] : decs['*'];
    return M.fmt(n, d != null ? Math.max(0, +d || 0) : (Number.isInteger(n) ? 0 : 1));
  };
  const G = crudos.map((s, i) => {
    const m = s.match(/^([\w-]+)\s*=\s*(.+)$/);
    const k = m ? m[1] : nombreClase(s), rot = m ? m[2].trim() : s;
    let v = V[k];
    if (v === undefined) avisar(`${quien}: los valores no traen «${k}»`);
    if (typeof v === 'string' && /\s/.test(v.trim())) v = v.trim().split(/\s+/);
    const lista = (Array.isArray(v) ? v : v == null ? [] : [v]).map(x => fmtV(k, typeof x === 'string' && Number.isFinite(M.numero(x)) && /^[-−]?[\d.,]+$/.test(x.trim()) ? M.numero(x) : x));
    return { i, k, cls: nombreClase(k), rot, vals: lista };
  });
  const TODOS = G.map(g => g.k);
  const REF = new Map();
  G.forEach(g => [g.k, g.cls, nombreClase(g.rot), 'g' + (g.i + 1)].forEach(r => { r = String(r).toLowerCase(); if (!REF.has(r)) REF.set(r, g.k); }));
  const lista = v => {
    const s = String(v ?? '').trim();
    if (!s || /^no$/i.test(s)) return [];
    if (/^tod[oa]s?$/i.test(s)) return [...TODOS];
    return [...new Set(s.split(/[\s,]+/).filter(Boolean).map(t => {
      const r = REF.get(t.toLowerCase()) || REF.get(nombreClase(t));
      if (!r) avisar(`${quien}: «${t}» no es un grupo (${TODOS.join(', ')})`);
      return r;
    }).filter(Boolean))];
  };

  /* ---------- estados ---------- */
  const CLAVES_E = ['entra', 'sale', 'foco', 'atenuar', 'recuadro', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'entra') o.entra = lista(v);
      else if (k === 'sale') o.sale = lista(v);
      else if (k === 'foco') o.foco = lista(v);
      else if (k === 'atenuar') o.aten = lista(v);
      else if (k === 'recuadro') o.rec = lista(v);
      else o.ver = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const entran = new Set([...estados.flatMap(e => e.entra || []), ...lista(op('ocultos'))]);
  const inicial = { ver: true, vis: Object.fromEntries(TODOS.map(k => [k, !entran.has(k)])), foco: lista(op('foco')), aten: lista(op('atenuar')), rec: lista(op('recuadro')) };
  const llanoS = { ver: true, vis: Object.fromEntries(TODOS.map(k => [k, false])), foco: [], aten: [], rec: [] };
  const siguiente = (s0, e) => {
    const s = clon(s0);
    (e.entra || []).forEach(k => { s.vis[k] = true; });
    (e.sale || []).forEach(k => { s.vis[k] = false; });
    if (e.foco) s.foco = e.foco;
    if (e.aten) s.aten = e.aten;
    if (e.rec) s.rec = e.rec;
    if (e.ver != null) s.ver = e.ver;
    return s;
  };

  /* ---------- geometría ---------- */
  const enFila = /^fila|^uno|^un-renglon/i.test(String(op('disposicion') ?? '').trim());
  const wCas = num(op('anchoCasilla'), 44), hueco = num(op('hueco'), 4), hCas = num(op('altoCasilla'), 62);
  const pasoY = num(op('pasoRenglon'), hCas + 18), wRot = num(op('anchoRotulos'), 280), sepRot = 16, huecoG = num(op('huecoGrupos'), 36);
  const L = Math.max(LETRA_MIN, num(op('letra'), 28)), FR = SANS(L), FV = MONO(30);
  const rotEj = op('rotulo') == null || /^no$/i.test(String(op('rotulo')).trim()) ? '' : M.t(String(leer(String(op('rotulo'))) ?? ''));
  const MG = 4;
  G.forEach(g => {
    const wMin = Math.max(0, ...g.vals.map(v => ancho(v, FV) + 20));
    g.w = Math.max(num(anchos[g.k], wCas), wMin);
    g.ancho = g.vals.length ? g.vals.length * g.w + (g.vals.length - 1) * hueco : g.w;
    g.wR = ancho(M.t(g.rot), FR);
  });
  const hRot = enFila ? Math.round(L * 1.6) : 0;
  if (enFila) {
    let x0 = MG;
    G.forEach(g => { g.x = x0; g.y = MG + hRot; g.ancho = Math.max(g.ancho, 0); x0 += Math.max(g.ancho, g.wR) + huecoG; });
  } else {
    if (!(op('anchoRotulos') != null) && Math.max(...G.map(g => g.wR)) > wRot) avisar(`${quien}: un rótulo pasa de ${wRot} px (data-ancho-rotulos)`);
    G.forEach((g, i) => { g.x = MG + wRot + sepRot; g.y = MG + i * pasoY; });
  }
  const finX = Math.max(...G.map(g => g.x + (enFila ? Math.max(g.ancho, g.wR) : g.ancho)));
  const yUltima = Math.max(...G.map(g => g.y)) + hCas;
  const yEj = yUltima + (rotEj ? 52 : 0);
  const W = Math.max(num(op('ancho'), 0), finX + MG, rotEj ? ancho(rotEj, SANS(26)) + 2 * MG : 0);
  const H = Math.ceil(rotEj ? yEj + 14 : yUltima + MG + 2);

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-fila');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const rec = M.svg('rect', { class: 'recuadro-fila', x: 0, y: 0, width: 0, height: 0, rx: 10 }, raiz);
  G.forEach(g => {
    g.g = M.svg('g', { class: `grupo g-${g.cls}` }, raiz);
    g.tR = enFila ? texto(g.g, g.x, MG + hRot / 2 - 4, M.t(g.rot), 'rotulo-grupo inicio') : texto(g.g, MG + wRot, g.y + hCas / 2, M.t(g.rot), 'rotulo-grupo fin');
    g.cas = g.vals.map((v, j) => {
      const c = M.svg('g', { class: `casilla c-${j + 1}` }, g.g), x0 = g.x + j * (g.w + hueco);
      M.svg('rect', { class: 'marco-casilla', x: r1(x0), y: r1(g.y), width: r1(g.w), height: r1(hCas), rx: 4 }, c);
      texto(c, x0 + g.w / 2, g.y + hCas / 2, v, 'valor-casilla');
      return c;
    });
  });
  const tEj = rotEj ? texto(raiz, W - MG, yEj, rotEj, 'rotulo-ejemplo fin') : null;
  /* la caja de unos grupos (en unidades del SVG), con su margen */
  const cajaDe = ks => {
    const gs = G.filter(g => ks.includes(g.k));
    if (!gs.length) return null;
    const m = num(op('margenRecuadro'), 10);
    const x0 = Math.min(...gs.map(g => enFila ? g.x : MG)), x1 = Math.max(...gs.map(g => g.x + (enFila ? Math.max(g.ancho, g.wR) : g.ancho)));
    const y0 = Math.min(...gs.map(g => enFila ? MG : g.y)), y1 = Math.max(...gs.map(g => g.y + hCas));
    return { x: x0 - m, y: y0 - m, width: x1 - x0 + 2 * m, height: y1 - y0 + 2 * m };
  };

  /* ---------- lo que se ve en cada estado ---------- */
  let st = null;
  const fundir = (els, a, b, tl, at, dur = .45) => { if (a !== b) tl.fromTo(els, { opacity: a }, { opacity: b, duration: dur, immediateRender: false }, at); };
  const pone = (el, cls, on) => el.classList.toggle(cls, on);
  const vista = s => {
    const F = new Set(s.foco), A_ = new Set(s.aten), hay = F.size > 0, v = {};
    G.forEach(g => { v[g.k] = { vis: !!s.vis[g.k], foco: F.has(g.k), aten: hay ? !F.has(g.k) : A_.has(g.k) }; });
    v.ej = G.some(g => s.vis[g.k]);
    v.rec = s.rec.filter(k => s.vis[k]).sort((a, b) => TODOS.indexOf(a) - TODOS.indexOf(b)).join(' ');
    return v;
  };
  const ponerRec = ks => { const c = cajaDe(ks); if (c) Object.entries(c).forEach(([k, n]) => rec.setAttribute(k, r1(n))); };
  const _ir = (s1, tl, at) => {
    const s0 = st;
    st = s1;
    const n = ATEN_D(), v0 = vista(s0), v1 = vista(s1);
    if (s0.ver !== s1.ver) fundir(raiz, s0.ver ? 1 : 0, s1.ver ? 1 : 0, tl, at);
    G.forEach(g => {
      const a = v0[g.k], b = v1[g.k];
      if (!a.vis && b.vis) {
        /* APARECER: el rótulo y, en cascada, sus casillas */
        tl.fromTo(g.g, { opacity: 0 }, { opacity: b.aten ? n : 1, duration: .01, immediateRender: false }, at);
        const casc = Math.min(.08, .5 / Math.max(1, g.cas.length));
        tl.fromTo(g.tR, { opacity: 0 }, { opacity: 1, duration: .45, immediateRender: false }, at);
        g.cas.forEach((c, j) => tl.fromTo(c, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, ease: MOV.entrada, immediateRender: false }, at + .1 + j * casc));
      } else if (a.vis && !b.vis) fundir(g.g, a.aten ? n : 1, 0, tl, at, .35);
      else if (b.vis) fundir(g.g, a.aten ? n : 1, b.aten ? n : 1, tl, at);
      if (a.foco !== b.foco) tl.call(pone, [g.g, 'en-foco', b.foco], at + .05);
    });
    if (tEj && v0.ej !== v1.ej) fundir(tEj, v0.ej ? 1 : 0, v1.ej ? 1 : 0, tl, at);
    if (v0.rec !== v1.rec) {
      if (v0.rec) fundir(rec, 1, 0, tl, at, .3);
      if (v1.rec) {
        const t = at + (v0.rec ? .3 : 0);
        tl.call(ponerRec, [v1.rec.split(' ')], t);
        tl.fromTo(rec, { opacity: 0, attr: { 'stroke-dashoffset': 1 } }, { opacity: 1, attr: { 'stroke-dashoffset': 0 }, duration: .8, ease: 'power2.inOut', immediateRender: false }, t);
      }
    }
    tl.call(() => fig.dispatchEvent(new CustomEvent('fila:cambio', { bubbles: true, detail: Object.assign(x.estado(), { figura: fig }) })), null, at + .5);
  };
  rec.setAttribute('pathLength', 1);
  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = clon(llanoS);
      gsap.set(raiz, { opacity: 1 });
      G.forEach(g => { g.g.classList.remove('en-foco'); gsap.set(g.g, { opacity: 0 }); gsap.set(g.tR, { opacity: 1 }); gsap.set(g.cas, { opacity: 1, y: 0 }); });
      if (tEj) gsap.set(tEj, { opacity: 0 });
      gsap.set(rec, { opacity: 0, attr: { 'stroke-dashoffset': 0, x: 0, y: 0, width: 0, height: 0 } });
    },
    entrada(tl, at) { _ir(clon(inicial), tl, at); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    estado: () => { const s = clon(st || inicial); return { visibles: TODOS.filter(k => s.vis[k]), foco: s.foco, atenuados: s.aten, recuadro: s.rec, ver: s.ver }; },
    medidas: () => ({ ancho: Math.round(W), alto: H, grupos: Object.fromEntries(G.map(g => [g.k, { x: Math.round(g.x), y: Math.round(g.y), ancho: Math.round(g.ancho), casilla: Math.round(g.w) }])) })
  });
  return x;
});
})();
