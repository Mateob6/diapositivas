/* COPIA: no se edita aquí. La fuente única es «Unidad 2/esquemas.js» (carpeta del curso); la copia la hace
   fuente/datos/datos_clase6.py. Para cambiar el árbol, se edita la fuente y se corre el script. */
/* esquemas.js de la Unidad 2 (El análisis descriptivo de datos, Estadística PUJ 2027-1). FUENTE ÚNICA.
   Escrito por el Guionista Visual en la puerta 2 de la Clase 6 (17 dic 2026), por decisión de la unidad: «un solo dibujo
   para las cinco clases». Cada clase lo copia a su diapositivas/datos/esquemas.js con su script de datos
   (fuente/datos/datos_claseN.py), que le pone una cabecera; la copia no se edita.
   - El árbol (figure.arbol horizontal, motor/MOTOR.md «Figuras e interacción»): la raíz «¿Qué quiero describir?», cuántas
     variables, de qué tipo, y en cada hoja su pregunta, con su análisis (medida y gráfico) en una caja a la derecha
     (hojas[].detalle). Rótulos «Cuali» y «Cuanti», y lo que no se prende al 30 % (atenuado), por la puerta 3 de la
     Clase 6 (17 dic). En la ronda 3 (17 dic, noche): preguntas más ricas en nodos y hojas, y el árbol que crece con las
     clases (crece y data-visibles), sin la parte atenuada. En la ronda 4 (17 dic, noche; encuesta con búsqueda en la web):
     las preguntas dicen lo que cada análisis permite (una variable → su distribución; dos → su relación; las frecuencias
     dan cuántos, qué parte y la moda; la contingencia, si las variables están asociadas), y la forma es la final desde la
     Clase 6 (forma: 'final'): lo que la clase no ve queda en su lugar, invisible.
   - Los caminos y los momentos nombran las ramas por su NÚMERO (desde 1), no por su rótulo, porque la clase se traduce.
   - Cada clase enciende su hoja en las dos ramas con su momento (data-estados="DATOS.esquemas.unidad2.momentos.clase6").
   Para cambiar el árbol: se edita aquí y se vuelve a correr el script de datos de cada clase. */
