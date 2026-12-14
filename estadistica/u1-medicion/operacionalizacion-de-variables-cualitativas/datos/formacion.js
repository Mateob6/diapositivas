/* formacion.js: el nivel de formación como variable ordinal, con dos juegos de códigos (D20)
   Lo genera fuente/datos/datos_clase3.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { formacion: {
 "categorias": [
  {
   "clave": "tecnico",
   "nombre": "Técnico",
   "codigo": 1
  },
  {
   "clave": "pregrado",
   "nombre": "Pregrado",
   "codigo": 2
  },
  {
   "clave": "especializacion",
   "nombre": "Especialización",
   "codigo": 3
  },
  {
   "clave": "maestria",
   "nombre": "Maestría",
   "codigo": 4
  },
  {
   "clave": "doctorado",
   "nombre": "Doctorado",
   "codigo": 5
  }
 ],
 "codigosOtros": [
  10,
  25,
  31,
  70,
  92
 ],
 "perilla": {
  "de": "iguales",
  "a": "otros",
  "nota": "las posiciones siguen a los códigos: de 1 a 5 (iguales) a 10, 25, 31, 70, 92"
 },
 "personas": [
  {
   "clave": "p1",
   "nivel": "pregrado"
  },
  {
   "clave": "p2",
   "nivel": "maestria"
  }
 ],
 "barajado": [
  "doctorado",
  "maestria",
  "pregrado",
  "especializacion",
  "tecnico"
 ]
} });
