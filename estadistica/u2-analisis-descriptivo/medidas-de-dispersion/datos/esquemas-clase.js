/* esquemas-clase.js: los esquemas propios de la Clase 8. La recta con distancias y el histograma con la banda (atributos de
   figure.grupos), la cadena de las transformaciones (figure.cadena), la recta del CV (figure.decision; cortes de Bologna, 2011)
   y los colores. Lo genera fuente/datos/datos_web.py. */
window.DATOS = Object.assign(window.DATOS || {}, {});
window.DATOS.esquemas = Object.assign(window.DATOS.esquemas || {}, {
 "rectaDistancias": {
  "vista": "puntos",
  "densidad": "no",
  "altoFranja": 170,
  "radio": 11
 },
 "histDispersion": {
  "vista": "histograma",
  "densidad": "no"
 },
 "coloresDispersion": {
  "media": "principal",
  "dispersion": "secundario",
  "datos": "tinta"
 },
 "transformaciones": {
  "cajas": "Distancias | Varianza | Desviación estándar (DE) | Coeficiente de variación",
  "claves": "distancias varianza de cv",
  "flechas": "al cuadrado y promedio | raíz | dividir por la media",
  "ancho": 1640,
  "lineas": 3
 },
 "rectaCV": {
  "de": "0",
  "a": "40",
  "cortes": "10 20",
  "zonas": "poca dispersión | | heterogéneos",
  "tonos": "tenue | no | tenue",
  "simbolo": "CV",
  "eje": "CV (%)"
 }
});
