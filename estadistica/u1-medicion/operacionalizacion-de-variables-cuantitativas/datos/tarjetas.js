/* tarjetas.js: las tarjetas de ejemplos y del quiz (D6, D8, D15, D18, D19 y D25)
   Lo genera fuente/datos/datos_clase4.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { tarjetas: {
 "d6": [
  {
   "clave": "d1",
   "tema": "Clínica",
   "titulo": "¿A cuántas sesiones de terapia asistió este mes?",
   "registro": "0, 1, 2, 3…",
   "item": {
    "tipo": "cantidad",
    "unidad": "sesiones"
   },
   "va": "discreta"
  },
  {
   "clave": "d2",
   "tema": "Cognición",
   "titulo": "¿Cuántos errores tuvo en la tarea de memoria?",
   "registro": "0, 1, 2, 3…",
   "item": {
    "tipo": "cantidad",
    "unidad": "errores"
   },
   "va": "discreta"
  },
  {
   "clave": "d3",
   "tema": "Redes sociales",
   "titulo": "¿Cuántas notificaciones recibió en la última hora?",
   "registro": "0, 1, 2, 3…",
   "item": {
    "tipo": "cantidad",
    "unidad": "notificaciones"
   },
   "va": "discreta"
  },
  {
   "clave": "d4",
   "tema": "Trabajo",
   "titulo": "¿Cuántos empleos tuvo en el último año?",
   "registro": "0, 1, 2…",
   "item": {
    "tipo": "cantidad",
    "unidad": "empleos"
   },
   "va": "discreta"
  },
  {
   "clave": "d5",
   "tema": "Educación",
   "titulo": "¿Cuántas materias cursa este semestre?",
   "registro": "1, 2, 3…",
   "item": {
    "tipo": "cantidad",
    "unidad": "materias"
   },
   "va": "discreta"
  },
  {
   "clave": "d6",
   "tema": "Hábitos",
   "titulo": "¿Cuántas frutas comió ayer?",
   "registro": "0, 1, 2, 3…",
   "item": {
    "tipo": "cantidad",
    "unidad": "frutas"
   },
   "va": "discreta"
  }
 ],
 "d8": [
  {
   "clave": "c1",
   "tema": "Sueño",
   "variable": "Horas que durmió anoche",
   "pregunta": "¿Cuántas horas durmió anoche?",
   "registro": "Horas (h) · 6,5 h",
   "unidad": "Horas (h)",
   "ejemplo": "6,5 h",
   "va": "continua"
  },
  {
   "clave": "c2",
   "tema": "Cognición",
   "variable": "Tiempo de reacción",
   "pregunta": "Oprima el botón apenas se encienda la luz",
   "registro": "Milisegundos (ms) · 315 ms",
   "unidad": "Milisegundos (ms)",
   "ejemplo": "315 ms",
   "va": "continua"
  },
  {
   "clave": "c3",
   "tema": "Estrés",
   "variable": "Cortisol en saliva",
   "pregunta": "Cortisol en una muestra de saliva, medido en el laboratorio",
   "registro": "Nanomoles por litro (nmol/L) · 12,4 nmol/L",
   "unidad": "Nanomoles por litro (nmol/L)",
   "ejemplo": "12,4 nmol/L",
   "va": "continua"
  },
  {
   "clave": "c4",
   "tema": "Dolor",
   "variable": "Escala analógica visual",
   "pregunta": "Marque en la línea cuánto dolor siente ahora",
   "registro": "Milímetros (mm) · 57 mm",
   "unidad": "Milímetros (mm)",
   "ejemplo": "57 mm",
   "va": "continua"
  },
  {
   "clave": "c5",
   "tema": "Salud",
   "variable": "Peso corporal",
   "pregunta": "Súbase a la báscula",
   "registro": "Kilogramos (kg) · 68,5 kg",
   "unidad": "Kilogramos (kg)",
   "ejemplo": "68,5 kg",
   "va": "continua"
  },
  {
   "clave": "c6",
   "tema": "Inteligencia",
   "variable": "Cociente intelectual (CI)",
   "pregunta": "Resuelva las tareas de la prueba de inteligencia",
   "registro": "Puntos de CI · 108 puntos",
   "unidad": "Puntos de CI",
   "ejemplo": "108 puntos",
   "va": "continua"
  }
 ],
 "d15": [
  {
   "clave": "i1",
   "tema": "Ansiedad",
   "variable": "Puntaje en una escala de ansiedad",
   "razon": "El mínimo de la escala no es ausencia de ansiedad",
   "va": "intervalo"
  },
  {
   "clave": "i2",
   "tema": "Depresión",
   "variable": "Puntaje en el Inventario de Depresión de Beck (BDI-II, 0 a 63)",
   "razon": "El 0 de la prueba es el mínimo que registra, no la ausencia de depresión",
   "va": "intervalo"
  },
  {
   "clave": "i3",
   "tema": "Inteligencia",
   "variable": "CI",
   "razon": "El 0 no es ausencia de inteligencia",
   "va": "intervalo"
  },
  {
   "clave": "i4",
   "tema": "Educación",
   "variable": "Nota de 1 a 5",
   "razon": "La escala empieza donde la institución decide",
   "va": "intervalo"
  },
  {
   "clave": "i5",
   "tema": "Clima",
   "variable": "Temperatura en °C",
   "razon": "El 0 es donde se congela el agua, no la ausencia de temperatura",
   "va": "intervalo"
  },
  {
   "clave": "i6",
   "tema": "Historia",
   "variable": "Año del calendario",
   "razon": "El año 0 lo fijó una convención",
   "va": "intervalo"
  }
 ],
 "d18": [
  {
   "clave": "r1",
   "tema": "Desarrollo",
   "variable": "Edad en años",
   "registro": "Se mide",
   "va": "razon"
  },
  {
   "clave": "r2",
   "tema": "Salud",
   "variable": "Peso en kilogramos",
   "registro": "Se mide",
   "va": "razon"
  },
  {
   "clave": "r3",
   "tema": "Sueño",
   "variable": "Horas que durmió",
   "registro": "Se mide",
   "va": "razon"
  },
  {
   "clave": "r4",
   "tema": "Clínica",
   "variable": "Sesiones de terapia",
   "registro": "Se cuentan",
   "va": "razon",
   "conteo": true
  },
  {
   "clave": "r5",
   "tema": "Cognición",
   "variable": "Errores en una tarea",
   "registro": "Se cuentan",
   "va": "razon",
   "conteo": true
  },
  {
   "clave": "r6",
   "tema": "Redes sociales",
   "variable": "Minutos en redes sociales",
   "registro": "Se mide",
   "va": "razon"
  }
 ],
 "d19": [
  {
   "clave": "ac1",
   "variable": "Aciertos en una prueba de memoria",
   "detalle": "como conteo de aciertos",
   "va": "razon",
   "par": "aciertos"
  },
  {
   "clave": "ac2",
   "variable": "Aciertos en una prueba de memoria",
   "detalle": "como medida de la memoria",
   "va": "intervalo",
   "par": "aciertos"
  }
 ],
 "d25": {
  "botones": [
   {
    "clave": "nominal",
    "texto": "Nominal"
   },
   {
    "clave": "ordinal",
    "texto": "Ordinal"
   },
   {
    "clave": "intervalo",
    "texto": "Intervalo"
   },
   {
    "clave": "razon",
    "texto": "Razón"
   }
  ],
  "razonesNuevas": true,
  "lista": [
   {
    "clave": "q1",
    "titulo": "Diagnóstico principal",
    "variable": "Diagnóstico principal",
    "registro": "Ansiedad generalizada, episodio depresivo, trastorno adaptativo, otro",
    "va": "nominal",
    "razon": "Categorías sin orden"
   },
   {
    "clave": "q2",
    "titulo": "Nivel de estrés (bajo, medio, alto)",
    "variable": "Nivel de estrés",
    "registro": "Bajo, medio, alto",
    "va": "ordinal",
    "razon": "Categorías con nombre propio y con orden"
   },
   {
    "clave": "q3",
    "titulo": "Estrato (1 a 6)",
    "variable": "Estrato",
    "registro": "1 a 6",
    "va": "ordinal",
    "razon": "El número es un puesto, no una cantidad"
   },
   {
    "clave": "q4",
    "titulo": "Puntaje en una escala de autoestima",
    "variable": "Puntaje en una escala de autoestima",
    "registro": "Suma de 10 ítems",
    "va": "intervalo",
    "razon": "Un puntaje: su mínimo no es ausencia de autoestima"
   },
   {
    "clave": "q5",
    "titulo": "Temperatura corporal (en °C)",
    "variable": "Temperatura corporal",
    "registro": "En °C",
    "va": "intervalo",
    "razon": "0 °C no es ausencia de temperatura"
   },
   {
    "clave": "q6",
    "titulo": "Año de ingreso a la universidad",
    "variable": "Año de ingreso a la universidad",
    "registro": "2023, 2024…",
    "va": "intervalo",
    "razon": "El año 0 lo fijó una convención"
   },
   {
    "clave": "q7",
    "titulo": "«Me siento capaz de aprobar esta materia» (de 1 a 5)",
    "variable": "«Me siento capaz de aprobar esta materia»",
    "registro": "De 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo)",
    "va": "intervalo",
    "razon": "Regla del curso: acuerdo numerado con la misma distancia",
    "tambien": [
     "ordinal"
    ],
    "retro": {
     "ordinal": "También se defiende (Bishop y Herron, 2015), pero en este curso va como intervalo."
    }
   },
   {
    "clave": "q8",
    "titulo": "Tiempo de reacción",
    "variable": "Tiempo de reacción",
    "registro": "En milisegundos",
    "va": "razon",
    "razon": "0 ms es no tardar nada"
   },
   {
    "clave": "q9",
    "titulo": "Número de hijos",
    "variable": "Número de hijos",
    "registro": "0, 1, 2, 3…",
    "va": "razon",
    "razon": "Todo conteo es de razón"
   },
   {
    "clave": "q10",
    "titulo": "Horas de estudio a la semana",
    "variable": "Horas de estudio a la semana",
    "registro": "En horas",
    "va": "razon",
    "razon": "0 horas es no estudiar nada"
   }
  ]
 }
} });
