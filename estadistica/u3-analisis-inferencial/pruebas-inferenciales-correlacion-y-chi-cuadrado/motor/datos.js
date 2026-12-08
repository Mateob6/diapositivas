/* motor/datos.js — matriz (F), gráficos de datos: nube con recta y serie de puntos (G), campo de marcas (I), curva con
   áreas (J), los esquemas de la meta (3 dic 2026): recta de decisión (K) y marco de hipótesis (L), grupos (M, una variable
   por grupo en puntos, cajas, histograma y rangos; 6 dic) y árbol de decisión (N, esquema de la meta; 6 dic).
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
     Estados: encender=<sel> (al principal; lo demás al 60 %) · contrastar=<sel> (al secundario) · separar=si|no (un
              bloque por grupo) · agrupar=si|no (las encendidas salen a un lado y dejan su hueco) · rotulos=si|no (el
              nombre y el número de cada grupo). <sel>: «muestra 30» (con la semilla) · «grupo P» · «1 5 9» · «todas» · «no».
     Partes:  circle.marca.m<k> (.g-<grupo>, .encendida, .contraste), circle.hueco, text.rotulo-grupo.g-<grupo>.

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
function avisar(s) { if (avisados.has(s)) return; avisados.add(s); console.error('Motor.datos: ' + s); }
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
  return String(x).split('|').map(cambios);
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
  let s;
  if (fig instanceof SVGSVGElement) s = fig;
  else {
    s = M.svg('svg', { width: r1(W), height: r1(H) });
    fig.insertBefore(s, [...fig.children].find(c => c.matches('figcaption')) || null);
  }
  s.classList.add('d-svg', clase);
  s.setAttribute('viewBox', `0 0 ${r1(W)} ${r1(H)}`);
  s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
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
M.componente('.campo', fig => {
  const op = base(fig, 'campo');
  if (!op) return null;
  const quien = quienEs('campo', fig);
  let G = op('grupos') != null ? leer(op('grupos')) : null;
  if (typeof G === 'string') G = G.includes('|') ? G.split('|') : G.trim().split(/\s+/);
  const gval = Array.isArray(G) ? G.map(String) : null;
  const n = gval ? gval.length : Math.round(num(op('n'), 100));
  if (!(n > 0)) { avisar(`${quien}: falta data-n o data-grupos`); return null; }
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

  /* selecciones: «muestra 30», «grupo P», «1 5 9», «todas», «no» */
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
    const l = numeros(s).map(v => Math.round(v) - 1).filter(k => k >= 0 && k < n);
    if (!l.length) avisar(`${quien}: selección «${s}» no válida (muestra N, grupo X, números desde 1, todas o no)`);
    return new Set(l);
  };
  const CLAVES_E = ['encender', 'contrastar', 'separar', 'agrupar', 'rotulos'];
  const normal = e => {
    const o = {};
    for (const k in e) {
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      o[k] = k === 'encender' || k === 'contrastar' ? seleccion(e[k]) : si(e[k], true);
    }
    if (o.separar && !gval) avisar(`${quien}: separar necesita data-grupos`);
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const lit0 = op('encender') != null ? seleccion(op('encender')) : new Set();
  const usaAgr = estados.some(e => e.agrupar), usaRot = !!gval && (estados.some(e => e.rotulos) || si(op('rotulos'), false));
  const kmax = Math.max(lit0.size, ...estados.filter(e => e.encender).map(e => e.encender.size), 1);

  /* ---------- la geometría: cuadrícula (o dispersa), bloques por grupo y el lado de la muestra ---------- */
  const letraR = 30;
  const MG = Math.max(rad + 4, 8), top = MG + (usaRot ? letraR + 22 : 0);
  const filas = Math.ceil(n / cols), fw = cols * sp, fh0 = filas * sp;
  const nG = Math.max(1, gord.length), hueco = 2 * sp;
  const gc = Math.max(1, Math.floor((fw - (nG - 1) * hueco) / (nG * sp)));
  const tam = gord.map((_, g) => gi.filter(v => v === g).length);
  const fh = Math.max(fh0, gval ? Math.max(...tam.map(t => Math.ceil(t / gc))) * sp : 0);
  const pc = Math.max(1, Math.ceil(Math.sqrt(kmax * 1.2))), pf = Math.ceil(kmax / pc);
  const panelX = MG + fw + 3 * sp;
  const W = MG + fw + (usaAgr ? 3 * sp + pc * sp : 0) + MG, H = top + fh + MG;
  const basePos = (() => {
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

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-campo');
  const tono = String(op('color') || 'tinta').trim();
  if (tono !== 'tinta') svg.classList.add('marcas-' + nombreClase(tono));
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const huecos = usaAgr ? (() => { const g = M.svg('g', { class: 'huecos' }, raiz); return basePos.map(p => M.svg('circle', { class: 'hueco', r: rad, cx: r1(p.x), cy: r1(p.y) }, g)); })() : [];
  const gM = M.svg('g', { class: 'marcas' }, raiz);
  const marcasEl = rango.map(k => M.svg('circle', { class: `marca m${k + 1}${gval ? ' g-' + nombreClase(gval[k]) : ''}`, r: rad, cx: 0, cy: 0 }, gM));
  const rotulos = usaRot ? gord.map((v, g) => texto(raiz, bloqueX(g), top - 22, `${M.t(nomG[v] ?? v)} · ${entero(tam[g])}`, `rotulo-grupo inicio g-${nombreClase(v)}`)) : [];

  /* ---------- el estado ---------- */
  let st = {};
  const posiciones = s => {
    const rango_lit = [...s.lit].sort((a, b) => a - b), rk = new Map(rango_lit.map((k, r) => [k, r]));
    return rango.map(k => s.agr && rk.has(k) ? panelPos(rk.get(k)) : s.sep ? sepPos[k] : basePos[k]);
  };
  const clases = s => {
    marcasEl.forEach((m, k) => { m.classList.toggle('encendida', s.lit.has(k)); m.classList.toggle('contraste', !s.lit.has(k) && s.con.has(k)); });
    svg.classList.toggle('hay-encendidas', s.lit.size + s.con.size > 0);
  };
  const huecoVisible = (s, k) => s.agr && s.lit.has(k) ? 1 : 0;
  const rotVisible = s => s.rot && s.sep ? 1 : 0;
  const ponerM = (m, q) => { m.setAttribute('cx', r1(q.x)); m.setAttribute('cy', r1(q.y)); };
  const _aplicar = (e, tl, at) => {
    const s0 = st, s1 = {
      lit: e.encender || s0.lit, con: e.contrastar || s0.con,
      sep: e.separar != null ? e.separar : s0.sep, agr: e.agrupar != null ? e.agrupar : s0.agr, rot: e.rotulos != null ? e.rotulos : s0.rot
    };
    st = s1;
    const P0 = posiciones(s0), P1 = posiciones(s1);
    const mueven = rango.filter(k => P0[k].x !== P1[k].x || P0[k].y !== P1[k].y);
    const colores = s1.lit !== s0.lit || s1.con !== s0.con;
    tl.call(clases, [s1], at);
    const t1 = at + (colores && mueven.length ? .45 : 0);
    if (mueven.length) {
      const o = { t: 0 };
      tl.fromTo(o, { t: 0 }, { t: 1, duration: 1, ease: MOV.cambio, immediateRender: false, onUpdate: () => {
        mueven.forEach(k => ponerM(marcasEl[k], { x: lerp(P0[k].x, P1[k].x, o.t), y: lerp(P0[k].y, P1[k].y, o.t) }));
      } }, t1);
    }
    huecos.forEach((c, k) => { const a = huecoVisible(s0, k), b = huecoVisible(s1, k); if (a !== b) tl.fromTo(c, { opacity: a }, { opacity: b, duration: .4, immediateRender: false }, b ? t1 + .3 : at); });
    const r0 = rotVisible(s0), r1v = rotVisible(s1);
    if (r0 !== r1v && rotulos.length) tl.fromTo(rotulos, { opacity: r0 }, { opacity: r1v, duration: .4, immediateRender: false }, r1v ? t1 + .7 : at);
  };

  const x = { libre: null };
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = { lit: lit0, con: new Set(), sep: false, agr: false, rot: si(op('rotulos'), false) };
      const P = posiciones(st);
      marcasEl.forEach((m, k) => ponerM(m, P[k]));
      clases(st);
      gsap.set([...marcasEl, ...huecos, ...rotulos], { opacity: 0 });
    },
    /* las marcas aparecen en cascada rápida (en orden de la base), en un segundo */
    entrada(tl, at) {
      tl.fromTo(marcasEl, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'power1.out', stagger: Math.min(.02, .9 / n), immediateRender: false }, at);
      if (rotulos.length && rotVisible(st)) tl.fromTo(rotulos, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, at + .6);
    },
    pasos: pasosDe(fig, estados, (e, tl, at) => _aplicar(e, tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _aplicar(nn, t, a)); },
    encender(sel, tl, at) { x.aplicar({ encender: sel }, tl, at); },
    estado: () => ({ encendidas: [...st.lit].map(k => k + 1), separadas: st.sep, agrupadas: st.agr })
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
   mismas marcas y el estado se reconstruye igual al ir que al volver. */
M.componente('figure.grupos', fig => {
  const op = base(fig, 'grupos');
  if (!op) return null;
  const quien = quienEs('grupos', fig);
  /* ---------- los datos: un vector de valores y otro con el grupo de cada uno, o «E=… ; C=…» ---------- */
  const vals = [], gk = [];
  {
    const V = leer(op('valores')), G = op('grupos') != null ? leer(op('grupos')) : null;
    const porGrupo = o => Object.entries(o).forEach(([k, l]) => numeros(l).forEach(v => { vals.push(v); gk.push(String(k).trim()); }));
    if (G != null) {
      numeros(V).forEach(v => vals.push(v));
      (Array.isArray(G) ? G : String(G).trim().split(/[\s|]+/)).forEach(g => gk.push(String(g).trim()));
    } else if (V && typeof V === 'object' && !Array.isArray(V)) porGrupo(V);
    else if (typeof V === 'string' && V.includes('=')) porGrupo(pares(V));
  }
  const N = vals.length;
  if (!N || gk.length !== N || vals.some(v => !Number.isFinite(v))) { avisar(`${quien}: faltan data-valores y data-grupos (un valor y un grupo por persona), o «E=…; C=…» en data-valores`); return null; }
  let claves = [...new Set(gk)];
  if (op('orden') != null) { const o = String(op('orden')).trim().split(/[\s|]+/).filter(k => claves.includes(k)); claves = [...o, ...claves.filter(k => !o.includes(k))]; }
  const nG = claves.length, gi = gk.map(k => claves.indexOf(k)), todos = [...Array(N).keys()];
  const nomG = {};
  { const v = leer(op('nombres'));
    if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(nomG, v);
    else if (Array.isArray(v)) claves.forEach((k, i) => { if (v[i] != null) nomG[k] = String(v[i]); });
    else if (typeof v === 'string') v.split('|').forEach((p, i) => { const j = p.indexOf('='); if (j > 0) nomG[p.slice(0, j).trim()] = p.slice(j + 1).trim(); else if (claves[i] && p.trim()) nomG[claves[i]] = p.trim(); }); }
  /* cuartiles tipo 7 (los de JAMOVI y R) y caja de Tukey: bigotes hasta el último dato a 1,5 RIC */
  const cuantil = (o, p) => { const h = (o.length - 1) * p, lo = Math.floor(h), hi = Math.min(o.length - 1, lo + 1); return o[lo] + (h - lo) * (o[hi] - o[lo]); };
  const GR = claves.map((k, g) => {
    const idx = todos.filter(i => gi[i] === g), o = idx.map(i => vals[i]).sort((a, b) => a - b), n = o.length;
    const m = o.reduce((a, b) => a + b, 0) / n, de = n > 1 ? Math.sqrt(o.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)) : 0;
    const q1 = cuantil(o, .25), md = cuantil(o, .5), q3 = cuantil(o, .75), ric = q3 - q1;
    const lo = o.find(v => v >= q1 - 1.5 * ric), hi = [...o].reverse().find(v => v <= q3 + 1.5 * ric);
    return { k, g, idx, n, m, de, q1, md, q3, lo, hi, min: o[0], max: o[n - 1], nombre: M.t(nomG[k] ?? k) };
  });
  const atipico = todos.map(i => { const G = GR[gi[i]]; return vals[i] < G.lo || vals[i] > G.hi; });
  const grupoDe = v => { const s = String(v).trim(); let g = claves.indexOf(s); if (g < 0 && /^\d+$/.test(s)) g = +s - 1; return g >= 0 && g < nG ? g : -1; };
  /* el orden de todos los datos (los rangos): la posición 0 es el menor; los empates, por su orden en la base */
  const orden = todos.slice().sort((a, b) => vals[a] - vals[b] || a - b), pos = []; orden.forEach((i, p) => { pos[i] = p; });

  /* ---------- el eje ---------- */
  const dom = numeros(op('dominio'));
  const lim = dom.length === 2 && dom[1] > dom[0] ? dom : null;
  const mk0 = marcas(lim ? lim[0] : Math.min(...vals), lim ? lim[1] : Math.max(...vals));
  const d0 = lim ? lim[0] : mk0.ini, d1 = lim ? lim[1] : mk0.fin;
  const ticks = op('marcas') != null ? numeros(op('marcas')) : mk0.lista.filter(v => v >= d0 - 1e-9 && v <= d1 + 1e-9);
  const decT = op('marcas') != null ? Math.max(0, ...String(op('marcas')).trim().split(/\s+/).map(M.decimales)) : mk0.dec;
  const clase = num(op('clase'), ticks.length > 1 ? ticks[1] - ticks[0] : (d1 - d0) / 8);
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
  const CLAVES_E = ['vista', 'puntos', 'media', 'mediana', 'bandas', 'tramo', 'cifras', 'desplazar', 'dispersar', 'converger', 'atenuar', 'numeros', 'rotulo', 'ver'];
  const normal = e => {
    const o = {};
    for (const k0 in e) {
      const k = k0.trim(), v = String(e[k0] ?? '').trim();
      if (!CLAVES_E.includes(k)) { avisar(`${quien}: estado con «${k}» desconocido (${CLAVES_E.join(', ')})`); continue; }
      if (k === 'vista') { const t = vistaDeTexto(v); if (t) o.vista = t; else avisar(`${quien}: vista=«${v}» (puntos, cajas, histograma, rangos o perilla)`); }
      else if (k === 'media' || k === 'mediana' || k === 'bandas' || k === 'converger' || k === 'atenuar') o[k] = gruposSel(v);
      else if (k === 'desplazar') o.desplazar = porGrupoNum(v, 0);
      else if (k === 'dispersar') o.dispersar = porGrupoNum(v, 1);
      else if (k === 'rotulo') o.rotulo = /^no$/i.test(v) ? '' : v;
      else o[k] = si(v, true);
    }
    return o;
  };
  const estados = estadosDe(op).map(normal);
  const clon = s => JSON.parse(JSON.stringify(s));
  const inicial = { entra: true, ver: true, vista: 'puntos', puntos: true, media: [], mediana: [], bandas: [], tramo: false, cifras: true, desplazar: {}, dispersar: {}, converger: [], atenuar: [], numeros: false, rotulo: '' };
  { const e = {};
    CLAVES_E.forEach(k => { if (op(k) != null) e[k] = op(k); });
    Object.assign(inicial, normal(e)); }
  const siguiente = (s0, e) => Object.assign(clon(s0), e);
  const serie = [inicial]; estados.forEach(e => serie.push(siguiente(serie[serie.length - 1], e)));
  const usa = k => serie.some(s => Array.isArray(s[k]) ? s[k].length : s[k]);
  const usaTramo = nG >= 2 && usa('tramo'), usaPerilla = serie.some(s => s.vista === 'perilla'), usaRangos = usaPerilla || serie.some(s => s.vista === 'rangos');
  const usaRotulo = serie.some(s => s.rotulo);

  const efecto = s => GR.map((G, g) => { const k = Math.max(0, s.dispersar[g] ?? 1), d = s.desplazar[g] ?? 0; return { k, d, m: G.m + d, de: G.de * k, f: v => G.m + (v - G.m) * k + d }; });
  const eeDe = ef => { if (op('ee') != null) return num(op('ee'), 0); if (nG < 2) return 0; const a = GR[0], b = GR[1], gl = a.n + b.n - 2; return gl > 0 ? Math.sqrt(((a.n - 1) * ef[0].de ** 2 + (b.n - 1) * ef[1].de ** 2) / gl * (1 / a.n + 1 / b.n)) : 0; };
  /* ---------- la geometría (fija) ---------- */
  const tNombres = GR.map(G => G.nombre), wNom = Math.max(...tNombres.map(t => ancho(t, SANS(28, 600))));
  const MG = 8, x0 = MG + Math.ceil(wNom) + 22, MR = 26, W = x0 + AW + MR;
  const CAB = 38, HUECO = usaTramo ? 56 : 22;
  const yT = g => MG + g * (CAB + hF + HUECO), yA = g => yT(g) + CAB, yB = g => yA(g) + hF, yC = g => yA(g) + hF / 2;
  const yEje = yB(nG - 1) + 16, yNum = yEje + 32, yNom = yEje + 72;
  const H = (nombreEje || usaRotulo ? yNom + 22 : yNum + 22);
  const X = v => x0 + (v - d0) / (d1 - d0) * AW;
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
  const histDe = ef => {
    let tope = 0;
    const porG = GR.map((G, g) => {
      const v = G.idx.map(i => ef[g].f(vals[i])), n = v.length, cuenta = new Array(nClases).fill(0), nivel = {}, cl = {};
      G.idx.map((i, k) => [i, v[k]]).sort((a, b) => a[1] - b[1] || a[0] - b[0]).forEach(([i, x]) => { const c = claseDe(x); cl[i] = c; nivel[i] = cuenta[c]++; });
      const o = v.slice().sort((a, b) => a - b), ric = cuantil(o, .75) - cuantil(o, .25);
      const sd = ef[g].de, s = Math.min(sd || Infinity, ric > 0 ? ric / 1.34 : Infinity);
      const h = Number.isFinite(s) && s > 0 ? .9 * s * Math.pow(n, -.2) : clase / 2;
      const k0 = n * clase / (n * h * Math.sqrt(2 * Math.PI));
      const curva = xCurva.map(x => { let a = 0; for (let k = 0; k < n; k++) { const z = (x - v[k]) / h; if (z > -6 && z < 6) a += Math.exp(-.5 * z * z); } return a * k0; });
      tope = Math.max(tope, ...cuenta, ...curva);
      return { cuenta, curva, nivel, cl };
    });
    return { porG, tope };
  };
  /* rangos: una sola fila con todos, de menor a mayor */
  const yFila = (yA(0) + yB(nG - 1)) / 2, wPos = AW / N, rFila = Math.min(rad, wPos * .42);
  const xPos = p => x0 + (p + .5) * wPos;
  const numerosFila = (() => {
    if (op('posiciones') != null) return numeros(op('posiciones')).map(Math.round).filter(p => p >= 1 && p <= N);
    const wN = ancho(String(N), MONO(26)) + 14, paso = [1, 2, 5, 10, 20, 25, 50, 100].find(p => p * wPos >= wN) || 100;
    const l = [1]; for (let p = paso; p <= N; p += paso) if (p > 1) l.push(p);
    return l;
  })();
  const topeHist = Math.max(num(op('tope'), 0), ...serie.map(s => histDe(efecto(s)).tope)) * 1.04;
  const medianaPos = GR.map(G => cuantil(G.idx.map(i => pos[i]).sort((a, b) => a - b), .5));
  /* el desfase de cada marca en un cambio (de izquierda a derecha, en un tercio del tiempo) */
  const DESF = .35, desfase = todos.map(i => pos[i] / Math.max(1, N - 1) * DESF);

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-grupos');
  const raiz = M.svg('g', { class: 'd-raiz' }, svg);
  const gEje = M.svg('g', { class: 'eje-valores' }, raiz);
  M.svg('line', { class: 'eje', x1: r1(x0), x2: r1(x0 + AW), y1: yEje, y2: yEje }, gEje);
  ticks.forEach(v => { M.svg('line', { class: 'marca-eje', x1: r1(X(v)), x2: r1(X(v)), y1: yEje, y2: yEje + 9 }, gEje); texto(gEje, X(v), yNum, M.fmt(v, decT), 'numero'); });
  if (nombreEje) ricoSVG(texto(gEje, x0 + AW / 2, yNom, '', 'nombre-eje'), nombreEje);
  const tRotulo = usaRotulo ? texto(raiz, x0 + AW, yNom, '', 'rotulo-datos fin') : null;
  const gBandas = M.svg('g', { class: 'bandas' }, raiz), gHist = M.svg('g', { class: 'histogramas' }, raiz), gCajas = M.svg('g', { class: 'cajas-tukey' }, raiz);
  const gPers = M.svg('g', { class: 'personas' }, raiz), gMed = M.svg('g', { class: 'medias' }, raiz);
  const P = GR.map((G, g) => {
    const tono = 'tono-' + Math.min(2, g), kc = 'g-' + nombreClase(G.k);
    const p = { nombre: texto(raiz, x0 - 22, yC(g), G.nombre, `nombre-grupo fin ${tono} ${kc}`) };
    p.banda = M.svg('rect', { class: `banda-de ${tono} ${kc}`, y: yA(g), height: hF, x: 0, width: 0 }, gBandas);
    p.tBanda = texto(gBandas, 0, yA(g) + 18, rotBanda, `rotulo-banda inicio ${tono} ${kc}`);
    p.hist = M.svg('g', { class: `histograma ${tono} ${kc}` }, gHist);
    p.barras = Array.from({ length: nClases }, (_, b) => M.svg('rect', { class: 'barra', x: r1(x0 + b * wClase + 1.5), width: r1(Math.max(1, wClase - 3)), y: yB(g), height: 0 }, p.hist));
    p.densidad = M.svg('path', { class: 'densidad' }, p.hist);
    p.caja = M.svg('g', { class: `caja-tukey ${tono} ${kc}` }, gCajas);
    const hc = Math.min(70, hF * .48);
    p.bigote = M.svg('line', { class: 'bigote', y1: yC(g), y2: yC(g) }, p.caja);
    p.topes = [0, 1].map(() => M.svg('line', { class: 'tope', y1: yC(g) - hc * .3, y2: yC(g) + hc * .3 }, p.caja));
    p.cuerpo = M.svg('rect', { class: 'cuerpo', y: r1(yC(g) - hc / 2), height: r1(hc) }, p.caja);
    p.mdn = M.svg('line', { class: 'mediana-caja', y1: r1(yC(g) - hc / 2), y2: r1(yC(g) + hc / 2) }, p.caja);
    p.pers = M.svg('g', { class: `grupo-personas ${tono} ${kc}` }, gPers);
    p.media = M.svg('g', { class: `media ${tono} ${kc}` }, gMed);
    p.lMedia = M.svg('line', { class: 'linea-media' }, p.media);
    p.tMedia = texto(p.media, 0, yA(g) - 18, '', 'cifra-media inicio');
    p.rombo = M.svg('path', { class: 'rombo-media', d: 'M0 -12L12 0L0 12L-12 0Z' }, p.media);
    p.lMediana = M.svg('line', { class: `linea-mediana ${tono} ${kc}` }, gMed);
    return p;
  });
  const marcasEl = todos.map(i => M.svg('circle', { class: `marca m${i + 1} g-${nombreClase(gk[i])} ${pos[i] >= N / 2 ? 'alta' : 'baja'}${atipico[i] ? ' atipico' : ''}`, r: rad }, P[gi[i]].pers));
  const gTramo = M.svg('g', { class: 'tramo-diferencia' }, raiz), NT = 14;
  const lTramo = M.svg('line', { class: 'cuerpo', y1: yTramo, y2: yTramo }, gTramo);
  const tics = Array.from({ length: NT }, () => M.svg('line', { class: 'tic', y1: yTramo - 11, y2: yTramo + 11 }, gTramo));
  const gFila = M.svg('g', { class: 'fila-posiciones' }, raiz);
  if (usaRangos || usa('numeros')) numerosFila.forEach(p => texto(gFila, xPos(p - 1), yFila + rFila + 42, String(p), 'posicion'));

  /* ---------- la vista: todo lo que se ve, en números (así dos vistas se mezclan) ---------- */
  /* por grupo: 0 x de la media · 1 su opacidad · 2 su valor · 3 y de arriba · 4 y de abajo · 5 cifra · 6-7 banda · 8 su
     opacidad · 9-13 caja (bigote, Q1, Mdn, Q3, bigote) · 14 su opacidad · 15 nombre · 16 x de la mediana · 17-18 sus y · 19 su opacidad */
  /* 20 el rombo de la media (en las cajas) · 21 el histograma · 22… el alto de cada barra · después, el alto de la curva en cada x */
  const NGV = 22 + nClases + NS;
  const vistaEn = (s, vista) => {
    const ef = efecto(s), at = ATEN_D(), ver = s.entra, rg = vista === 'rangos', hs = vista === 'histograma', cj = vista === 'cajas';
    const HI = hs ? histDe(ef) : null, uH = hs ? hF / Math.max(topeHist, HI.tope * 1.04) : 0;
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
    });
    const vt = ver && !rg && s.tramo && usaTramo, xr = usaTramo ? X(ef[1].m) : 0;
    /* tramo: desde la media del segundo grupo hasta la del primero, con una marca cada error estándar; eje; números de la fila; figura */
    const t = new Float64Array([xr, vt ? X(ef[0].m) : xr, vt ? 1 : 0, eeDe(ef) / (d1 - d0) * AW]);
    const e = new Float64Array([ver && !rg ? 1 : 0, ver && rg && s.numeros ? 1 : 0, s.ver ? 1 : 0]);
    return { m, g: gv, t, e };
  };
  /* la perilla (un selector de vistas, interaccion.js): entre dos vistas, las marcas viajan */
  const per = { hay: false, pos: 0, vistas: null };
  const mezclaLista = (a, b, t, o) => { for (let i = 0; i < a.length; i++) o[i] = lerp(a[i], b[i], t); return o; };
  const local = (t, d) => t >= 1 ? 1 : Math.max(0, Math.min(1, (t - d) / (1 - DESF)));
  const mezcla = (a, b, t) => {
    if (t >= 1) return b;
    const m = new Float64Array(4 * N);
    for (let i = 0; i < N; i++) { const u = local(t, desfase[i]); for (let j = 0; j < 4; j++) m[4 * i + j] = lerp(a.m[4 * i + j], b.m[4 * i + j], u); }
    return { m, g: mezclaLista(a.g, b.g, t, new Float64Array(a.g.length)), t: mezclaLista(a.t, b.t, t, new Float64Array(4)), e: mezclaLista(a.e, b.e, t, new Float64Array(3)) };
  };
  const vistaDe = s => {
    if (s.vista !== 'perilla') return vistaEn(s, s.vista);
    if (!per.hay || !per.vistas) return vistaEn(s, 'puntos');
    const n = per.vistas.length, p = Math.max(0, Math.min(n - 1, per.pos)), i = Math.floor(p), t = p - i;
    const a = vistaEn(s, per.vistas[i]);
    return t < 1e-6 ? a : mezcla(a, vistaEn(s, per.vistas[Math.min(n - 1, i + 1)]), t);
  };
  const op2 = (el, v) => { const t = String(Math.round(v * 100) / 100); if (el.getAttribute('opacity') !== t) el.setAttribute('opacity', t); };
  const pon = (el, k, v) => el.setAttribute(k, r1(v));
  let actual = null;
  const pintar = v => {
    actual = v;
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
  };

  /* ---------- los cambios ---------- */
  let st = null;
  const x = { libre: null };
  const avisarCambio = () => fig.dispatchEvent(new CustomEvent('grupos:cambio', { bubbles: true, detail: Object.assign(x.calculo(), { figura: fig }) }));
  const ponRotulo = t => { if (tRotulo) tRotulo.textContent = t ? M.t(t) : ''; };
  const _ir = (s1, tl, at, dur = 1) => {
    const s0 = st;
    st = s1;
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
    tl.fromTo(o, { t: 0 }, { t: 1, duration: dur, ease: MOV.cambio, immediateRender: false, onUpdate: () => {
      empezo = true;
      if (!v0) v0 = actual || v1;
      pintar(mezcla(v0, st === s1 ? vistaDe(s1) : v1, o.t));
    } }, at);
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
  Object.assign(x, {
    reset() {
      pararLibre(x);
      st = Object.assign(clon(inicial), { entra: false });
      ponRotulo(inicial.rotulo);
      if (tRotulo) gsap.set(tRotulo, { opacity: 0 });
      pintar(vistaDe(st));
    },
    /* el eje y los nombres aparecen y, si el estado inicial las muestra, las marcas entran de izquierda a derecha */
    entrada(tl, at) { _ir(clon(inicial), tl, at, 1.1); },
    pasos: pasosDe(fig, estados, (e, tl, at) => _ir(siguiente(st, e), tl, at)),
    detener() { revisarLetra(fig, svg, quien); },
    aplicar(e, tl, at) { const nn = typeof e === 'string' ? normal(cambios(e)) : normal(e); correr(x, tl, at, (t, a) => _ir(siguiente(st, nn), t, a)); },
    vista(v, tl, at) { x.aplicar({ vista: v }, tl, at); },
    desplazar(g, d) { directo('desplazar', g, d, 0); },
    dispersar(g, k) { directo('dispersar', g, k, 1); },
    estado: () => clon(st),
    /* las cifras de lo que se ve (con el desplazamiento y la dispersión del estado), para una frase viva */
    calculo() {
      const ef = efecto(st || inicial), o = { grupos: {}, vista: st ? st.vista : inicial.vista };
      GR.forEach((G, g) => { const e = ef[g]; o.grupos[G.k] = { n: G.n, media: e.m, de: e.de, mediana: e.f(G.md), q1: e.f(G.q1), q3: e.f(G.q3), min: e.f(G.min), max: e.f(G.max) }; });
      if (nG >= 2) {
        const a = GR[0], b = GR[1], va = ef[0].de ** 2 / a.n, vb = ef[1].de ** 2 / b.n, ee = eeDe(ef), eeW = Math.sqrt(va + vb);
        o.diferencia = ef[0].m - ef[1].m; o.ee = ee; o.gl = a.n + b.n - 2; o.t = ee ? o.diferencia / ee : NaN;
        o.welch = { ee: eeW, t: eeW ? o.diferencia / eeW : NaN, gl: eeW ? (va + vb) ** 2 / (va ** 2 / (a.n - 1) + vb ** 2 / (b.n - 1)) : NaN };
      }
      return o;
    }
  });
  return x;
});

