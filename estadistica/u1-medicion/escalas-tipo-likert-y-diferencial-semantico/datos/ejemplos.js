/* ejemplos.js: los tres ítems de la D3, con anclas de frecuencia, cambio y acuerdo (instrumentos de 2023)
   Lo genera fuente/datos/datos_clase3b.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { ejemplos: {
 "agotamiento": {
  "tipo": "numerica",
  "nombre": "«Siento agotamiento emocional por mi trabajo»",
  "de": 0,
  "a": 6,
  "extremos": "Nunca | Siempre",
  "ancla": "frecuencia"
 },
 "motivacion": {
  "tipo": "numerica",
  "nombre": "«En los últimos años… mi motivación por el trabajo»",
  "de": 1,
  "a": 7,
  "extremos": "Baja | Sube",
  "ancla": "cambio"
 },
 "terapia": {
  "tipo": "numerica",
  "nombre": "«La terapia en línea es tan efectiva como la presencial»",
  "de": 1,
  "a": 5,
  "extremos": "Totalmente en desacuerdo | Totalmente de acuerdo",
  "ancla": "acuerdo"
 }
} });
