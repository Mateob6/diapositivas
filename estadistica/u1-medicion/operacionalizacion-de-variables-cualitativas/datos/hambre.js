/* hambre.js: el grado de hambre, tipo Likert de 1 a 5, con otro juego de códigos de 0 a 6 (D24 del pie, 13 dic)
   Lo genera fuente/datos/datos_clase3.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { hambre: {
 "categorias": [
  {
   "clave": "nada",
   "nombre": "Nada",
   "codigo": 1
  },
  {
   "clave": "poca",
   "nombre": "Poca",
   "codigo": 2
  },
  {
   "clave": "algo",
   "nombre": "Algo",
   "codigo": 3
  },
  {
   "clave": "bastante",
   "nombre": "Bastante",
   "codigo": 4
  },
  {
   "clave": "mucha",
   "nombre": "Mucha",
   "codigo": 5
  }
 ],
 "codigosOtros": [
  0,
  1,
  2,
  4,
  6
 ],
 "personas": [
  {
   "clave": "p1",
   "hambre": "poca"
  },
  {
   "clave": "p2",
   "hambre": "bastante"
  }
 ]
} });
