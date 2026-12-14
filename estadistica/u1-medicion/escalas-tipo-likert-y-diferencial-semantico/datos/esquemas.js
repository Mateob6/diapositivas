/* esquemas.js: los tres esquemas de la meta: el ítem Likert, el par del diferencial y la ficha
   Lo genera fuente/datos/datos_clase3b.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { esquemas: {
 "likert": {
  "tipo": "verbal",
  "categorias": "1 Totalmente en desacuerdo | 2 En desacuerdo | 3 Ni de acuerdo ni en desacuerdo | 4 De acuerdo | 5 Totalmente de acuerdo",
  "registro": "1 | 2 | 3 | 4 | 5",
  "tinte": "no"
 },
 "diferencial": {
  "tipo": "numerica",
  "de": 1,
  "a": 7,
  "salto": 1,
  "numeros": "no",
  "tinte": "no"
 },
 "ficha": {
  "columnas": [
   {
    "clave": "item",
    "nombre": "Ítem"
   },
   {
    "clave": "formato",
    "nombre": "Formato"
   },
   {
    "clave": "opciones",
    "nombre": "Opciones de respuesta"
   },
   {
    "clave": "registra",
    "nombre": "Qué se registra"
   }
  ],
  "filas": "likert diferencial",
  "anchos": "29 19 29 23",
  "likert": {
   "item": "«Me molesta que vapeen cerca de mí»",
   "formato": "Likert",
   "opciones": "De 1 (Totalmente en desacuerdo) a 5 (Totalmente de acuerdo)",
   "registra": "Un número por afirmación"
  },
  "diferencial": {
   "item": "«La gaseosa»: saludable — dañina",
   "formato": "Diferencial semántico",
   "opciones": "7 puntos, con nombre solo en los extremos",
   "registra": "Un número por par; los pares forman el perfil"
  },
  "momentos": {
   "vacia": "tenue=filas",
   "registra": "foco=registra",
   "completa": "foco=no"
  }
 }
} });
