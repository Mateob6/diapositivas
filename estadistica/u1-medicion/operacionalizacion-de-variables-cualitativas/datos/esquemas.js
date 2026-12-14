/* esquemas.js: los tres esquemas de la meta: la ruta de Corbetta, el diagrama de los tipos de variables y la ficha de la variable
   Lo genera fuente/datos/datos_clase3.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { esquemas: {
 "ruta": {
  "cajas": "Concepto | Definición conceptual | Definición operacional | Variable | Categorías",
  "claves": "concepto conceptual operacional variable categorias",
  "ancho": 1640,
  "hueco": 80,
  "lineas": 3,
  "dolor": {
   "concepto": "El dolor",
   "conceptual": "Una percepción que provoca una respuesta",
   "operacional": "«¿Dónde le duele?», con la figura del cuerpo",
   "variable": "La zona del dolor",
   "categorias": "Cabeza, espalda, abdomen, brazos y piernas"
  },
  "variablesDolor": "La zona del dolor<br>La intensidad del dolor (tres escalas)"
 },
 "tipos": {
  "orientacion": "vertical",
  "hojasEnSuProfundidad": true,
  "nodos": [
   {
    "id": "variables",
    "texto": "Variables",
    "ramas": [
     {
      "rotulo": "",
      "va": "cuali"
     },
     {
      "rotulo": "",
      "va": "cuanti"
     }
    ]
   },
   {
    "id": "cuali",
    "texto": "Cualitativas",
    "ramas": [
     {
      "rotulo": "",
      "va": "nominal"
     },
     {
      "rotulo": "",
      "va": "ordinal"
     }
    ]
   }
  ],
  "hojas": [
   {
    "id": "cuanti",
    "texto": "Cuantitativas"
   },
   {
    "id": "nominal",
    "texto": "Nominal"
   },
   {
    "id": "ordinal",
    "texto": "Ordinal"
   }
  ],
  "momentos": {
   "dosRamas": "entra=variables cuali cuanti",
   "escalas": "entra=nominal ordinal",
   "focoNominal": "foco=nominal",
   "focoOrdinal": "foco=ordinal",
   "completo": "foco=no"
  }
 },
 "ficha": {
  "banda": [
   {
    "clave": "concepto",
    "nombre": "Concepto"
   },
   {
    "clave": "conceptual",
    "nombre": "Definición conceptual"
   }
  ],
  "columnas": [
   {
    "clave": "pregunta",
    "nombre": "Pregunta"
   },
   {
    "clave": "opciones",
    "nombre": "Opciones de respuesta"
   },
   {
    "clave": "tipo",
    "nombre": "Tipo"
   },
   {
    "clave": "escala",
    "nombre": "Escala"
   }
  ],
  "filas": 3,
  "momentos": {
   "vacia": "tenue=tipo escala",
   "tipo": "tenue=escala; foco=tipo",
   "escalaNominal": "foco=escala",
   "completa": "foco=no"
  }
 }
} });
