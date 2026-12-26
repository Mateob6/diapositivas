/* quiz.js: las cuatro preguntas del quiz antes de la síntesis (24 dic 2026). Cada una es una tarjeta con sus botones (.tarjetas).
   Las figuras de la 1 y la 3 salen de forma.js; las barras de la 2 y la tabla de la 4 son datos de ejemplo. */
window.DATOS = Object.assign(window.DATOS || {}, { quiz: {
  p1: {
    lista: [{ clave: 'p1', pregunta: 'La mayoría de los hogares gana poco y unos pocos ganan muchísimo. ¿Qué medida representa mejor al grupo?', correctas: ['mediana'],
      razon: 'Los ingresos muy altos suben la media. La mediana se queda con la mayoría.' }],
    botones: [{ clave: 'media', texto: 'La media' }, { clave: 'mediana', texto: 'La mediana' }, { clave: 'moda', texto: 'La moda' }]
  },
  p2: {
    lista: [{ clave: 'p2', pregunta: 'La variable es el medio de transporte: bus, moto, bicicleta o carro. ¿Qué medida se puede usar?', correctas: ['moda'],
      razon: 'Es una variable nominal: no se puede sumar ni ordenar, solo decir cuál es la más frecuente.' }],
    botones: [{ clave: 'media', texto: 'La media' }, { clave: 'mediana', texto: 'La mediana' }, { clave: 'moda', texto: 'La moda' }],
    barras: [{ clave: 'bus', nombre: 'Bus', valor: 18, tono: 'tinta' }, { clave: 'moto', nombre: 'Moto', valor: 11, tono: 'tinta' }, { clave: 'bicicleta', nombre: 'Bicicleta', valor: 4, tono: 'tinta' }, { clave: 'carro', nombre: 'Carro', valor: 7, tono: 'tinta' }]
  },
  p3: {
    lista: [{ clave: 'p3', pregunta: 'La cola de esta distribución va hacia la izquierda. ¿Dónde queda la media?', correctas: ['izquierda'],
      razon: 'La media se va hacia la cola; la mediana se queda con la mayoría.' }],
    botones: [{ clave: 'izquierda', texto: 'A la izquierda de la mediana' }, { clave: 'igual', texto: 'En el mismo lugar que la mediana' }, { clave: 'derecha', texto: 'A la derecha de la mediana' }]
  },
  p4: {
    lista: [{ clave: 'p4', pregunta: '¿Qué frase describe bien esta tabla?', correctas: ['promedio'],
      razon: 'La media habla del grupo, no de cada persona, y no dice por qué se da la diferencia.' }],
    botones: [{ clave: 'todos', texto: 'Todos los de la diurna duermen más que los de la nocturna.' }, { clave: 'promedio', texto: 'En promedio, los de la diurna duermen más.' }, { clave: 'causa', texto: 'Estudiar de noche quita el sueño.' }],
    esquema: { columnas: [{ clave: 'jornada', nombre: 'Jornada' }, { clave: 'media', nombre: 'Media' }], filas: 2, anchos: '60 40' },
    textos: [{ jornada: 'Diurna', media: '7,8' }, { jornada: 'Nocturna', media: '6,9' }]
  }
} });
