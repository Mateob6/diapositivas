/* generado por modelo3d.py motor desde banco3d/modelos/caja-skinner/modelo.js: no se edita aquí */
/* banco3d · caja-skinner · Caja de Skinner · Mateo Belalcazar · CC BY 4.0 (17 dic 2026)
   La cámara de condicionamiento operante: base, piso de rejilla, panel de respuesta (palanca, luz, parlante y
   comedero), marco de acrílico, dispensador con tolva y tubo, y una rata blanca que olfatea, se acerca, presiona la
   palanca y come. Plan: partes.json. Convención (kit3d.js): metros, +Y arriba, frente a +Z, origen en el piso.
   Poses: reposo, olfatea, acerca, presiona, come. Valores: bolita (0 escondida → 1 en el comedero) y luz (0 a 1). */
Kit3D.modelo('caja-skinner', {
  titulo: 'Caja de Skinner', version: 1,
  /* las acciones que la clase puede poner en botones (data-botones="presionar | comer | …"); «>» encadena estados */
  acciones: {
    presionar: { texto: 'Presionar la palanca', estado: 'pose=presiona; bolita=0 > pose=acerca; bolita=1' },
    comer: { texto: 'Comer', estado: 'pose=come' },
    olfatear: { texto: 'Olfatear', estado: 'pose=olfatea; bolita=0' },
    luz: { texto: 'Encender la luz', estado: 'luz=1' },
    apagar: { texto: 'Apagar la luz', estado: 'luz=0' },
    volver: { texto: 'Volver al inicio', estado: 'pose=reposo; bolita=0; luz=0' }
  },
  /* lo que se toca en el modelo (data-tocar="si"): las partes, la acción (o dos que se alternan) y lo que se lee al pasar el puntero */
  toques: {
    palanca: { partes: ['palanca', 'soporte_palanca'], accion: 'presionar', texto: 'Presionar la palanca' },
    luz: { partes: ['luz'], alternar: ['luz', 'apagar'], texto: 'Encender o apagar la luz' },
    rata: { partes: ['pivote_rata'], accion: 'olfatear', texto: 'Olfatear' },
    comedero: { partes: ['comedero', 'bolita'], accion: 'comer', texto: 'Comer' }
  }
}, function (k, op) {
  var T = k.THREE;

  /* ═════════ medidas (m) ═════════ */
  var BASE = [0.34, 0.03, 0.28];
  var Y0 = BASE[1];                         // el piso de la caja, encima de la base
  var BARRA_R = 0.004, N_BARRAS = 12;       // la rejilla
  var PISO = Y0 + 2 * BARRA_R;              // donde pisa la rata: encima de las barras
  var ANCHO = 0.30, ALTO = 0.25;            // la caja por dentro
  var PANEL_PR = 0.012, PANEL_Z = -0.124;   // el panel de respuesta (la pared del fondo)
  var FRENTE = PANEL_Z + PANEL_PR / 2;      // la cara del panel que mira a la rata
  var POSTE = 0.008, POSTE_X = ANCHO / 2 + POSTE / 2, POSTE_Z = 0.124;
  var PAL_X = -0.06, PAL_Y = 0.10;          // la palanca
  var COM_X = 0.06;                         // el comedero, el parlante y el dispensador
  var LUZ_Y = 0.19;
  var CW = 0.05, CH = 0.03, CD = 0.035, CT = 0.004, CY = 0.045;   // el comedero (bandeja abierta)

  /* ═════════ la caja ═════════ */
  k.parte('base', k.caja(BASE[0], BASE[1], BASE[2], 0.008), 'base_2', null, [0, BASE[1] / 2, 0]);

  var barras = [], z0 = -0.105, z1 = 0.115;
  for (var i = 0; i < N_BARRAS; i++) {
    barras.push(k.mover(k.cilindro(BARRA_R, BARRA_R, ANCHO, 10), [0, Y0 + BARRA_R, z0 + i * (z1 - z0) / (N_BARRAS - 1)], [0, 0, Math.PI / 2]));
  }
  k.parte('rejilla', k.juntar(barras), 'oscuro', null);

  k.parte('panel', k.caja(ANCHO, ALTO, PANEL_PR, 0.003), 'base', null, [0, Y0 + ALTO / 2, PANEL_Z]);

  /* el marco de acrílico: cuatro postes y tres rieles arriba (sin paredes: se ve adentro) */
  var piezas = [];
  [-1, 1].forEach(function (sx) {
    [-1, 1].forEach(function (sz) { piezas.push(k.mover(k.caja(POSTE, ALTO, POSTE), [sx * POSTE_X, Y0 + ALTO / 2, sz * POSTE_Z])); });
  });
  var YR = Y0 + ALTO - POSTE / 2;
  piezas.push(k.mover(k.caja(2 * POSTE_X + POSTE, POSTE, POSTE), [0, YR, POSTE_Z]));
  [-1, 1].forEach(function (sx) { piezas.push(k.mover(k.caja(POSTE, POSTE, 2 * POSTE_Z), [sx * POSTE_X, YR, 0])); });
  k.parte('marco', k.juntar(piezas), 'base_2', null);

  /* ═════════ el panel de respuesta ═════════ */
  k.parte('soporte_palanca', k.caja(0.06, 0.028, 0.012, 0.003), 'base_2', null, [PAL_X, PAL_Y, FRENTE + 0.006]);
  var pivPal = k.pivote('pivote_palanca', null, [PAL_X, PAL_Y, FRENTE + 0.012], { eje: 'x', rango: [0, 0.4] });
  k.parte('palanca', k.origen(k.caja(0.045, 0.006, 0.045, 0.002), 'atras'), 'principal', pivPal);

  var luz = k.parte('luz', k.mover(k.cilindro(0.012, 0.012, 0.01, 24), null, [Math.PI / 2, 0, 0]), 'acento', null, [PAL_X, LUZ_Y, FRENTE + 0.005], null, { propio: true });
  k.parte('parlante', k.mover(k.cilindro(0.018, 0.018, 0.004, 28), null, [Math.PI / 2, 0, 0]), 'oscuro', null, [COM_X, LUZ_Y, FRENTE + 0.002]);

  /* el comedero: bandeja abierta contra el panel (fondo, labio del frente y dos lados) */
  var bandeja = [
    k.mover(k.caja(CW, CT, CD), [0, CT / 2, 0]),
    k.mover(k.caja(CW, CH * 0.5, CT), [0, CH * 0.25, CD / 2 - CT / 2]),
    k.mover(k.caja(CT, CH, CT * 2), [CW / 2 - CT / 2, CH / 2, -CD / 2 + CT]),              // los lados: altos solo contra el panel
    k.mover(k.caja(CT, CH, CT * 2), [-CW / 2 + CT / 2, CH / 2, -CD / 2 + CT]),
    k.mover(k.caja(CT, CH * 0.5, CD), [CW / 2 - CT / 2, CH * 0.25, 0]),                    // y bajos como el labio: la bolita se ve
    k.mover(k.caja(CT, CH * 0.5, CD), [-CW / 2 + CT / 2, CH * 0.25, 0])
  ];
  var CZ = FRENTE + CD / 2;
  k.parte('comedero', k.juntar(bandeja), 'base_2', null, [COM_X, CY, CZ]);

  /* la bolita cae del tubo al comedero: valor 0 escondida, 1 en el fondo de la bandeja (cae con aceleración) */
  var B0 = new T.Vector3(COM_X, CY + CH + 0.012, FRENTE + 0.006);
  var B1 = new T.Vector3(COM_X, CY + CT + 0.006, CZ + 0.003);
  var bolita = k.parte('bolita', k.esfera(0.006, 12), 'acento', null, [B1.x, B1.y, B1.z]);
  k.valor('bolita', function (v) { bolita.visible = v > 0.001; bolita.position.lerpVectors(B0, B1, v * v); }, 0);
  k.valor('luz', function (v) {                            // apagada: oscura; encendida: el acento, con brillo propio
    var on = k.color('acento');
    luz.material.color.copy(k.color('oscuro')).lerp(on, v);
    luz.material.emissive.copy(on);
    luz.material.emissiveIntensity = 1.6 * v;
  }, 0);

  /* ═════════ el dispensador, detrás del panel ═════════ */
  var DZ = PANEL_Z - PANEL_PR / 2 - 0.025;
  var DY0 = 0.17, DH = 0.07;
  k.parte('dispensador', k.caja(0.06, DH, 0.05, 0.006), 'base_2', null, [COM_X, DY0 + DH / 2, DZ]);
  k.parte('tolva', k.cilindro(0.028, 0.02, 0.035, 24), 'base', null, [COM_X, DY0 + DH + 0.0175, DZ]);
  k.parte('tubo', k.tubo([[COM_X, DY0 + 0.006, DZ], [COM_X, 0.13, DZ + 0.006], [COM_X, 0.10, -0.136], [COM_X, B0.y, FRENTE - 0.004]], 0.007, 24), 'base', null);

  /* ═════════ la rata (blanca, de laboratorio), mirando al panel (−Z) ═════════ */
  var RX = -0.03, RZ = 0.02;
  var CUE = [0.024, 0.022, 0.05], PANZA = 0.008;
  var CAD = [0, PANZA + 0.006, CUE[2] * 0.7];                // la cadera: atrás y abajo del cuerpo
  var rata = k.pivote('pivote_rata', null, [RX, PISO, RZ], { eje: 'y', rango: [-1.6, 1.6] });
  var cad = k.pivote('pivote_cadera', rata, CAD, { eje: 'x', rango: [0, 1.0] });
  var cuerpoC = [0, PANZA + CUE[1] - CAD[1], -CAD[2]];      // el centro del cuerpo, visto desde la cadera
  k.parte('rata_cuerpo', k.elipsoide(CUE[0], CUE[1], CUE[2], 22), 'base', cad, cuerpoC);

  /* la cabeza: una gota que termina en punta hacia −Z, colgada del cuello (arriba y adelante del cuerpo) */
  var cab = k.pivote('pivote_cabeza', cad, [0, cuerpoC[1] + 0.008, cuerpoC[2] - CUE[2] * 0.75], { eje: 'x', rango: [-0.7, 0.5] });
  var gota = k.torno([[0, 0], [0.007, 0.004], [0.012, 0.012], [0.016, 0.024], [0.017, 0.034], [0.014, 0.047], [0.007, 0.054], [0, 0.055]], 20);
  gota.rotateX(Math.PI / 2);                                 // la punta (y = 0) queda en z = 0, lo más hacia −Z
  gota.scale(1, 0.9, 1);
  k.origen(gota, 'centro');
  var CAB_C = [0, -0.004, -0.016];
  k.parte('rata_cabeza', gota, 'base', cab, CAB_C);
  var PUNTA = CAB_C[2] - 0.0275;
  k.parte('rata_nariz', k.esfera(0.005, 12), 'piel', cab, [0, CAB_C[1] - 0.001, PUNTA + 0.002]);
  k.par(function (s, lado) {
    k.parte('ojo_' + lado, k.esfera(0.0035, 10), 'oscuro', cab, [s * 0.0105, CAB_C[1] + 0.006, PUNTA + 0.016]);
    k.parte('oreja_' + lado, k.elipsoide(0.0085, 0.0095, 0.003, 14), 'piel', cab, [s * 0.010, CAB_C[1] + 0.017, CAB_C[2] + 0.012], [-0.3, 0, s * 0.2]);
  });

  /* la cola: sale de atrás del cuerpo, baja al piso y se curva hacia un lado. Cuelga de la rata, no de la cadera:
     cuando la rata se para, la cola se queda en el piso (si girara con la cadera, se hundiría) */
  var yp = -CAD[1];                                          // el piso, visto desde la cadera
  var ZC = CAD[2];                                           // la cadera, vista desde la rata
  k.parte('cola', k.tubo([[0, CAD[1] + 0.006, ZC - 0.004], [0.004, 0.012, ZC + 0.02], [0.016, 0.004, ZC + 0.038], [0.045, 0.0035, ZC + 0.046], [0.075, 0.0035, ZC + 0.034]], 0.0032, 30), 'piel', rata);

  /* las patas: las de adelante van con el cuerpo (suben al pararse); las de atrás se quedan en el piso */
  var PATA_D = [0.014, yp + 0.005, cuerpoC[2] - CUE[2] * 0.62];   // la pata delantera, vista desde la cadera
  k.par(function (s, lado) {
    k.parte('pata_delantera_' + lado, k.elipsoide(0.006, 0.005, 0.008, 10), 'piel', cad, [s * PATA_D[0], PATA_D[1], PATA_D[2]]);
    k.parte('pata_trasera_' + lado, k.elipsoide(0.009, 0.008, 0.014, 12), 'piel', rata, [s * 0.016, 0.008, CAD[2] - 0.004]);   // ancas: suben hasta la panza
  });

  /* ═════════ poses (las cuentas las hace el código) ═════════
     Para presionar y para comer, la rata se para lo justo para que sus patas delanteras queden APOYADAS: sobre la palanca
     bajada, y sobre el labio del comedero. alcanzar() busca el ángulo de la cadera y después se corre la rata en z. */
  function pataGirada(th) {                                  // la pata delantera vista desde la cadera, con la cadera girada th
    return [PATA_D[1] * Math.cos(th) - PATA_D[2] * Math.sin(th), PATA_D[1] * Math.sin(th) + PATA_D[2] * Math.cos(th)];
  }
  function apoyarPatas(yCentro, zCentro) {                   // → { parada, p }: cuánto se para y cuánto se corre (en z)
    var th = k.alcanzar(function (a) { return PISO + CAD[1] + pataGirada(a)[0]; }, yCentro, 0, 1.2);
    return { parada: th, dz: zCentro - (RZ + CAD[2] + pataGirada(th)[1]) };
  }
  var PRESION = 0.35;                                        // cuánto baja la palanca (rad)
  var zPiv = FRENTE + 0.012, dPal = 0.03;                    // la pata cae a 3 cm del eje de la palanca
  var sobrePalanca = apoyarPatas(PAL_Y + 0.003 - dPal * Math.tan(PRESION) + 0.005, zPiv + dPal);
  var LABIO = [CY + CH * 0.5, FRENTE + CD - CT / 2];         // el labio del comedero: alto y z
  var sobreLabio = apoyarPatas(LABIO[0] + 0.005, LABIO[1]);
  k.pose('olfatea', { pivote_rata: [0, 0.6, 0], pivote_cabeza: [-0.75, 0.45, 0] });   // gira y baja la cabeza al piso
  k.pose('acerca', { pivote_rata: { p: [PAL_X - RX, 0, sobrePalanca.dz + 0.035] }, pivote_cabeza: [0.15, 0, 0] });
  k.pose('presiona', { pivote_rata: { p: [PAL_X - RX, 0, sobrePalanca.dz] }, pivote_cadera: [sobrePalanca.parada, 0, 0],
    pivote_cabeza: [-0.35, 0, 0], pivote_palanca: [PRESION, 0, 0] });
  /* para comer, la cabeza baja lo justo para que la nariz llegue al fondo del comedero (probar + alcanzar) */
  var COME = { pivote_rata: { p: [COM_X - RX, 0, sobreLabio.dz] }, pivote_cadera: [sobreLabio.parada, 0, 0] };
  var narizCon = function (b) {
    return k.probar({ pivote_rata: COME.pivote_rata, pivote_cadera: COME.pivote_cadera, pivote_cabeza: [-b, 0, 0] }, function () { return k.enMundo('rata_nariz'); });
  };
  var BAJA = k.alcanzar(function (b) { return -narizCon(b).y; }, -(CY + CT + 0.008), 0, 1.3);
  k.pose('come', { pivote_rata: COME.pivote_rata, pivote_cadera: COME.pivote_cadera, pivote_cabeza: [-BAJA, 0, 0] });
  if (op.depurar) console.log('come: baja', BAJA.toFixed(3), 'nariz', narizCon(BAJA).toArray().map(function (x) { return x.toFixed(3); }), 'frente del panel', FRENTE);
});
