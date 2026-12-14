/* redes.js: la red social que más usa, con sus códigos, y diez personas de la muestra simulada (D15 y D17)
   Lo genera fuente/datos/datos_clase3.py; no se edita a mano. */
window.DATOS = Object.assign(window.DATOS || {}, { redes: {
 "categorias": [
  {
   "clave": "instagram",
   "nombre": "Instagram",
   "codigo": 1
  },
  {
   "clave": "tiktok",
   "nombre": "TikTok",
   "codigo": 2
  },
  {
   "clave": "whatsapp",
   "nombre": "WhatsApp",
   "codigo": 3
  },
  {
   "clave": "youtube",
   "nombre": "YouTube",
   "codigo": 4
  },
  {
   "clave": "otra",
   "nombre": "Otra",
   "codigo": 5
  },
  {
   "clave": "nouso",
   "nombre": "No uso",
   "codigo": 6
  }
 ],
 "personas": [
  {
   "id": 1,
   "red": "otra"
  },
  {
   "id": 2,
   "red": "instagram"
  },
  {
   "id": 3,
   "red": "instagram"
  },
  {
   "id": 4,
   "red": "tiktok"
  },
  {
   "id": 5,
   "red": "instagram"
  },
  {
   "id": 7,
   "red": "whatsapp"
  },
  {
   "id": 8,
   "red": "nouso"
  },
  {
   "id": 9,
   "red": "whatsapp"
  },
  {
   "id": 11,
   "red": "tiktok"
  },
  {
   "id": 22,
   "red": "youtube"
  }
 ],
 "barajado": [
  "whatsapp",
  "nouso",
  "youtube",
  "otra",
  "instagram",
  "tiktok"
 ],
 "codigosNuevos": {
  "instagram": 5,
  "tiktok": 6,
  "whatsapp": 1,
  "youtube": 2,
  "otra": 3,
  "nouso": 4
 },
 "d17": {
  "antes": [
   "instagram",
   "tiktok",
   "whatsapp"
  ],
  "despues": [
   "instagram",
   "tiktok",
   "whatsapp",
   "otra",
   "nouso"
  ],
  "reubicar": {
   "youtube": "otra"
  }
 },
 "fuente": "Diez personas de la muestra simulada de 40 (DATOS.resultados, semilla 2027)"
} });
