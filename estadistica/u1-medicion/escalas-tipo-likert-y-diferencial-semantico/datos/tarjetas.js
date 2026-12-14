/* tarjetas.js: las seis tarjetas del quiz (D9) y sus tres cajas
   Lo genera fuente/datos/datos_clase3b.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { tarjetas: {
 "d9": {
  "cajas": [
   {
    "id": "likert",
    "texto": "Likert"
   },
   {
    "id": "diferencial",
    "texto": "Diferencial semántico"
   },
   {
    "id": "ninguno",
    "texto": "Ninguno de los dos"
   }
  ],
  "lista": [
   {
    "titulo": "«Me siento a gusto hablando en público»",
    "item": {
     "tipo": "likert",
     "opciones": [
      "Totalmente en desacuerdo",
      "En desacuerdo",
      "Ni de acuerdo ni en desacuerdo",
      "De acuerdo",
      "Totalmente de acuerdo"
     ]
    },
    "clave": "t1",
    "va": "likert",
    "razon": "Una afirmación con grado de acuerdo"
   },
   {
    "titulo": "«Las redes sociales afectan mi concentración»",
    "item": {
     "tipo": "likert",
     "opciones": [
      "Totalmente en desacuerdo",
      "En desacuerdo",
      "Ni de acuerdo ni en desacuerdo",
      "De acuerdo",
      "Totalmente de acuerdo"
     ]
    },
    "clave": "t2",
    "va": "likert",
    "razon": "Una afirmación con grado de acuerdo"
   },
   {
    "titulo": "«Actualmente, por mi trabajo, siento…»",
    "item": {
     "tipo": "pares",
     "casillas": 7,
     "pares": [
      [
       "Insatisfacción",
       "Satisfacción"
      ],
      [
       "Inseguridad",
       "Seguridad"
      ]
     ]
    },
    "clave": "t3",
    "va": "diferencial",
    "razon": "Un concepto con pares de opuestos"
   },
   {
    "titulo": "«Mi barrio»",
    "item": {
     "tipo": "pares",
     "casillas": 7,
     "pares": [
      [
       "Inseguro",
       "Seguro"
      ],
      [
       "Aburrido",
       "Divertido"
      ]
     ]
    },
    "clave": "t4",
    "va": "diferencial",
    "razon": "Un concepto con pares de opuestos"
   },
   {
    "titulo": "«Marque en la línea cuánto le duele»",
    "item": {
     "tipo": "linea",
     "anclas": [
      "Sin dolor",
      "El peor dolor imaginable"
     ]
    },
    "clave": "t5",
    "va": "ninguno",
    "razon": "Una línea continua, sin opciones"
   },
   {
    "titulo": "«¿Cuántas horas duerme en una noche normal?»",
    "item": {
     "tipo": "cantidad",
     "unidad": "horas"
    },
    "clave": "t6",
    "va": "ninguno",
    "razon": "Una cantidad, no un grado de acuerdo"
   }
  ]
 }
} });
