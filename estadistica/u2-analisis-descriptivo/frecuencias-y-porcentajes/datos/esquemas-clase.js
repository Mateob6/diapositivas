/* esquemas-clase.js: los esquemas de la meta propios de la Clase 6 (la tabla que gana columnas y la barra del todo).
   Se suman al árbol de la unidad en DATOS.esquemas. Lo genera fuente/datos/datos_clase6.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, {});
window.DATOS.esquemas = Object.assign(window.DATOS.esquemas || {}, {
 "tablaFrecuencias": {
  "columnas": [
   {
    "clave": "categoria",
    "nombre": "Categoría"
   },
   {
    "clave": "f",
    "nombre": "<i>f</i>"
   },
   {
    "clave": "fr",
    "nombre": "<i>f</i> / N"
   },
   {
    "clave": "pct",
    "nombre": "%"
   }
  ],
  "anchos": "40 20 20 20",
  "letra": 28,
  "momentos": {
   "soloF": "sale=fr pct",
   "conFr": "entra=fr",
   "conPct": "entra=pct"
  }
 },
 "barraTodo": {
  "grosor": 64,
  "ancho": 1100,
  "rejilla": "no",
  "escalas": {
   "proporcion": {
    "dominio": "0 1",
    "marcas": "0 0,25 0,5 0,75 1",
    "decimales": 2
   },
   "porcentaje": {
    "dominio": "0 100",
    "marcas": "0 25 50 75 100",
    "unidad": " %"
   }
  }
 }
});
