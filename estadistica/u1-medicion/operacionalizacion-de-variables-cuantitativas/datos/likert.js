/* likert.js: el ítem Likert de la D20: dos grupos de 100 personas con el mismo promedio, 3,0
   Lo genera fuente/datos/datos_clase4.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { likert: {
 "item": "El estrés académico afecta mi sueño",
 "opciones": [
  "1. Totalmente en desacuerdo",
  "2. En desacuerdo",
  "3. Ni de acuerdo ni en desacuerdo",
  "4. De acuerdo",
  "5. Totalmente de acuerdo"
 ],
 "a": [
  {
   "clave": "o1",
   "nombre": "1",
   "valor": 20
  },
  {
   "clave": "o2",
   "nombre": "2",
   "valor": 20
  },
  {
   "clave": "o3",
   "nombre": "3",
   "valor": 20
  },
  {
   "clave": "o4",
   "nombre": "4",
   "valor": 20
  },
  {
   "clave": "o5",
   "nombre": "5",
   "valor": 20
  }
 ],
 "b": [
  {
   "clave": "o1",
   "nombre": "1",
   "valor": 50
  },
  {
   "clave": "o2",
   "nombre": "2",
   "valor": 0
  },
  {
   "clave": "o3",
   "nombre": "3",
   "valor": 0
  },
  {
   "clave": "o4",
   "nombre": "4",
   "valor": 0
  },
  {
   "clave": "o5",
   "nombre": "5",
   "valor": 50
  }
 ],
 "paneles": "a=Grupo A | b=Grupo B",
 "tonos": "a=principal; b=secundario",
 "dominio": [
  0,
  50
 ],
 "marcas": "0 10 20 30 40 50",
 "media": {
  "a": 3.0,
  "b": 3.0
 },
 "n": 100
} });
