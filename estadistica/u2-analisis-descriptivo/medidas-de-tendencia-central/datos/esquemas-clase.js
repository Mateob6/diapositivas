/* esquemas-clase.js: los esquemas de la meta propios de la Clase 7 (la recta del centro y el histograma con la media y
   la mediana), con atributos de figure.grupos, y los colores de las tres medidas. Lo genera fuente/datos/datos_web.py. */
window.DATOS = Object.assign(window.DATOS || {}, {});
window.DATOS.esquemas = Object.assign(window.DATOS.esquemas || {}, {
 "rectaCentro": {
  "vista": "puntos",
  "densidad": "no",
  "altoFranja": 150,
  "radio": 11
 },
 "histCentro": {
  "vista": "histograma",
  "densidad": "no"
 },
 "coloresCentro": {
  "media": "principal",
  "mediana": "secundario",
  "moda": "tinta",
  "datos": "tinta"
 }
});
