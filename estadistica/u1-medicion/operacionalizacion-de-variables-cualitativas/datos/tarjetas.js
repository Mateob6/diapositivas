/* tarjetas.js: el contenido de las tarjetas de ejemplos, de corregir y del quiz (D11, D16, D18, D21 a D23 y D27)
   Lo genera fuente/datos/datos_clase3.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { tarjetas: {
 "d11": [
  {
   "tema": "Sueño",
   "variable": "Horas que durmió anoche",
   "registro": "En horas (7,5)",
   "va": "cuanti",
   "razon": "Magnitud con unidad, la hora"
  },
  {
   "tema": "Sueño",
   "variable": "¿Se considera madrugador o trasnochador?",
   "registro": "Madrugador, trasnochador, ninguno",
   "va": "cuali",
   "razon": "Categorías"
  },
  {
   "tema": "Redes sociales",
   "variable": "Minutos en redes sociales ayer",
   "registro": "En minutos, del registro del celular",
   "va": "cuanti",
   "razon": "Magnitud con unidad, el minuto"
  },
  {
   "tema": "Clínica",
   "variable": "Sesiones de terapia a las que asistió",
   "registro": "0, 1, 2, 3…",
   "va": "cuanti",
   "razon": "Cantidad: se cuenta"
  },
  {
   "tema": "Clínica",
   "variable": "Diagnóstico principal",
   "registro": "Ansiedad generalizada, episodio depresivo, trastorno adaptativo, otro",
   "va": "cuali",
   "razon": "Categorías"
  },
  {
   "tema": "Vivienda",
   "variable": "Estrato",
   "registro": "1 a 6",
   "va": "cuali",
   "razon": "El número es un puesto, no una cantidad"
  },
  {
   "tema": "Deporte",
   "variable": "Número de la camiseta",
   "registro": "1 a 99",
   "va": "cuali",
   "razon": "El número es un nombre"
  },
  {
   "tema": "Desarrollo",
   "variable": "Edad en años",
   "registro": "19, 20, 21…",
   "va": "cuanti",
   "razon": "Magnitud con unidad, el año",
   "par": "edad"
  },
  {
   "tema": "Desarrollo",
   "variable": "Edad por rangos",
   "registro": "18 a 20, 21 a 23, 24 o más",
   "va": "cuali",
   "razon": "Categorías (rangos)",
   "par": "edad"
  }
 ],
 "d16": {
  "razon": "Sus categorías no tienen orden",
  "razonNueva": true,
  "va": "nominal",
  "lista": [
   {
    "tema": "Redes sociales",
    "variable": "Red social que más usa",
    "categorias": "Instagram, TikTok, WhatsApp, YouTube, otra, no uso"
   },
   {
    "tema": "Clínica",
    "variable": "Diagnóstico principal",
    "categorias": "Ansiedad generalizada, episodio depresivo, trastorno adaptativo, otro"
   },
   {
    "tema": "Clínica",
    "variable": "Modalidad de la terapia",
    "categorias": "Presencial, virtual, híbrida"
   },
   {
    "tema": "Neuropsicología",
    "variable": "Lateralidad",
    "categorias": "Diestro, zurdo, ambidiestro"
   },
   {
    "tema": "Hábitos",
    "variable": "¿Consume café?",
    "categorias": "Sí, no (dicotómica)"
   },
   {
    "tema": "Educación",
    "variable": "Programa académico",
    "categorias": "Psicología, Medicina, Derecho, otro"
   },
   {
    "tema": "Emociones",
    "variable": "Emoción que reconoce en un rostro",
    "categorias": "Alegría, tristeza, ira, miedo, asco, sorpresa"
   }
  ]
 },
 "d21": {
  "va": "ordinal",
  "razonesNuevas": true,
  "lista": [
   {
    "tema": "Clínica",
    "variable": "Nivel de formación del terapeuta",
    "categorias": "Practicante, especialista, magíster, doctor",
    "razon": "De menos a más formación"
   },
   {
    "tema": "Educación",
    "variable": "Semestre que cursa",
    "categorias": "1.º, 2.º, 3.º … 10.º",
    "razon": "Un semestre tras otro"
   },
   {
    "tema": "Sueño",
    "variable": "Frecuencia con que revisa el celular antes de dormir",
    "categorias": "Nunca, a veces, casi siempre, siempre",
    "razon": "De menos a más frecuente"
   },
   {
    "tema": "Deporte",
    "variable": "Medalla en un torneo",
    "categorias": "Oro, plata, bronce",
    "razon": "Del primer puesto al tercero"
   },
   {
    "tema": "Desarrollo",
    "variable": "Etapa del desarrollo cognitivo",
    "categorias": "Sensoriomotora, preoperacional, de operaciones concretas, de operaciones formales",
    "razon": "En el orden en que aparecen con la edad"
   },
   {
    "tema": "Salud",
    "variable": "Nivel de riesgo",
    "categorias": "Bajo, medio, alto",
    "razon": "De menos a más riesgo"
   }
  ]
 },
 "d23": {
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
    "clave": "cuanti",
    "texto": "Cuantitativa"
   }
  ],
  "razonesNuevas": true,
  "lista": [
   {
    "variable": "Tipo de apego",
    "opciones": "Seguro, evitativo, ambivalente, desorganizado",
    "va": "nominal",
    "razon": "Categorías sin orden"
   },
   {
    "variable": "Nivel de estrés percibido",
    "opciones": "Bajo, medio, alto",
    "va": "ordinal",
    "razon": "Categorías con orden: de menos a más estrés"
   },
   {
    "variable": "Puesto en una carrera",
    "opciones": "1.º, 2.º, 3.º…",
    "va": "ordinal",
    "razon": "El número es un puesto: marca el orden"
   },
   {
    "variable": "Tiempo de reacción",
    "opciones": "En milisegundos",
    "va": "cuanti",
    "razon": "Magnitud con unidad, el milisegundo"
   },
   {
    "variable": "Ciudad de nacimiento",
    "opciones": "Cali, Bogotá, Medellín, otra",
    "va": "nominal",
    "razon": "Categorías sin orden"
   },
   {
    "variable": "Número de hijos",
    "opciones": "0, 1, 2, 3…",
    "va": "cuanti",
    "razon": "Cantidad: se cuenta"
   },
   {
    "variable": "Nivel de inglés",
    "opciones": "A1, A2, B1, B2, C1, C2",
    "va": "ordinal",
    "razon": "Categorías con orden: de menos a más dominio"
   },
   {
    "variable": "¿Ha consultado alguna vez a un psicólogo?",
    "opciones": "Sí, no",
    "va": "nominal",
    "razon": "Dos categorías sin orden: dicotómica"
   }
  ]
 },
 "d18": {
  "botones": [
   {
    "clave": "exhaustiva",
    "texto": "No es exhaustiva"
   },
   {
    "clave": "excluyente",
    "texto": "No es excluyente"
   },
   {
    "clave": "criterios",
    "texto": "Mezcla criterios"
   },
   {
    "clave": "bien",
    "texto": "Está bien"
   }
  ],
  "lista": [
   {
    "pregunta": "¿Con quién vive?",
    "categorias": "<span class=\"op\">con mis padres</span> <span class=\"op\">con mi mamá</span> <span class=\"op\">con amigos</span>",
    "correctas": [
     "excluyente",
     "exhaustiva"
    ],
    "retro": {
     "excluyente": "Sí: «con mis padres» incluye a «con mi mamá».",
     "exhaustiva": "Sí: quien vive solo, con pareja o con otros familiares no tiene dónde marcar.",
     "criterios": "No: todas clasifican por con quién vive.",
     "bien": "No: hay quien cabe en dos opciones y quien no cabe en ninguna."
    },
    "correccion": [
     "<b class=\"op nueva\">solo</b> <b class=\"op nueva\">con uno o ambos padres</b> <b class=\"op nueva\">con pareja</b> <span class=\"op\">con amigos o compañeros</span> <b class=\"op nueva\">con otros familiares</b> <b class=\"op nueva\">otra</b>"
    ]
   },
   {
    "pregunta": "¿Cómo prefiere recibir terapia?",
    "categorias": "<span class=\"op\">presencial</span> <span class=\"op\">virtual</span> <span class=\"op\">cognitivo-conductual</span> <span class=\"op\">psicoanálisis</span>",
    "correctas": [
     "criterios"
    ],
    "tambien": [
     "excluyente",
     "exhaustiva"
    ],
    "retro": {
     "criterios": "Sí: junta la modalidad (presencial, virtual) con el enfoque (cognitivo-conductual, psicoanálisis).",
     "excluyente": "También: por mezclar criterios, alguien cabe en dos (virtual y cognitivo-conductual).",
     "exhaustiva": "También faltan opciones (híbrida, otros enfoques), pero el problema de fondo es que mezcla dos criterios.",
     "bien": "No: revisa qué clasifican las opciones."
    },
    "correccion": [
     "<span class=\"q\">¿En qué modalidad prefiere recibir terapia?</span> <span class=\"op\">presencial</span> <span class=\"op\">virtual</span> <b class=\"op nueva\">híbrida</b> <b class=\"op nueva\">no tengo preferencia</b>",
     "<span class=\"q\">¿Qué enfoque prefiere?</span> <span class=\"op\">cognitivo-conductual</span> <span class=\"op\">psicoanálisis</span> <b class=\"op nueva\">sistémico</b> <b class=\"op nueva\">humanista</b> <b class=\"op nueva\">otro</b> <b class=\"op nueva\">no sé</b>"
    ]
   }
  ]
 },
 "d22": {
  "botones": [
   {
    "clave": "exhaustiva",
    "texto": "No es exhaustiva"
   },
   {
    "clave": "excluyente",
    "texto": "No es excluyente"
   },
   {
    "clave": "criterios",
    "texto": "Mezcla criterios"
   },
   {
    "clave": "bien",
    "texto": "Está bien"
   }
  ],
  "lista": [
   {
    "pregunta": "¿Con qué frecuencia hace ejercicio?",
    "categorias": "<span class=\"op\">nunca</span> <span class=\"op\">1 a 2 veces por semana</span> <span class=\"op\">2 a 4 veces por semana</span> <span class=\"op\">todos los días</span>",
    "correctas": [
     "excluyente",
     "exhaustiva"
    ],
    "retro": {
     "excluyente": "Sí: quien hace ejercicio 2 veces por semana cabe en dos categorías.",
     "exhaustiva": "Sí: quien lo hace 5 o 6 veces no cabe en ninguna.",
     "criterios": "No: todas clasifican por la frecuencia.",
     "bien": "No: revisa los límites de los rangos."
    },
    "correccion": [
     "<span class=\"op\">nunca</span> <span class=\"op\">1 a 2 veces</span> <b class=\"op nueva\">3 a 4 veces</b> <b class=\"op nueva\">5 a 6 veces</b> <span class=\"op\">todos los días</span>"
    ]
   }
  ]
 },
 "d27": [
  {
   "variable": "Zona del dolor",
   "va": "nominal"
  },
  {
   "variable": "Intensidad (escala verbal simple)",
   "va": "ordinal"
  },
  {
   "variable": "Intensidad (escala analógica visual)",
   "va": "cuanti"
  }
 ]
} });
