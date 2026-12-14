/* vapeo.js: las dos afirmaciones del vapeo (D4), las respuestas ilustrativas de A (4, 2) y B (1, 5) y el conteo de ejemplo del curso
   Lo genera fuente/datos/datos_clase3b.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { vapeo: {
 "items": [
  {
   "clave": "relajarse",
   "nombre": "«Vapear es una forma aceptable de relajarse.»",
   "sentido": "a favor",
   "respuestas": {
    "a": 4,
    "b": 1
   }
  },
  {
   "clave": "molesta",
   "nombre": "«Me molesta que vapeen cerca de mí.»",
   "sentido": "en contra",
   "respuestas": {
    "a": 2,
    "b": 5
   }
  }
 ],
 "personas": [
  {
   "clave": "a",
   "nombre": "A",
   "tono": "principal"
  },
  {
   "clave": "b",
   "nombre": "B",
   "tono": "secundario"
  }
 ],
 "curso": {
  "item": "relajarse",
  "ejemplo": {
   "n": [
    4,
    7,
    6,
    9,
    4
   ]
  }
 }
} });
