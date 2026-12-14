/* mascota.js: el tipo de mascota con dos preguntas: perro, gato, otro, o con «perro y gato» (D20 del pie, 13 dic)
   Lo genera fuente/datos/datos_clase3.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { mascota: {
 "a": {
  "categorias": [
   {
    "clave": "perro",
    "nombre": "Perro",
    "codigo": 1
   },
   {
    "clave": "gato",
    "nombre": "Gato",
    "codigo": 2
   },
   {
    "clave": "otro",
    "nombre": "Otro",
    "codigo": 3
   }
  ],
  "personas": [
   {
    "clave": "p1",
    "mascota": "perro"
   },
   {
    "clave": "p2",
    "mascota": "perro"
   },
   {
    "clave": "p4a",
    "mascota": "perro"
   },
   {
    "clave": "p4b",
    "mascota": "gato"
   },
   {
    "clave": "p3",
    "mascota": "gato"
   },
   {
    "clave": "p6",
    "mascota": "gato"
   },
   {
    "clave": "p5",
    "mascota": "otro"
   }
  ]
 },
 "b": {
  "categorias": [
   {
    "clave": "perro",
    "nombre": "Perro",
    "codigo": 1
   },
   {
    "clave": "gato",
    "nombre": "Gato",
    "codigo": 2
   },
   {
    "clave": "perroygato",
    "nombre": "Perro y gato",
    "codigo": 3
   },
   {
    "clave": "otros",
    "nombre": "Otros",
    "codigo": 4
   }
  ],
  "personas": [
   {
    "clave": "p1",
    "mascota": "perro"
   },
   {
    "clave": "p2",
    "mascota": "perro"
   },
   {
    "clave": "p3",
    "mascota": "gato"
   },
   {
    "clave": "p6",
    "mascota": "gato"
   },
   {
    "clave": "p4",
    "mascota": "perroygato"
   },
   {
    "clave": "p5",
    "mascota": "otros"
   }
  ]
 }
} });
