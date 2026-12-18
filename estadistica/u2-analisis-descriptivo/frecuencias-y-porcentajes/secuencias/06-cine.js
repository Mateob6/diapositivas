/* 06-cine.js: datos derivados de DATOS.cine y lógica de momentos/pasos para D21 a D25 (06-cine). */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;

  /* ---------- Datos estructurados para las piezas del motor (desde DATOS.cine) ---------- */
  const C = (window.DATOS && window.DATOS.cine) || {
    orden: ['Comedia', 'Drama', 'Terror', 'Acción', 'Animación'],
    n: { '18 a 24': 90, '25 o más': 30 },
    cuentas: { '18 a 24': [27, 18, 18, 9, 18], '25 o más': [9, 6, 3, 9, 3] },
    total: [36, 24, 21, 18, 21],
    totalPct: ['30 %', '20 %', '17,5 %', '15 %', '17,5 %'],
    fila: {
      '18 a 24': ['30 %', '20 %', '20 %', '10 %', '20 %'],
      '25 o más': ['30 %', '20 %', '10 %', '30 %', '10 %']
    }
  };

  const CLAVES = ['comedia', 'drama', 'terror', 'accion', 'animacion'];
  const pctNum = s => parseFloat(String(s).replace('%', '').trim().replace(',', '.')) || 0;

  const uniInicial = {};
  const uniPct = {};
  const barrasUni = [];
  const barrasJovenes = [];
  const barrasMayores = [];

  C.orden.forEach((nombre, i) => {
    const k = CLAVES[i];
    uniInicial[k] = { categoria: nombre, f: String(C.total[i]) };
    uniPct[k] = { pct: C.totalPct[i] };
    barrasUni.push({ clave: k, nombre, valor: pctNum(C.totalPct[i]) });
    barrasJovenes.push({ clave: k, nombre, valor: C.cuentas['18 a 24'][i] });
    barrasMayores.push({ clave: k, nombre, valor: C.cuentas['25 o más'][i] });
  });

  /* Esquemas de figure.parrafo para las tres variantes de D21 y D22, y el resumen de D23 */
  const parrafoD21 = {
    directa: {
      frases: [{ clave: 'u', texto: '{n1} personas prefirieron la {c1}, seguida del {c2}, con {n2}.' }],
      llenar: { n1: String(C.total[0]), c1: 'comedia', c2: 'drama', n2: String(C.total[1]) }
    },
    citada: {
      frases: [{ clave: 'u', texto: 'El género favorito fue la {c1} (<i>n</i> = {n1}), seguido del {c2} (<i>n</i> = {n2}).' }],
      llenar: { c1: 'comedia', n1: String(C.total[0]), c2: 'drama', n2: String(C.total[1]) }
    },
    lasDos: {
      frases: [{ clave: 'u', texto: '{n1} personas ({p1}) prefirieron la {c1}, seguida del {c2}, con {n2} ({p2}).' }],
      llenar: {
        n1: String(C.total[0]), p1: C.totalPct[0], c1: 'comedia',
        c2: 'drama', n2: String(C.total[1]), p2: C.totalPct[1]
      }
    }
  };

  const parrafoD22 = {
    directa: {
      frases: [{
        clave: 'g',
        texto: 'De las {nj} personas de 18 a 24 años, {cj} prefirieron la {g1}; de las {nm} de 25 o más, {cm1} prefirieron la {g2} y otras {cm2}, la {g3}.'
      }],
      llenar: {
        nj: String(C.n['18 a 24']), cj: String(C.cuentas['18 a 24'][0]), g1: 'comedia',
        nm: String(C.n['25 o más']), cm1: String(C.cuentas['25 o más'][0]), g2: 'comedia',
        cm2: String(C.cuentas['25 o más'][3]), g3: 'acción'
      }
    },
    citada: {
      frases: [{
        clave: 'g',
        texto: 'En las personas de 18 a 24 años predominó la {g1} (<i>n</i> = {cj}), y en las de 25 o más, la {g2} y la {g3} (<i>n</i> = {cm} cada una).'
      }],
      llenar: {
        g1: 'comedia', cj: String(C.cuentas['18 a 24'][0]),
        g2: 'comedia', g3: 'acción', cm: String(C.cuentas['25 o más'][0])
      }
    },
    lasDos: {
      frases: [{
        clave: 'g',
        texto: 'En las personas de 18 a 24 años predominó la {g1} ({cj} personas; {pj}), y en las de 25 o más, la {g2} y la {g3} ({cm} personas cada una; {pm}).'
      }],
      llenar: {
        g1: 'comedia', cj: String(C.cuentas['18 a 24'][0]), pj: C.fila['18 a 24'][0],
        g2: 'comedia', g3: 'acción', cm: String(C.cuentas['25 o más'][0]), pm: C.fila['25 o más'][0]
      }
    }
  };

  /* Mini-esquemas de la síntesis (D23): 3 categorías limpias que suman 120 (100 %) */
  const sintesis = {
    tablaInicial: {
      comedia: { categoria: 'Comedia', f: '36' },
      drama: { categoria: 'Drama', f: '24' },
      otros: { categoria: 'Otros', f: '60' }
    },
    tablaCompleta: {
      comedia: { fr: '0,30', pct: '30 %' },
      drama: { fr: '0,20', pct: '20 %' },
      otros: { fr: '0,50', pct: '50 %' }
    },
    barrasUni: [
      { clave: 'comedia', nombre: 'Comedia', valor: 30 },
      { clave: 'drama', nombre: 'Drama', valor: 20 },
      { clave: 'terror', nombre: 'Terror', valor: 17.5 },
      { clave: 'animacion', nombre: 'Animación', valor: 17.5 },
      { clave: 'accion', nombre: 'Acción', valor: 15 }
    ],
    parrafo: {
      lineas: true,
      frases: [
        { clave: 'una', texto: 'La categoría más frecuente fue {c1} ({p1}).' },
        { clave: 'dos', texto: 'En {g1} predominó {c2} ({p2}); en {g2}, {c3} ({p3}).' }
      ],
      llenar: {
        c1: 'comedia', p1: '36; 30\u00a0%',
        g1: '18 a 24', c2: 'comedia', p2: '30\u00a0%',
        g2: '25 o más', c3: 'comedia y acción', p3: '30\u00a0%'
      }
    }
  };

  window.DATOS = Object.assign(window.DATOS || {}, {
    cine5: {
      uniInicial,
      uniPct,
      barrasUni,
      barrasJovenes,
      barrasMayores,
      parrafoD21,
      parrafoD22,
      sintesis
    }
  });

  /* ---------- D21: control de lámina pendiente (la lámina abre a página y sale al primer clic; ronda 2, E2) ---------- */
  M.diapositiva('cine-d21', {
    preparar(el) {
      const lam = el.querySelector('#d21-lamina');
      const img = lam?.querySelector('img');
      if (lam && img) {
        const actualizar = () => {
          const ok = img.complete && img.naturalWidth > 0;
          lam.classList.toggle('lamina-pendiente', !ok);
        };
        actualizar();
        img.addEventListener('load', actualizar);
        img.addEventListener('error', () => lam.classList.add('lamina-pendiente'));
      }
    }
  });

  /* ---------- Secuencia S5-cine (D21 y D22) ---------- */
  /* la tabla (910 px) a 1,1 queda centrada en el escenario: (1640 − 1001) / 2 ≈ 320 */
  const POS_TABLA_GRANDE = { x: 320, scale: 1.1 };
  const POS_TABLA_CHICA = { x: 0, scale: 1 };

  const medirColumna = (tabla, recSel, notaSel, colCls, secundario) => {
    const wrap = tabla?.closest('#cine-edad-wrap');
    const rec = wrap?.querySelector(recSel);
    const nota = wrap?.querySelector(notaSel);
    const celdas = tabla ? [...tabla.querySelectorAll(`thead .${colCls}, tbody .${colCls}`)] : [];
    if (!rec || !celdas.length) return;
    const th = celdas[0], ult = celdas[celdas.length - 1];
    const m = 4;
    const left = th.offsetLeft - m;
    const top = th.offsetTop - m;
    const width = th.offsetWidth + m * 2;
    const height = ult.offsetTop + ult.offsetHeight - th.offsetTop + m * 2;
    rec.style.left = left + 'px';
    rec.style.top = top + 'px';
    rec.style.width = width + 'px';
    rec.style.height = height + 'px';
    rec.classList.toggle('es-secundario', !!secundario);
    if (nota) {
      const cx = left + width / 2;
      nota.style.left = Math.round(cx - nota.offsetWidth / 2) + 'px';
      nota.style.top = (top + height + 12) + 'px';
    }
  };

  M.secuencia('cine', {
    preparar(sec) {
      const tabla = sec.querySelector('#cine-tabla-edad');
      if (tabla) {
        medirColumna(tabla, '#cine-rec-comedia', '#cine-nota-comedia', 'col-comedia', false);
        medirColumna(tabla, '#cine-rec-accion', '#cine-nota-accion', 'col-accion', true);
      }
    },
    reiniciar(sec) {
      const wrap = sec.querySelector('#cine-edad-wrap');
      const tabla = sec.querySelector('#cine-tabla-edad');
      if (wrap) gsap.set(wrap, { x: POS_TABLA_GRANDE.x, scale: POS_TABLA_GRANDE.scale });
      if (tabla) tabla.classList.remove('foco-comedia', 'foco-accion');
    },
    momentos: {
      '1.3'(sec, tl) {
        const fig = sec.querySelector('#cine-barras-uni');
        const ctl = fig && M.controlador(fig);
        if (ctl) ctl.aplicar('apilar=no; orden=desc', tl, 0.85);
      },
      '2.1'(sec, tl) {
        const wrap = sec.querySelector('#cine-edad-wrap');
        const tabla = sec.querySelector('#cine-tabla-edad');
        if (tabla) tl.call(() => tabla.classList.remove('foco-comedia', 'foco-accion'), null, 0);
        if (wrap) tl.set(wrap, { x: POS_TABLA_GRANDE.x, scale: POS_TABLA_GRANDE.scale }, 0);
      },
      '2.2'(sec, tl) {
        const tabla = sec.querySelector('#cine-tabla-edad');
        if (tabla) {
          tl.call(() => {
            tabla.classList.add('foco-comedia');
            tabla.classList.remove('foco-accion');
          }, null, 0);
        }
      },
      '2.3'(sec, tl) {
        const tabla = sec.querySelector('#cine-tabla-edad');
        if (tabla) {
          tl.call(() => {
            tabla.classList.remove('foco-comedia');
            tabla.classList.add('foco-accion');
          }, null, 0);
        }
      },
      '2.4'(sec, tl) {
        const wrap = sec.querySelector('#cine-edad-wrap');
        const tabla = sec.querySelector('#cine-tabla-edad');
        if (tabla) tl.call(() => tabla.classList.remove('foco-comedia', 'foco-accion'), null, 0);
        if (wrap) {
          tl.fromTo(
            wrap,
            { x: POS_TABLA_GRANDE.x, scale: POS_TABLA_GRANDE.scale },
            { x: POS_TABLA_CHICA.x, scale: POS_TABLA_CHICA.scale, duration: 0.75, ease: 'power2.inOut', immediateRender: false },
            0
          );
        }
      }
    }
  });

  /* ---------- D23 · Síntesis ---------- */
  const numAttr = (el, k) => parseFloat(el?.getAttribute(k) || '0') || 0;

  M.diapositiva('cine-d23', {
    preparar(el) {
      const svg = el.querySelector('#d23-arbol svg.d-svg');
      if (svg) {
        svg.querySelectorAll('.r-tipodos-2 text.rotulo-rama').forEach(t => {
          t.setAttribute('x', (numAttr(t, 'x') + 16).toFixed(1));
        });
      }
    },
    entrada(el) {
      const col = el.querySelector('#d23-col-lista');
      const esq = el.querySelector('#d23-esquemas');
      const bUni = el.querySelector('#d23-caja-barras-uni');
      if (col) gsap.set(col, { x: 48, opacity: 1 });
      if (esq) gsap.set(esq, { opacity: 1, visibility: 'inherit' });
      if (bUni) gsap.set(bUni, { clearProps: 'visibility' });
    },
    pasos: {
      4(el, tl) {
        const bUni = el.querySelector('#d23-caja-barras-uni');
        if (bUni) {
          tl.fromTo(bUni, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: 'power1.out', immediateRender: false }, 0);
          tl.set(bUni, { visibility: 'hidden' }, 0.31);
        }
      },
      6(el, tl) {
        const col = el.querySelector('#d23-col-lista');
        const esq = el.querySelector('#d23-esquemas');
        if (esq) {
          tl.fromTo(esq, { opacity: 1 }, { opacity: 0, duration: 0.32, ease: 'power1.out', immediateRender: false }, 0);
          tl.set(esq, { visibility: 'hidden' }, 0.33);
        }
        if (col) {
          tl.fromTo(col, { x: 48 }, { x: 0, duration: 0.65, ease: 'power2.inOut', immediateRender: false }, 0);
          if (!M.lectura) {
            tl.fromTo(col, { opacity: 1 }, { opacity: 0.6, duration: 0.45, ease: 'power1.out', immediateRender: false }, 0);
          }
        }
      }
    }
  });

  /* ---------- D25 · Actividad 2: en jamovi ---------- */
  M.diapositiva('cine-d25', {
    pasos: {
      5(el, tl) {
        if (M.lectura) return;
        const prev = el.querySelectorAll('#d25-i1, #d25-i2, #d25-i3');
        tl.to(prev, { opacity: 1, duration: 0.45, ease: 'power1.out' }, 0);
      }
    }
  });
})();
