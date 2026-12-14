/* medidas.js: los casos de la recta de medida (GAP A): hermanos, nota, calificaciones, año, CI, bienestar, dinero, tiempo de reacción y las seis reglas de la D8
   Lo genera fuente/datos/datos_clase4.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { medidas: {
 "hermanos": {
  "tipo": "discreta",
  "de": 0,
  "a": 5,
  "salto": 1,
  "marca": {
   "clave": "h",
   "tono": "principal"
  },
  "tutorial": [
   0,
   1,
   2,
   3
  ],
  "negar": 2.5
 },
 "nota": {
  "tipo": "continua",
  "de": 0,
  "a": 5,
  "decimales": 3,
  "marca": {
   "clave": "n",
   "tono": "principal"
  },
  "tutorial": [
   4.0,
   4.5,
   3.8,
   4.25
  ],
  "acercar": [
   {
    "dominio": [
     4,
     5
    ],
    "valor": 4.15
   },
   {
    "dominio": [
     4.1,
     4.2
    ],
    "valor": 4.152
   }
  ],
  "final": 4.152
 },
 "calificaciones": {
  "reglas": [
   {
    "clave": "r05",
    "rotulo": "De 0 a 5",
    "de": 0,
    "a": 5,
    "decimales": 1
   },
   {
    "clave": "r15",
    "rotulo": "De 1 a 5",
    "de": 1,
    "a": 5,
    "decimales": 1
   },
   {
    "clave": "r110",
    "rotulo": "De 1 a 10",
    "de": 1,
    "a": 10,
    "decimales": 1
   },
   {
    "clave": "r0100",
    "rotulo": "De 0 a 100",
    "de": 0,
    "a": 100,
    "decimales": 0
   },
   {
    "clave": "r10100",
    "rotulo": "De 10 a 100",
    "de": 10,
    "a": 100,
    "decimales": 0
   },
   {
    "clave": "rletras",
    "rotulo": "Con letras",
    "de": 1,
    "a": 5,
    "decimales": 0,
    "letras": "D I A S E"
   }
  ],
  "desempeno": {
   "entrada": 0.5,
   "tutorial": [
    0.8,
    0.0
   ],
   "tono": "principal"
  },
  "lecturas": {
   "0.5": {
    "r05": 2.5,
    "r15": 3.0,
    "r110": 5.5,
    "r0100": 50.0,
    "r10100": 55.0,
    "rletras": 3.0
   },
   "0.8": {
    "r05": 4.0,
    "r15": 4.2,
    "r110": 8.2,
    "r0100": 80.0,
    "r10100": 82.0,
    "rletras": 4.0
   },
   "0.0": {
    "r05": 0.0,
    "r15": 1.0,
    "r110": 1.0,
    "r0100": 0.0,
    "r10100": 10.0,
    "rletras": 1.0
   }
  },
  "pisos": {
   "r05": 0,
   "r15": 1,
   "r110": 1,
   "r0100": 0,
   "r10100": 10,
   "rletras": 1
  },
  "estudiantes": [
   {
    "clave": "e1",
    "rotulo": "1",
    "regla": "r05",
    "valor": 4.0,
    "tono": "principal",
    "posicion": 0.8
   },
   {
    "clave": "e2",
    "rotulo": "2",
    "regla": "r15",
    "valor": 4.0,
    "tono": "secundario",
    "posicion": 0.75
   },
   {
    "clave": "e3",
    "rotulo": "3",
    "regla": "r05",
    "valor": 0,
    "tono": "tinta",
    "posicion": 0.0
   }
  ],
  "casos": [
   {
    "clave": "u05",
    "regla": "r05",
    "valor": 1,
    "tono": "principal"
   },
   {
    "clave": "u15",
    "regla": "r15",
    "valor": 1,
    "tono": "secundario"
   },
   {
    "clave": "u110",
    "regla": "r110",
    "valor": 1,
    "tono": "tinta"
   },
   {
    "clave": "u0100",
    "regla": "r0100",
    "valor": 1,
    "tono": "tinta"
   },
   {
    "clave": "e1",
    "rotulo": "1",
    "regla": "r05",
    "valor": 4.0,
    "tono": "principal",
    "posicion": 0.8
   },
   {
    "clave": "e2",
    "rotulo": "2",
    "regla": "r15",
    "valor": 4.0,
    "tono": "secundario",
    "posicion": 0.75
   },
   {
    "clave": "e3",
    "rotulo": "3",
    "regla": "r05",
    "valor": 0,
    "tono": "tinta",
    "posicion": 0.0
   }
  ],
  "ejeValores": [
   0,
   12
  ]
 },
 "anio": {
  "de": -500,
  "a": 2100,
  "marcasCada": 500,
  "unidad": "años",
  "cero": 0,
  "ceroDe": -1000,
  "ceroA": 900,
  "demoCero": [
   300,
   0
  ],
  "ceroPaso": 500,
  "casos": [
   {
    "clave": "a",
    "valor": 1000,
    "tono": "principal"
   },
   {
    "clave": "b",
    "valor": 2000,
    "tono": "secundario"
   }
  ],
  "veces": {
   "0": 2,
   "500": 3
  }
 },
 "ci": {
  "de": -40,
  "a": 160,
  "marcasCada": 20,
  "unidad": "puntos",
  "cero": 0,
  "ceroDe": -40,
  "ceroA": 50,
  "ceroPaso": 20,
  "casos": [
   {
    "clave": "a",
    "valor": 60,
    "tono": "principal"
   },
   {
    "clave": "b",
    "valor": 120,
    "tono": "secundario"
   }
  ],
  "veces": {
   "0": 2,
   "20": 2.5
  }
 },
 "bienestar": {
  "de": 0,
  "a": 100,
  "piso": 0,
  "techo": 100,
  "bajoPiso": 30,
  "marcasCada": 10,
  "personas": [
   {
    "clave": "p15",
    "valor": 15,
    "tono": "principal"
   },
   {
    "clave": "p40",
    "valor": 40,
    "tono": "tinta"
   },
   {
    "clave": "p80",
    "valor": 80,
    "tono": "tinta"
   }
  ],
  "tonosPaso4": {
   "p15": "tinta",
   "p40": "principal",
   "p80": "secundario"
  },
  "vecesDesdeElPiso": 2,
  "negar": true
 },
 "dinero": {
  "de": 0,
  "a": 400,
  "marcasCada": 50,
  "unidad": "mil pesos",
  "cero": "fijo",
  "casos": [
   {
    "clave": "a",
    "valor": 100,
    "tono": "principal"
   },
   {
    "clave": "b",
    "valor": 300,
    "tono": "secundario"
   }
  ],
  "arrastrar": "b",
  "veces": 3
 },
 "reaccion": {
  "de": 0,
  "a": 700,
  "marcasCada": 100,
  "unidad": "ms",
  "cero": "fijo",
  "casos": [
   {
    "clave": "a",
    "valor": 200,
    "tono": "principal"
   },
   {
    "clave": "b",
    "valor": 300,
    "tono": "secundario"
   },
   {
    "clave": "c",
    "valor": 600,
    "tono": "tinta"
   }
  ],
  "veces": [
   {
    "de": "a",
    "hasta": "c",
    "r": 3
   },
   {
    "de": "b",
    "hasta": "c",
    "r": 2
   }
  ],
  "prueba": {
   "esperaMin": 1500,
   "esperaMax": 4000,
   "referencia": 200
  }
 },
 "sesiones": {
  "tipo": "discreta",
  "de": 0,
  "a": 6,
  "salto": 1,
  "unidad": "sesiones",
  "cero": "fijo",
  "casos": [
   {
    "clave": "a",
    "valor": 2,
    "tono": "principal"
   },
   {
    "clave": "b",
    "valor": 4,
    "tono": "secundario"
   }
  ]
 },
 "aciertos": {
  "tipo": "discreta",
  "de": 0,
  "a": 10,
  "salto": 1,
  "unidad": "aciertos",
  "cero": "fijo",
  "casos": [
   {
    "clave": "x",
    "valor": 6,
    "tono": "principal"
   }
  ],
  "ejemplo": true
 },
 "edad": {
  "tipo": "continua",
  "de": 0,
  "a": 80,
  "marcasCada": 10,
  "decimales": 0,
  "unidad": "años",
  "ejemplo": true,
  "personas": [
   19,
   22,
   27,
   34,
   41,
   45,
   58,
   63
  ],
  "rangos": [
   {
    "de": 18,
    "a": 30,
    "rotulo": "18 a 29"
   },
   {
    "de": 30,
    "a": 50,
    "rotulo": "30 a 49"
   },
   {
    "de": 50,
    "a": 80,
    "rotulo": "50 o más"
   }
  ],
  "cuentas": [
   3,
   3,
   2
  ]
 },
 "d8": {
  "sueno": {
   "tipo": "continua",
   "de": 0,
   "a": 12,
   "marcasCada": 2,
   "decimales": 1,
   "unidad": "h",
   "marca": {
    "clave": "v",
    "valor": 6.5,
    "tono": "principal"
   }
  },
  "reaccion": {
   "tipo": "continua",
   "de": 0,
   "a": 600,
   "marcasCada": 100,
   "decimales": 0,
   "unidad": "ms",
   "marca": {
    "clave": "v",
    "valor": 315.0,
    "tono": "principal"
   }
  },
  "cortisol": {
   "tipo": "continua",
   "de": 0,
   "a": 30,
   "marcasCada": 5,
   "decimales": 1,
   "unidad": "nmol/L",
   "marca": {
    "clave": "v",
    "valor": 12.4,
    "tono": "principal"
   }
  },
  "dolor": {
   "tipo": "continua",
   "de": 0,
   "a": 100,
   "marcasCada": 10,
   "decimales": 0,
   "unidad": "mm",
   "marca": {
    "clave": "v",
    "valor": 57.0,
    "tono": "principal"
   }
  },
  "peso": {
   "tipo": "continua",
   "de": 0,
   "a": 120,
   "marcasCada": 20,
   "decimales": 1,
   "unidad": "kg",
   "marca": {
    "clave": "v",
    "valor": 68.5,
    "tono": "principal"
   }
  },
  "ci": {
   "tipo": "continua",
   "de": 40,
   "a": 160,
   "marcasCada": 20,
   "decimales": 0,
   "unidad": "puntos",
   "marca": {
    "clave": "v",
    "valor": 108.0,
    "tono": "principal"
   }
  }
 }
} });
