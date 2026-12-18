/* transporte.js: el medio de transporte según la jornada (D24; las respuestas quedan para el docente, no en pantalla)
   Lo genera fuente/datos/datos_clase6.py; no se edita a mano. Datos de ejemplo. */
window.DATOS = Object.assign(window.DATOS || {}, { transporte: {
 "orden": [
  "MIO",
  "Moto",
  "Carro",
  "Bicicleta",
  "A pie"
 ],
 "cuentas": {
  "Diurna": [
   24,
   12,
   9,
   6,
   9
  ],
  "Nocturna": [
   10,
   14,
   10,
   2,
   4
  ]
 },
 "n": {
  "Diurna": 60,
  "Nocturna": 40
 }
} });
