/* dolor.js: el ejemplo resuelto del dolor: zonas, las tres escalas de Bragard y Decruynaere (2010) y dos personas (D5, D6, D9)
   Lo genera fuente/datos/datos_clase3.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { dolor: {
 "zonas": [
  {
   "clave": "cabeza",
   "nombre": "Cabeza",
   "vista": "frente y espalda"
  },
  {
   "clave": "espalda",
   "nombre": "Espalda",
   "vista": "espalda"
  },
  {
   "clave": "abdomen",
   "nombre": "Abdomen",
   "vista": "frente"
  },
  {
   "clave": "brazos",
   "nombre": "Brazos",
   "vista": "frente y espalda"
  },
  {
   "clave": "piernas",
   "nombre": "Piernas",
   "vista": "frente y espalda"
  }
 ],
 "zonaEjemplo": "espalda",
 "escalas": {
  "verbal": {
   "nombre": "Escala verbal simple",
   "categorias": [
    "No dolor",
    "Dolor leve",
    "Dolor moderado",
    "Dolor intenso"
   ],
   "registro": [
    "no dolor",
    "leve",
    "moderado",
    "intenso"
   ]
  },
  "numerica": {
   "nombre": "Escala numérica",
   "de": 0,
   "a": 10,
   "extremos": [
    "No dolor",
    "El peor de los dolores"
   ]
  },
  "analogica": {
   "nombre": "Escala analógica visual",
   "mm": 100,
   "unidad": "mm",
   "extremos": [
    "No dolor",
    "El peor de los dolores"
   ]
  }
 },
 "personas": [
  {
   "clave": "a",
   "tono": "principal",
   "verbal": "moderado",
   "numerica": 6,
   "analogica": 57
  },
  {
   "clave": "b",
   "tono": "secundario",
   "verbal": "leve",
   "numerica": 3,
   "analogica": 32
  }
 ],
 "diferencia": 25
} });