/* ======================= N. árbol de decisión (esquema de la meta) ======================= */
/* figure.arbol (6 dic 2026; GAP B de la Clase 15). Un árbol horizontal de preguntas, ramas con su rótulo y hojas, que se
   escribe una vez en datos/esquemas.js y vuelve con el mismo dibujo en cada recorrido (data-esquema). Va en tinta y
   tenue; el camino de un caso se enciende en el principal y lo demás baja al 60 %. Una hoja puede tener varios caminos. */
M.componente('figure.arbol', fig => {
  const op = base(fig, 'arbol');
  if (!op) return null;
  const quien = quienEs('arbol', fig);
  const nodos0 = leer(op('nodos')), hojas0 = leer(op('hojas')) || [];
  if (!Array.isArray(nodos0) || !nodos0.length || !Array.isArray(hojas0)) { avisar(`${quien}: faltan los nodos y las hojas (data-esquema="DATOS.esquemas.arbol", con nodos: [{ id, texto, ramas: [{ rotulo, va }] }] y hojas: [{ id, texto }])`); return null; }
  const L = Math.max(LETRA_MIN, num(op('letra'), 26)), LH = L + 2, INT = 1.22;
  const wNodo = num(op('anchoNodo'), 220), wHojaMax = num(op('anchoHoja'), 210);
  const F = px => SANS(px), FH = px => SANS(px, 600);
  /* texto con <i> y <sub> partido en renglones que caben en un ancho */
  const palabras = html => {
    const out = []; let cls = '', cur = null;
    String(html).split(/(<\/?[a-zA-Z][^<>]*>)/).forEach(p => {
      if (!p) return;
      const m = p.match(/^<(\/?)([a-zA-Z]+)[^<>]*>$/);
      if (m) { cls = m[1] ? '' : m[2] === 'i' ? 'sim' : m[2] === 'sub' ? 'sub' : ''; return; }
      p.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { cur = null; return; } if (!cur) { cur = []; out.push(cur); } cur.push({ t, cls }); });
    });
    return out;
  };
  const renglones = (html, max, fuente) => {
    const esp = ancho(' ', fuente), ls = [];
    let l = null;
    palabras(M.t(String(html))).forEach(p => {
      const w = p.reduce((a, s) => a + ancho(s.t, fuente) * (s.cls === 'sub' ? .78 : 1), 0);
      if (l && l.w + esp + w <= max) { l.p.push(p); l.w += esp + w; } else { l = { p: [p], w }; ls.push(l); }
    });
    return ls.length ? ls : [{ p: [], w: 0 }];
  };
  const escribir = (padre, x, y, l, cls) => {
    const t = M.svg('text', { x: r1(x), y: r1(y), class: cls }, padre);
    l.p.forEach((p, i) => p.forEach((s, j) => { M.svg('tspan', s.cls ? { class: s.cls } : {}, t).textContent = (i && !j ? ' ' : '') + s.t; }));
    return t;
  };

  /* ---------- la estructura ---------- */
  const E = {}, lista = [];
  nodos0.forEach(n => { const o = { id: String(n.id), hoja: false, html: n.texto ?? n.id, nota: n.nota ?? '', ramas: (n.ramas || []).map(r => ({ rotulo: r.rotulo ?? '', va: String(r.va) })) }; E[o.id] = o; lista.push(o); });
  hojas0.forEach(h => { const o = { id: String(h.id), hoja: true, html: h.texto ?? h.id, ramas: [] }; if (E[o.id]) avisar(`${quien}: «${o.id}» está dos veces`); E[o.id] = o; lista.push(o); });
  for (const n of lista) for (const r of n.ramas) if (!E[r.va]) { avisar(`${quien}: la rama «${sinTags(r.rotulo)}» de «${n.id}» va a «${r.va}», que no es un nodo ni una hoja`); return null; }
  const raizN = lista[0];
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
  /* textos y cajas */
  preguntas.forEach(n => { n.ls = renglones(n.html, wNodo - 28, F(L)); n.w = wNodo; n.h = n.ls.length * L * INT + 26; });
  /* la nota pequeña bajo una pregunta (7 dic): lo que no merece rama («Si es ordinal: U de Mann-Whitney») */
  preguntas.forEach(n => { n.lsNota = n.nota ? renglones(n.nota, wNodo + 40, F(L)) : []; });
  hojas.forEach(h => { h.ls = renglones(h.html, wHojaMax - 32, FH(LH)); });
  const wHoja = Math.ceil(Math.max(...hojas.map(h => Math.max(...h.ls.map(l => l.w)))) + 34);
  hojas.forEach(h => { h.w = wHoja; h.h = h.ls.length * LH * INT + 24; });
  /* ramas: el rótulo en dos renglones si trae un paréntesis («Sí (p > 0,05)») */
  const ramas = [];
  preguntas.forEach(n => n.ramas.forEach((r, k) => {
    const html = M.t(String(r.rotulo)), i = html.indexOf(' ('), partes = i > 0 ? [html.slice(0, i), html.slice(i + 1)] : [html];
    const ls = partes.map(p => renglones(p, Infinity, FH(L))[0]);
    ramas.push({ de: n, a: E[r.va], k, clave: n.id + ':' + k, ls, w: Math.max(...ls.map(l => l.w)), llano: sinTags(html).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim() });
  }));
  const TALLO = 18, MG = 8;
  /* el ancho de cada salto: el rótulo más ancho de las ramas que van a la columna siguiente */
  const salto = Array.from({ length: colH }, (_, c) => Math.max(84, ...ramas.filter(r => r.de.col === c && r.a.col === c + 1).map(r => TALLO + 8 + r.w + 14)));
  const xCol = [MG]; for (let c = 0; c < colH; c++) xCol.push(xCol[c] + wNodo + salto[c]);
  vivos.forEach(n => { n.x = xCol[n.col]; });
  /* las filas: una por hoja, en el orden en que se llega a ellas; cada pregunta, en el medio de sus ramas */
  const altoRot = Math.max(...ramas.map(r => r.ls.length)) * L * 1.15;
  const paso = num(op('fila'), Math.max(Math.max(...hojas.map(h => h.h)) + 26, altoRot + 36));
  const extra = hojas.map(() => 0);
  const ubicar = () => {
    hojas.forEach((h, i) => { h.y = i * paso + extra.slice(0, i + 1).reduce((a, b) => a + b, 0); });
    const yDe = n => { if (n.hoja) return n.y; if (n._y == null) { const ys = [...new Set(n.ramas.map(r => E[r.va]))].map(yDe); n._y = ys.reduce((a, b) => a + b, 0) / ys.length; } return n._y; };
    preguntas.forEach(n => { n._y = null; }); preguntas.forEach(n => { n.y = yDe(n); });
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
  /* el trazo y el rótulo de cada rama (arriba del tramo si sube o sigue derecho; debajo si baja) */
  const titulo = op('raiz') != null && String(op('raiz')).trim() ? M.t(String(op('raiz'))) : '';
  let yMin = Math.min(...vivos.map(n => n.y - n.h / 2)), yMax = Math.max(...vivos.map(n => n.y + n.h / 2));
  ramas.forEach(r => {
    const xr = r.de.x + r.de.w, xt = xr + TALLO, baja = r.a.y > r.de.y + 1, recto = Math.abs(r.a.y - r.de.y) <= 1, lh = L * 1.15, nl = r.ls.length;
    r.d = recto ? `M${r1(xr)} ${r1(r.de.y)}H${r1(r.a.x)}` : `M${r1(xr)} ${r1(r.de.y)}H${r1(xt)}V${r1(r.a.y)}H${r1(r.a.x)}`;
    r.xRot = (recto ? xr : xt) + 8;
    r.yRot = r.ls.map((_, i) => baja ? r.a.y + 10 + (i + .5) * lh : r.a.y - 10 - (nl - i - .5) * lh);
    yMin = Math.min(yMin, r.yRot[0] - lh / 2); yMax = Math.max(yMax, r.yRot[nl - 1] + lh / 2);
  });
  const lsTit = titulo ? renglones(titulo, wNodo, FH(LH)) : [], yTit = i => raizN.y - raizN.h / 2 - 24 - (lsTit.length - 1 - i) * LH * 1.15;
  if (titulo) yMin = Math.min(yMin, yTit(0) - LH / 2);
  preguntas.forEach(n => { if (n.lsNota.length) yMax = Math.max(yMax, n.y + n.h / 2 + 14 + n.lsNota.length * L * 1.15); });
  const dy = MG - yMin, W = xCol[colH] + wHoja + MG, H = yMax + dy + MG;

  /* ---------- el SVG ---------- */
  const svg = lienzoSVG(fig, W, H, 'd-arbol');
  const raiz = M.svg('g', { class: 'd-raiz', transform: `translate(0 ${r1(dy)})` }, svg);
  const tTitulo = lsTit.map((l, i) => escribir(raiz, raizN.x, yTit(i), l, 'raiz-arbol inicio'));
  const gR = M.svg('g', { class: 'ramas' }, raiz), gN = M.svg('g', { class: 'nodos' }, raiz);
  ramas.forEach(r => {
    r.g = M.svg('g', { class: `rama r-${nombreClase(r.de.id)}-${r.k + 1} a-${nombreClase(r.a.id)}` }, gR);
    r.linea = M.svg('path', { class: 'linea', d: r.d, pathLength: 1 }, r.g);
    r.viva = M.svg('path', { class: 'viva', d: r.d, pathLength: 1 }, r.g);
    r.ls.forEach((l, i) => escribir(r.g, r.xRot, r.yRot[i], l, 'rotulo-rama inicio'));
  });
  vivos.forEach(n => {
    n.g = M.svg('g', { class: n.hoja ? `hoja h-${nombreClase(n.id)}` : `nodo n-${nombreClase(n.id)}` }, gN);
    M.svg('rect', { x: r1(n.x), y: r1(n.y - n.h / 2), width: r1(n.w), height: r1(n.h), rx: 12 }, n.g);
    const lh = (n.hoja ? LH : L) * INT;
    n.ls.forEach((l, i) => escribir(n.g, n.x + n.w / 2, n.y + (i - (n.ls.length - 1) / 2) * lh, l, 'texto-nodo'));
    (n.lsNota || []).forEach((l, i) => escribir(n.g, n.x + n.w / 2, n.y + n.h / 2 + 14 + (i + .75) * L * 1.15, l, 'nota-nodo'));
  });

  /* ---------- caminos y estados ---------- */
  const CAM = (() => { const v = leer(op('caminos')); return v && typeof v === 'object' && !Array.isArray(v) ? v : typeof v === 'string' ? pares(v) : {}; })();
  const llano = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  /* todos los caminos de la raíz a una hoja */
  const hasta = id => { const out = []; (function ir(n, c) { n.ramas.forEach((r, k) => { const a = E[r.va], c2 = [...c, n.id + ':' + k]; if (a.id === id) out.push(c2); else if (!a.hoja) ir(a, c2); }); })(raizN, []); return out.flat(); };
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
    const at60 = ATEN_D(), v0 = vista(s0), v1 = vista(s1);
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
});
})();