window.DATOS = Object.assign(window.DATOS || {}, {});
window.DATOS.esquemas = Object.assign(window.DATOS.esquemas || {}, {
  /* DESDE EL 25 DIC (puerta 3, decisión del docente): dos árboles separados, con figure.arbol-filas. El de una variable abre las clases 6
     a 9 (D2) y crece una fila por clase; el de dos variables entra cuando la clase pasa a comparar grupos, también crece y abre la 10.
     Cada clase dice hasta dónde va (data-hasta) y qué es lo de hoy (data-hoy). `unidad2`, abajo, queda solo mientras las clases 6 y 7,
     ya publicadas, pasan a estos. */
  univariado: {
    raiz: '¿Cómo es la variable?',
    ramas: [{ id: 'cuali', texto: 'Cualitativa' }, { id: 'cuanti', texto: 'Cuantitativa' }],
    columnas: ['Pregunta', 'Medidas', 'Gráfico'],
    filas: [
      { id: 'frecuencias', rama: 'cuali', celdas: ['¿Cuántos hay en cada categoría?', 'Frecuencias y porcentajes', 'Barras'] },
      { id: 'centro', rama: 'cuanti', celdas: ['¿Dónde se centran los valores?', 'Media, mediana y moda', 'Histograma'] },
      { id: 'variacion', rama: 'cuanti', celdas: ['¿Cuánto varían?', 'Rango, varianza, DE y CV', 'Histograma'] },
      { id: 'posicion', rama: 'cuanti', celdas: ['¿Dónde queda cada caso?', 'Cuartiles, percentiles y RIC', 'Diagrama de cajas'] },
    ],
  },
  bivariado: {
    raiz: '¿Cómo son las dos variables?',
    ramas: [{ id: 'cc', texto: 'Cualitativa × cualitativa' }, { id: 'cn', texto: 'Cualitativa × cuantitativa' }, { id: 'nn', texto: 'Cuantitativa × cuantitativa' }],
    columnas: ['Pregunta', 'Medidas', 'Gráfico'],
    filas: [
      { id: 'reparto', rama: 'cc', celdas: ['¿El reparto cambia de un grupo a otro?', 'Tabla de contingencia', 'Barras al 100\u00a0%'] },
      { id: 'centro', rama: 'cn', celdas: ['¿El centro cambia de un grupo a otro?', 'Media y mediana por grupo', 'Barras de medias'] },
      { id: 'variacion', rama: 'cn', celdas: ['¿La variación cambia de un grupo a otro?', 'DE y CV por grupo', 'Histogramas por grupo'] },
      { id: 'posicion', rama: 'cn', celdas: ['¿La posición cambia de un grupo a otro?', 'Cuartiles y RIC por grupo', 'Cajas por grupo'] },
      { id: 'juntas', rama: 'nn', celdas: ['¿Cambian juntas?', '<i>r</i> de Pearson o ρ de Spearman', 'Diagrama de dispersión'] },
    ],
  },
  unidad2: {
    raiz: '¿Qué quiero describir?',
    /* 18 dic: con la forma final (cinco filas), hojas y cajas del análisis más anchas para que ninguna pase de tres renglones
       (con menos ancho, la caja del análisis pasaba a cuatro y el árbol medía 1009 px de alto) y nodos más angostos: el
       árbol mide 1630 × 735 px y cabe a escala 1 (letra de 26 px) en las 1640 × 814 px de la D2 y en el panel de la síntesis */
    anchoNodo: 180,
    anchoHoja: 500,
    anchoDetalle: 290,
    atenuado: 0.3,
    forma: 'final',
    nodos: [
      { id: 'cuantas', texto: '¿Describo cómo es una variable o cómo se relacionan dos?',
        ramas: [{ rotulo: 'Una: su distribución', va: 'tipoUna' }, { rotulo: 'Dos: su relación', va: 'tipoDos' }] },
      { id: 'tipoUna', texto: '¿Sus valores se cuentan por categoría o se miden?',
        ramas: [{ rotulo: 'Cuali', va: 'cuali' }, { rotulo: 'Cuanti', va: 'cuanti' }] },
      { id: 'tipoDos', texto: '¿Cómo es cada una?',
        ramas: [{ rotulo: 'Dos cuali', va: 'cualiCuali' }, { rotulo: 'Cuali y cuanti', va: 'cualiCuanti' },
                { rotulo: 'Dos cuanti', va: 'cuantiCuanti' }] },
    ],
    hojas: [
      { id: 'cuali', texto: '¿Cuántos casos y qué parte del total hay en cada categoría, y cuál es la más frecuente?', detalle: 'Frecuencias y porcentajes; barras' },
      { id: 'cuanti', texto: '¿Dónde se centran los valores, cuánto varían y qué forma tienen?', detalle: 'Centro, dispersión y posición; histograma y cajas' },
      { id: 'cualiCuali', texto: '¿El reparto de una cambia según la categoría de la otra? ¿Están asociadas?', detalle: 'Contingencia con % de fila; barras al 100\u00a0%' },
      { id: 'cualiCuanti', texto: '¿El centro y la variación cambian de un grupo a otro?', detalle: 'La medida por grupo; cajas por grupo' },
      { id: 'cuantiCuanti', texto: '¿Con qué dirección, forma y fuerza cambian juntas?', detalle: '<i>r</i> y ρ; dispersión' },
    ],
    /* «nodo:número de rama»: la rama 1 de «cuantas» es «Una», la 2 es «Dos», y así */
    caminos: {
      uniCuali: 'cuantas:1 tipoUna:1',
      uniCuanti: 'cuantas:1 tipoUna:2',
      biCualiCuali: 'cuantas:2 tipoDos:1',
      biCualiCuanti: 'cuantas:2 tipoDos:2',
      biCuantiCuanti: 'cuantas:2 tipoDos:3',
    },
    /* el árbol crece con las clases (ronda 3 de la Clase 6, 17 dic): cada clase muestra solo las hojas vistas hasta ella,
       sin parte atenuada (data-visibles="DATOS.esquemas.unidad2.crece.claseN", opción de figure.arbol) */
    crece: {
      clase6: 'cuali cualiCuali',
      clase7: 'cuali cuanti cualiCuali cualiCuanti',
      clase8: 'cuali cuanti cualiCuali cualiCuanti',
      clase9: 'cuali cuanti cualiCuali cualiCuanti',
      clase10: 'cuali cuanti cualiCuali cualiCuanti cuantiCuanti',
    },
    momentos: {
      completo: 'camino=no; foco=no',
      bifurcacion: 'foco=cuantas',
      una: 'camino=cuantas:1; atenuar=no',
      dos: 'camino=cuantas:2; atenuar=no',
      clase6: 'camino=uniCuali+biCualiCuali; atenuar=auto',
      clase7: 'camino=uniCuanti+biCualiCuanti; atenuar=auto',
      clase8: 'camino=uniCuanti+biCualiCuanti; atenuar=auto',
      clase9: 'camino=uniCuanti+biCualiCuanti; atenuar=auto',
      clase10: 'camino=uniCuanti+biCuantiCuanti; atenuar=auto',
    },
  },
});
