/* 03-welch.js: S3-welch. GAP-local de la D15 (7 dic: una perilla por grupo). Las dos perillas, «DE del experimental» y
   «DE del control», escalan los desvíos de su grupo (Motor.controlador(fig).dispersar) y, cuadro a cuadro, se calculan
   con los datos de la motivación (DATOS.tratamiento) el p de Levene (centrado en la media, como JAMOVI), que es el punto
   de la recta, y los gl y el p de Welch, que escribe la frase viva. Con 4,96 y 13,62 (el ejemplo) dan los de JAMOVI:
   Levene F(1, 58) = 8,81, p = 0,004; Welch t(36,5) = 2,41, p = 0,021.
   Además: el texto del marco sale de DATOS.esquemas.casos.motivacion y lo que dibujan los verbos en el escenario se
   retira al cambiar de logro. Valores absolutos; sin globales ni temporizadores. */
(() => {
  const M = window.Motor;
  const datos = () => window.DATOS || {};

  /* ---------- la beta incompleta regularizada (para las colas de t y de F) ---------- */
  const lgamma = x => {
    const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
      12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
    x -= 1; let a = c[0]; const t = x + 7.5;
    for (let i = 1; i < 9; i++) a += c[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  };
  const fraccion = (a, b, x) => {
    const TINY = 1e-300; let c = 1, d = 1 - (a + b) * x / (a + 1);
    if (Math.abs(d) < TINY) d = TINY; d = 1 / d; let h = d;
    for (let m = 1; m <= 300; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((a + m2 - 1) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < TINY) d = TINY; c = 1 + aa / c; if (Math.abs(c) < TINY) c = TINY; d = 1 / d; h *= d * c;
      aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1));
      d = 1 + aa * d; if (Math.abs(d) < TINY) d = TINY; c = 1 + aa / c; if (Math.abs(c) < TINY) c = TINY; d = 1 / d;
      const del = d * c; h *= del;
      if (Math.abs(del - 1) < 3e-14) break;
    }
    return h;
  };
  const betai = (a, b, x) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * fraccion(a, b, x) / a : 1 - bt * fraccion(b, a, 1 - x) / b;
  };
  const pT = (t, gl) => betai(gl / 2, 0.5, gl / (gl + t * t));             // bilateral
  const pF = (F, d1, d2) => betai(d2 / 2, d1 / 2, d2 / (d2 + d1 * F));      // cola de arriba

  /* ---------- la base: la motivación de cada grupo ---------- */
  let BASE = null;
  const base = () => {
    if (BASE) return BASE;
    const T = datos().tratamiento || {}, v = T.motivacion || [], g = T.grupo || [];
    const grupo = k => {
      const x = v.filter((_, i) => g[i] === k), n = x.length, m = x.reduce((a, b) => a + b, 0) / n;
      const de = Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1));
      return { x, n, m, de, dev: x.map(y => Math.abs(y - m)) };
    };
    BASE = { E: grupo('E'), C: grupo('C') };
    return BASE;
  };
  /* el factor de un grupo para una DE (con la DE del ejemplo, 1 exacto) */
  const factor = (G, s) => (Math.abs(s - Math.round(G.de * 100) / 100) < 0.005 ? 1 : s / G.de);
  /* Levene (centrado en la media) y Welch para las DE de los dos grupos */
  const calculo = (sE, sC) => {
    const B = base(), kE = factor(B.E, sE), kC = factor(B.C, sC);
    const zE = B.E.dev.map(z => z * kE), zC = B.C.dev.map(z => z * kC), N = zE.length + zC.length;
    const mz = a => a.reduce((s, z) => s + z, 0) / a.length, mE = mz(zE), mC = mz(zC), mT = (mE * zE.length + mC * zC.length) / N;
    const entre = zE.length * (mE - mT) ** 2 + zC.length * (mC - mT) ** 2;
    const dentro = zE.reduce((s, z) => s + (z - mE) ** 2, 0) + zC.reduce((s, z) => s + (z - mC) ** 2, 0);
    const F = dentro > 0 ? entre / (dentro / (N - 2)) : 0;
    const a = (B.E.de * kE) ** 2 / B.E.n, b = (B.C.de * kC) ** 2 / B.C.n;
    const t = (B.E.m - B.C.m) / Math.sqrt(a + b), gl = (a + b) ** 2 / (a * a / (B.E.n - 1) + b * b / (B.C.n - 1));
    return { kE, kC, levene: pF(F, 1, N - 2), gl, p: pT(t, gl) };
  };

  /* las dos perillas de la secuencia (la del control lleva el tutorial) */
  const valor = (id, def) => { const el = typeof id === 'string' ? document.getElementById(id) : id, p = el && M.perilla && M.perilla.de(el); const v = p ? Number(p.valor) : NaN; return Number.isFinite(v) ? v : def; };
  /* 23 dic: en el PDF y el celular hay una copia de la secuencia por diapositiva, y getElementById leía las perillas de la
     primera (4,96), así que la D14 decía 13,62 con los histogramas, el p y los gl de 4,96. Allí va el estado final */
  const ahora = () => (M.lectura || M.leyendo) ? calculo(4.96, 13.62) : calculo(valor('welch-perilla-e', 4.96), valor('welch-perilla', 4.96));
  if (M.vivo) {
    M.vivo('welchGl', () => ahora().gl);
    M.vivo('welchP', () => Math.max(0.001, ahora().p));
    M.vivo('welchSigno', () => (ahora().p < 0.001 ? '<' : '='));
    /* puerta 3 (6 dic, aviso de Gemini): la frase dice también el p de Levene, que es el punto de la recta */
    M.vivo('levP', () => Math.max(0.001, ahora().levene));
    M.vivo('levSigno', () => (ahora().levene < 0.001 ? '<' : '='));
  }

  /* lo que dibujaron los verbos en el escenario (recintos y notas) se va con el logro al que servía */
  const retirar = (sec, tl, at = 0) => {
    const els = [...sec.querySelectorAll(':scope > .escenario [data-v-creado]')].filter(e => !e.matches('svg.v-capa'));
    if (els.length) tl.to(els, { opacity: 0, duration: .3, ease: 'power1.out' }, at);
  };

  M.secuencia('welch', {
    preparar(sec) {
      const grupos = sec.querySelector('#welch-grupos'), recta = sec.querySelector('#welch-recta'), marco = sec.querySelector('#welch-marco');
      const caso = datos().esquemas && datos().esquemas.casos && datos().esquemas.casos.motivacion;
      if (marco && caso) { marco.dataset.h0 = caso.h0; marco.dataset.h1 = caso.h1; marco.dataset.simbolos = caso.simbolos; }
      const pE = sec.querySelector('#welch-perilla-e'), pC = sec.querySelector('#welch-perilla');
      if (!grupos || !M.perilla || !pE || !pC) return;
      /* la frase viva: el motor la ata a una sola perilla, así que aquí se escribe con las dos */
      const escribir = L => {
        const pon = (k, v) => sec.querySelectorAll(`[data-vivo="${k}"]`).forEach(e => {
          e.textContent = typeof v === 'number' ? M.fmt(v, e.dataset.decimales != null && e.dataset.decimales !== '' ? +e.dataset.decimales : 2) : M.t(v);
        });
        pon('levSigno', L.levene < 0.001 ? '<' : '='); pon('levP', Math.max(0.001, L.levene));
        pon('welchSigno', L.p < 0.001 ? '<' : '='); pon('welchP', Math.max(0.001, L.p)); pon('welchGl', L.gl);
      };
      const pintar = () => {
        const L = calculo(valor(pE, 4.96), valor(pC, 4.96));   /* las perillas de esta copia */
        escribir(L);
        const cg = M.controlador(grupos), eg = cg && cg.estado && cg.estado();
        /* solo en la D15: los histogramas a la vista (después, la figura muestra la base tal cual) */
        if (eg && eg.ver && eg.vista === 'histograma') { cg.dispersar('E', L.kE); cg.dispersar('C', L.kC); }
        const cr = recta && M.controlador(recta), er = cr && cr.estado && cr.estado();
        if (er && er.p && er.p.lev && er.p.lev.ver && Math.abs(er.p.lev.v - L.levene) > 1e-9) {
          const t = gsap.timeline({ paused: true });
          cr.aplicar('lev=' + L.levene.toFixed(4).replace('.', ','), t, 0);
          t.progress(1); t.kill();
        }
      };
      M.perilla.escuchar(pE, pintar);
      M.perilla.escuchar(pC, pintar);
    },
    momentos: {
      '2.3': retirar,   /* el recinto del control se va cuando la perilla vuelve a moverse */
      '3.0': retirar,
      '3.4': retirar,
      '4.0': retirar
    }
  });
})();
