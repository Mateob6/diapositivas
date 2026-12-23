/* generado por modelo3d.py motor desde banco3d/modelos/persona-base/modelo.js: no se edita aquí */
/* banco3d · persona-base · Persona base · Mateo Belalcazar · CC BY 4.0 (17 dic 2026)
   Una persona de maqueta (como un muñeco de vinilo), paramétrica. Opciones:
     edad        'nino' | 'joven' | 'adulto' | 'mayor'      (altura y proporción de cabezas; el mayor va un poco encorvado)
     complexion  'delgada' | 'media' | 'robusta'           (el ancho de torso, cadera y piernas)
     torso       rol de la camiseta (secundario)            piernas  rol del pantalón (base_2)
     pelo        'corto' | 'largo' | 'calvo'                (el mayor, en gris)
   Plan: partes.json. Convención (kit3d.js): metros, +Y arriba, la persona mira a +Z, su izquierda es +X.
   Todo se mide desde la altura H y la proporción de cabezas: nada de coordenadas sueltas. */
Kit3D.modelo('persona-base', {
  titulo: 'Persona base', version: 1,
  op: { edad: 'adulto', complexion: 'media', torso: 'secundario', piernas: 'base_2', pelo: 'corto' },
  apoyo: { partes: ['pie_izq', 'pie_der'], pivote: 'pivote_cuerpo' },     // los pies nunca se hunden; al caminar, pisan
  acciones: {
    saludar: { texto: 'Saludar', estado: 'ciclo=saludando; vueltas=2' },
    caminar: { texto: 'Caminar', estado: 'ciclo=caminar; vueltas=3' },
    aplaudir: { texto: 'Aplaudir', estado: 'ciclo=aplaudiendo; vueltas=3' },
    leer: { texto: 'Leer', estado: 'pose=leer; libro=1' },
    senalar: { texto: 'Señalar', estado: 'pose=senalar; libro=0' },
    sentarse: { texto: 'Sentarse', estado: 'pose=sentada; libro=0' },
    pararse: { texto: 'Pararse', estado: 'pose=reposo; libro=0' }
  },
  /* las opciones que la clase puede cambiar en vivo (data-opciones="edad | complexion | torso | pelo") */
  opcionesUI: {
    edad: { texto: 'Edad', valores: { nino: 'Niño', joven: 'Joven', adulto: 'Adulto', mayor: 'Mayor' } },
    complexion: { texto: 'Complexión', valores: { delgada: 'Delgada', media: 'Media', robusta: 'Robusta' } },
    torso: { texto: 'Camiseta', valores: { secundario: 'Color 1', principal: 'Color 2', base_2: 'Neutra' } },
    pelo: { texto: 'Pelo', valores: { corto: 'Corto', largo: 'Largo', calvo: 'Sin pelo' } }
  },
  /* lo que se toca en el cuerpo (data-tocar="si") */
  toques: {
    brazo_der: { partes: ['hombro_der'], accion: 'saludar', texto: 'Saludar' },
    brazo_izq: { partes: ['hombro_izq'], accion: 'aplaudir', texto: 'Aplaudir' },
    piernas: { partes: ['cadera_izq', 'cadera_der'], accion: 'caminar', texto: 'Caminar' },
    torso: { partes: ['torso', 'cadera'], alternar: ['sentarse', 'pararse'], texto: 'Sentarse o pararse' },
    cabeza: { partes: ['pivote_cuello'], accion: 'leer', texto: 'Leer' }
  }
}, function (k, op) {
  var T = k.THREE;

  /* ═════════ proporciones por edad (H: altura en m; n: cabezas; L: piernas, fracción de H) ═════════ */
  var EDADES = {
    nino:   { H: 1.20, n: 5.6, L: 0.47, hombros: 0.24, encorvado: 0 },
    joven:  { H: 1.62, n: 7.0, L: 0.52, hombros: 0.22, encorvado: 0 },
    adulto: { H: 1.74, n: 7.5, L: 0.53, hombros: 0.22, encorvado: 0 },
    mayor:  { H: 1.64, n: 7.2, L: 0.52, hombros: 0.215, encorvado: 0.14 }
  };
  var E = EDADES[op.edad] || EDADES.adulto;
  var C = { delgada: 0.88, media: 1, robusta: 1.2 }[op.complexion] || 1;
  var H = E.H;
  var CAB = H / E.n;                         // la cabeza, de la barbilla a la coronilla
  var PIE_ALTO = 0.045 * H;
  var LEG = E.L * H;                         // del piso a la articulación de la cadera
  var MUSLO = (LEG - PIE_ALTO) / 2, PIERNA = MUSLO;
  var PELVIS = 0.07 * H, CINTURA = PELVIS * 0.8;
  var CUELLO = 0.035 * H;
  var TORSO = H - LEG - CINTURA - CUELLO - CAB;   // de la cintura a la base del cuello
  var TW = E.hombros * H * C, RT = TW / 2, TD = 0.13 * H * C;
  var R_BRAZO = 0.032 * H, R_ANTE = 0.027 * H, BRAZO = 0.18 * H, ANTE = 0.15 * H;
  var R_MUSLO = 0.05 * H * C, R_PIERNA = 0.04 * H * C;
  var ROPA = op.torso || 'secundario', PANT = op.piernas || 'base_2';
  var SOLAPA = 0.6;                          // cuánto entra cada cápsula en la articulación (en radios)

  /* una extremidad: cápsula colgada de su articulación (la parte de arriba entra un poco más arriba del pivote) */
  function extremidad(r, largo) { var g = k.origen(k.capsula(r, largo + r * SOLAPA * 2, 14), 'arriba'); g.translate(0, r * SOLAPA, 0); return g; }

  /* ═════════ el cuerpo: pelvis, cintura y torso ═════════ */
  var cuerpo = k.pivote('pivote_cuerpo', null, [0, LEG, 0]);
  k.parte('cadera', k.caja(0.19 * H * C, PELVIS, 0.12 * H * C, 0.03 * H), PANT, cuerpo, [0, PELVIS / 2 - 0.012 * H, 0]);
  var cintura = k.pivote('pivote_cintura', cuerpo, [0, CINTURA, 0], { eje: 'x', rango: [-0.3, 0.6], rot: [E.encorvado, 0, 0] });
  var torso = k.capsula(RT, TORSO + RT * 0.35, 24);
  torso.scale(1, 1, TD / TW);
  k.origen(torso, 'abajo');
  k.parte('torso', torso, ROPA, cintura, [0, -0.02 * H, 0]);

  /* ═════════ cuello y cabeza ═════════ */
  var cuello = k.pivote('pivote_cuello', cintura, [0, TORSO - 0.01 * H, 0], { eje: 'x', rango: [-0.5, 0.6] });
  k.parte('cuello', k.origen(k.cilindro(0.028 * H, 0.03 * H, CUELLO + 0.03 * H, 16), 'abajo'), 'piel', cuello, [0, -0.02 * H, 0]);
  var CY = CUELLO + CAB / 2 - 0.004 * H;                    // el centro de la cabeza, sobre el cuello
  var RX = CAB * 0.39, RY = CAB * 0.5, RZ = CAB * 0.44;
  k.parte('cabeza', k.elipsoide(RX, RY, RZ, 24), 'piel', cuello, [0, CY, 0.006 * H]);
  k.parte('nariz', k.esfera(CAB * 0.075, 12), 'piel', cuello, [0, CY - CAB * 0.07, 0.006 * H + RZ * 0.97]);
  k.par(function (s, lado) {
    k.parte('ojo_' + lado, k.esfera(CAB * 0.06, 12), 'oscuro', cuello, [s * RX * 0.42, CY + CAB * 0.04, 0.006 * H + RZ * 0.86]);   // a la vista: el pelo empieza más arriba
  });
  var gris = op.edad === 'mayor';
  if (op.pelo !== 'calvo') {
    /* el casquete: la mitad de arriba de una esfera un poco mayor que la cabeza, corrida hacia atrás */
    var casco = new T.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * (op.pelo === 'largo' ? 0.5 : 0.4));   // el borde, por encima de los ojos
    casco.scale(RX * 1.08, RY * 1.06, RZ * 1.1);
    var piezasPelo = [casco];
    if (op.pelo === 'largo') piezasPelo.push(k.mover(k.capsula(RX * 0.95, CAB * 0.85, 14), [0, -CAB * 0.12, -RZ * 0.55]));
    var pelo = k.juntar(piezasPelo);
    k.parte('pelo', pelo, gris ? 'base_2' : 'oscuro', cuello, [0, CY + CAB * 0.05, 0.006 * H - RZ * 0.08]);
  }

  /* ═════════ brazos (izquierda = +X) ═════════ */
  var HX = RT + R_BRAZO * 0.55, HY = TORSO - RT * 0.75;
  var manos = {};
  k.par(function (s, lado) {
    var hombro = k.pivote('hombro_' + lado, cintura, [s * HX, HY, 0], { eje: 'x', rango: [-3.2, 1.0], rot: [0, 0, s * 0.07] });
    k.parte('brazo_' + lado, extremidad(R_BRAZO, BRAZO), ROPA, hombro);
    var codo = k.pivote('codo_' + lado, hombro, [0, -BRAZO, 0], { eje: 'x', rango: [-2.4, 0.1] });
    k.parte('antebrazo_' + lado, extremidad(R_ANTE, ANTE), 'piel', codo);
    manos[lado] = k.parte('mano_' + lado, k.elipsoide(0.026 * H, 0.04 * H, 0.03 * H, 14), 'piel', codo, [0, -ANTE - 0.025 * H, 0]);
  });

  /* el libro (abierto, en la mano derecha): aparece con el valor libro */
  var tapa = function (s) { return k.mover(k.caja(0.075 * H, 0.004 * H, 0.1 * H), [s * 0.037 * H, 0, 0], [0, 0, s * 0.18]); };
  var libro = k.parte('libro', k.juntar([tapa(1), tapa(-1)]), 'principal', 'codo_der', [0.05 * H, -ANTE - 0.035 * H, 0.03 * H], [0.35, 0, 0]);   // hacia el centro: entre las dos manos al leer
  k.valor('libro', function (v) { libro.visible = v > 0.5; }, 0);

  /* ═════════ piernas ═════════ */
  var CX = 0.19 * H * C * 0.27;
  k.par(function (s, lado) {
    var cad = k.pivote('cadera_' + lado, cuerpo, [s * CX, 0, 0], { eje: 'x', rango: [-1.7, 0.8] });
    k.parte('muslo_' + lado, extremidad(R_MUSLO, MUSLO), PANT, cad);
    var rod = k.pivote('rodilla_' + lado, cad, [0, -MUSLO, 0], { eje: 'x', rango: [0, 1.7] });
    k.parte('pierna_' + lado, extremidad(R_PIERNA, PIERNA), PANT, rod);
    var zapato = k.origen(k.caja(0.06 * H * C, PIE_ALTO, 0.15 * H, 0.015 * H), 'arriba');
    k.parte('pie_' + lado, zapato, 'oscuro', rod, [0, -PIERNA, 0.035 * H]);
  });

  /* ═════════ poses (ángulos en radianes, sobre el reposo; las cuentas del piso las hace el código) ═════════ */
  /* bajar el cuerpo lo justo para que el pie más bajo quede en el piso, con una pose de prueba (probar + alcanzar) */
  var piesMin = function () {
    var a = new T.Box3().setFromObject(k.obtener('pie_izq')), b = new T.Box3().setFromObject(k.obtener('pie_der'));
    return Math.min(a.min.y, b.min.y);
  };
  function alPisoCon(cambios) {
    var baja = k.alcanzar(function (d) {
      var c = Object.assign({}, cambios); c.pivote_cuerpo = { p: [0, -d, 0] };
      return -k.probar(c, piesMin);
    }, 0, -0.3 * H, 0.8 * H);
    var r = Object.assign({}, cambios);
    r.pivote_cuerpo = { p: [0, -baja, (cambios.pivote_cuerpo && cambios.pivote_cuerpo.p) ? cambios.pivote_cuerpo.p[2] : 0] };
    return r;
  }

  k.pose('saludar', { hombro_der: [0, 0, -2.55], codo_der: [0, 0, -0.55], pivote_cuello: [0, -0.15, 0.08] });
  k.pose('saludo_b', { hombro_der: [0, 0, -2.75], codo_der: [0, 0, 0.15], pivote_cuello: [0, -0.15, 0.08] });
  k.pose('aplaudir', { hombro_izq: [-1.15, 0, -0.28], hombro_der: [-1.15, 0, 0.28], codo_izq: [-0.75, 0, 0], codo_der: [-0.75, 0, 0] });
  k.pose('aplauso_b', { hombro_izq: [-1.15, 0, -0.42], hombro_der: [-1.15, 0, 0.42], codo_izq: [-0.75, 0, -0.15], codo_der: [-0.75, 0, 0.15] });
  k.pose('leer', { hombro_izq: [-0.45, 0, -0.32], hombro_der: [-0.45, 0, 0.32], codo_izq: [-1.45, 0, 0], codo_der: [-1.45, 0, 0], pivote_cuello: [0.42, 0, 0] });
  k.pose('senalar', { hombro_der: [-1.45, 0.25, 0.1], codo_der: [-0.12, 0, 0], pivote_cuello: [0.05, -0.2, 0] });
  /* sentada: muslos horizontales y piernas verticales; el cuerpo baja hasta que los pies tocan el piso (en una silla) */
  k.pose('sentada', alPisoCon({ cadera_izq: [-1.55, 0, 0], cadera_der: [-1.55, 0, 0], rodilla_izq: [1.55, 0, 0], rodilla_der: [1.55, 0, 0],
    hombro_izq: [-0.35, 0, 0], hombro_der: [-0.35, 0, 0], codo_izq: [-0.9, 0, 0], codo_der: [-0.9, 0, 0] }));
  /* caminar: dos pasos; la pierna de adelante estirada, la de atrás con la rodilla doblada, los brazos al revés */
  var PASO = 0.38, BRAZOS = 0.32;
  k.pose('paso_a', alPisoCon({ cadera_izq: [-PASO, 0, 0], cadera_der: [PASO * 0.85, 0, 0], rodilla_der: [0.35, 0, 0], rodilla_izq: [0.05, 0, 0],
    hombro_izq: [BRAZOS, 0, 0], hombro_der: [-BRAZOS, 0, 0], codo_izq: [-0.15, 0, 0], codo_der: [-0.35, 0, 0] }));
  k.pose('paso_b', alPisoCon({ cadera_der: [-PASO, 0, 0], cadera_izq: [PASO * 0.85, 0, 0], rodilla_izq: [0.35, 0, 0], rodilla_der: [0.05, 0, 0],
    hombro_der: [BRAZOS, 0, 0], hombro_izq: [-BRAZOS, 0, 0], codo_der: [-0.15, 0, 0], codo_izq: [-0.35, 0, 0] }));
  /* las de en medio: la pierna de apoyo vertical y la otra pasando con la rodilla doblada (el cuerpo, más alto) */
  k.pose('medio_ab', alPisoCon({ cadera_izq: [0.02, 0, 0], cadera_der: [-0.2, 0, 0], rodilla_der: [0.75, 0, 0], codo_izq: [-0.25, 0, 0], codo_der: [-0.25, 0, 0] }));
  k.pose('medio_ba', alPisoCon({ cadera_der: [0.02, 0, 0], cadera_izq: [-0.2, 0, 0], rodilla_izq: [0.75, 0, 0], codo_izq: [-0.25, 0, 0], codo_der: [-0.25, 0, 0] }));
  k.ciclo('caminar', ['paso_a', 'medio_ab', 'paso_b', 'medio_ba']);
  k.ciclo('aplaudiendo', ['aplaudir', 'aplauso_b']);
  k.ciclo('saludando', ['saludar', 'saludo_b']);
});
