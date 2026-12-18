/* cine.js: el género de cine favorito según la edad (D21 y D22), grupos de distinto tamaño
   Lo genera fuente/datos/datos_clase6.py; no se edita a mano. Datos de ejemplo. */
window.DATOS = Object.assign(window.DATOS || {}, { cine: {
 "orden": [
  "Comedia",
  "Drama",
  "Terror",
  "Acción",
  "Animación"
 ],
 "n": {
  "18 a 24": 90,
  "25 o más": 30
 },
 "cuentas": {
  "18 a 24": [
   27,
   18,
   18,
   9,
   18
  ],
  "25 o más": [
   9,
   6,
   3,
   9,
   3
  ]
 },
 "total": [
  36,
  24,
  21,
  18,
  21
 ],
 "totalPct": [
  "30 %",
  "20 %",
  "17,5 %",
  "15 %",
  "17,5 %"
 ],
 "fila": {
  "18 a 24": [
   "30 %",
   "20 %",
   "20 %",
   "10 %",
   "20 %"
  ],
  "25 o más": [
   "30 %",
   "20 %",
   "10 %",
   "30 %",
   "10 %"
  ]
 }
} });
