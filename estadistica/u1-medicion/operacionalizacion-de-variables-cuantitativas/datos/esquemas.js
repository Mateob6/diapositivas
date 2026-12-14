/* esquemas.js: los cuatro esquemas de la meta: la ruta de Corbetta, el árbol de los tipos, la escalera y la recta con su cero
   Lo genera fuente/datos/datos_clase4.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { esquemas: {
 "ruta": {
  "cajas": "Concepto | Definición conceptual | Definición operacional | Variable | Valores",
  "claves": "concepto conceptual operacional variable valores",
  "ancho": 1640,
  "hueco": 80,
  "lineas": 3,
  "celular": {
   "concepto": "El uso del celular.",
   "conceptual": "La frecuencia con que una persona interactúa con su teléfono celular en un periodo.",
   "operacional": "Una pregunta, respondida con el registro de uso del propio celular: «¿Cuántas veces lo desbloqueó ayer?».",
   "variable": "Los desbloqueos de ayer.",
   "valores": "Ya no es una categoría sino una cantidad: 63 desbloqueos."
  },
  "bienestar": {
   "concepto": "El bienestar psicológico",
   "conceptual": "Autonomía, propósito en la vida y relaciones positivas",
   "operacional": "Un cuestionario",
   "variable": "El puntaje de bienestar",
   "valores": "De 0 a 100"
  },
  "reaccion": {
   "concepto": "La velocidad de respuesta",
   "conceptual": "Cuánto tarda una persona en responder a un estímulo",
   "operacional": "Presionar un botón al ver una luz",
   "variable": "El tiempo de reacción",
   "valores": "En milisegundos"
  }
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
   },
   {
    "id": "cuanti",
    "texto": "Cuantitativas",
    "ramas": [
     {
      "rotulo": "",
      "va": "intervalo"
     },
     {
      "rotulo": "",
      "va": "razon"
     }
    ]
   }
  ],
  "hojas": [
   {
    "id": "nominal",
    "texto": "Nominal"
   },
   {
    "id": "ordinal",
    "texto": "Ordinal"
   },
   {
    "id": "intervalo",
    "texto": "Intervalo"
   },
   {
    "id": "razon",
    "texto": "Razón"
   }
  ],
  "ocultosApertura": "intervalo razon",
  "momentos": {
   "apertura": "foco=cuanti",
   "crece": "entra=intervalo razon",
   "focoIntervalo": "foco=intervalo",
   "bandejaIntervalo": "foco=intervalo; bandejas=intervalo",
   "focoRazon": "foco=razon",
   "bandejaRazon": "foco=razon; bandejas=razon",
   "reglas": "foco=intervalo razon; bandejas=intervalo razon",
   "quiz": "foco=no; bandejas=nominal ordinal intervalo razon",
   "completo": "foco=no; bandejas=no"
  }
 },
 "escalera": {
  "peldanos": [
   {
    "clave": "nominal",
    "nombre": "Nominal",
    "ops": "= ≠"
   },
   {
    "clave": "ordinal",
    "nombre": "Ordinal",
    "ops": "> <"
   },
   {
    "clave": "intervalo",
    "nombre": "Intervalo",
    "ops": "+ −"
   },
   {
    "clave": "razon",
    "nombre": "Razón",
    "ops": "× ÷"
   }
  ],
  "columnas": {
   "d24": {
    "encabezados": [
     "Qué se puede decir",
     "Ejemplo"
    ],
    "nominal": [
     "Si dos casos son iguales o distintos",
     "La red social que más usa"
    ],
    "ordinal": [
     "Además, cuál es mayor o menor",
     "El nivel de formación"
    ],
    "intervalo": [
     "Además, cuánto más",
     "El año, el CI, un puntaje Likert"
    ],
    "razon": [
     "Además, cuántas veces más",
     "El tiempo de reacción, las sesiones de terapia"
    ]
   },
   "d27": {
    "encabezados": [
     "Qué la define",
     "Qué se puede decir",
     "Ejemplo"
    ],
    "nominal": [
     "Categorías sin orden",
     "Iguales o distintos",
     "El diagnóstico"
    ],
    "ordinal": [
     "Categorías con orden",
     "Mayor o menor",
     "El nivel de formación"
    ],
    "intervalo": [
     "Distancias iguales; el cero lo fija una regla",
     "Cuánto más",
     "El CI, el puntaje de una escala Likert"
    ],
    "razon": [
     "Distancias iguales; el cero es ausencia",
     "Cuántas veces más",
     "El tiempo de reacción, las sesiones"
    ]
   }
  },
  "momentos": {
   "debut": "entra=nominal ordinal intervalo razon; foco=intervalo razon",
   "completa": "foco=no",
   "d24": "columnas=DATOS.esquemas.escalera.columnas.d24",
   "d27": "columnas=DATOS.esquemas.escalera.columnas.d27; foco=intervalo razon"
  }
 },
 "cero": {
  "ancho": 1400,
  "letra": 28,
  "tonos": "principal | secundario | tinta",
  "rotuloDiferencia": "{d} {unidad}",
  "rotuloVeces": "× {r}",
  "candado": true
 }
} });
