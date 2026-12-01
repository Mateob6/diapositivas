/* 03-fuerza.js — S3-fuerza (D11 y D12). GAP-local: la perilla (D11) y el selector (D12) eligen la columna de la nube
   simulada (DATOS.nubesim: una columna de Y por cada r, de −1 a 1 de 0,01 en 0,01, con r exacta).
   El estado es función de (diapositiva, paso): en la D11, r es el valor de la perilla; en la D12, r = fuerza × signo,
   donde la fuerza la llevan los pasos y el signo, el selector. Lo que el docente mueve a mano lo deshace el motor al
   cambiar de paso. Entre dos columnas vecinas los puntos se interpolan, para que el movimiento sea continuo. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;
  const D = (window.DATOS || {}).nubesim || {};
  const PASOS = D.pasos_d11 || [0.2, 0.4, 0.7, 1, -1, -0.6];     // 0,20 · 0,40 · 0,70 · 1,00 · −1,00 · −0,60
  const DX = 117;                                                // la nube, al centro de la columna «Dirección» en la D12 (1 dic)
  const estados = new WeakMap();                                 // section.secuencia (o su copia de lectura) → estado

  const clave = k => (k < 0 ? 'n' : 'p') + String(Math.abs(k)).padStart(3, '0');
  /* el progreso que deja la transición de la nube (power2.inOut) en la fracción f */
  const inversa = f => (f < .5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2));

  function estadoDe(sec) {
    let s = estados.get(sec);
    if (s) return s;
    const fig = sec.querySelector('#fuerza-nube'), esc = sec.querySelector('.escenario');
    const ctl = fig && M.controlador(fig);
    if (!ctl) return null;
    s = { sec, esc, fig, ctl, recta: fig.querySelector('line.recta'),
      filas: [...sec.querySelectorAll('#fuerza-tabla tbody tr')],
      modo: 1, r1: 0, mag: 0, pos: 0, dx: 0 };
    estados.set(sec, s);
    ctl.reset();                                                 // la nube todavía no tiene estado: el motor la reinicia después
    /* la nube a su tamaño natural: la letra queda en sus 26 a 30 px */
    const vb = fig.querySelector('svg').viewBox.baseVal;
    fig.style.width = vb.width + 'px'; fig.style.height = vb.height + 'px';
    esc.style.setProperty('--fuerza-w', vb.width + 'px');
    const pr = sec.querySelector('#fuerza-perilla'), ps = sec.querySelector('#fuerza-signo');
    if (pr) M.perilla.escuchar(pr, (v, d) => { s.r1 = d.posicion; pintar(s); });
    if (ps) M.perilla.escuchar(ps, (v, d) => { s.pos = d.posicion; pintar(s); });
    return s;
  }

  /* la nube en r, al instante: la columna de abajo y, si r cae entre dos, la parte que falta hacia la de arriba */
  function nubeEn(s, r) {
    const c = Math.max(-100, Math.min(100, r * 100)), lo = Math.min(99, Math.floor(c + 1e-9)), f = c - lo;
    let t = gsap.timeline({ paused: true });
    s.ctl.par('x', clave(f > .999 ? lo + 1 : lo), t, 0);
    t.progress(1); t.kill();
    if (f > .001 && f <= .999) {
      t = gsap.timeline({ paused: true });
      s.ctl.par('x', clave(lo + 1), t, 0);
      t.progress(inversa(f)); t.kill();
    }
    s.esc.style.setProperty('--fuerza-fx', s.recta.getAttribute('x2') + 'px');
    s.esc.style.setProperty('--fuerza-fy', s.recta.getAttribute('y2') + 'px');
  }
  function pintar(s) {
    nubeEn(s, s.modo === 1 ? s.r1 : s.mag * (1 - 2 * s.pos));
    /* la tabla sigue a la fuerza (el número sin el signo) */
    const m = Math.round(Math.abs(s.mag) * 100), k = s.modo === 2 ? (m < 10 ? 0 : m < 30 ? 1 : m < 50 ? 2 : 3) : -1;
    s.filas.forEach((f, i) => { f.classList.toggle('es-foco', i === k); f.classList.toggle('fuerza-vista', k >= 0 && i < k); });
  }
  const correr = s => { s.esc.style.setProperty('--fuerza-dx', s.dx.toFixed(1) + 'px'); };

  /* ESCALAR: la fuerza va de a hasta b, despacio */
  const escalar = (a, b, dur = 1.5) => (sec, tl, at = 0) => {
    const s = estadoDe(sec);
    if (!s) return;
    tl.fromTo(s, { mag: a }, { mag: b, duration: dur, ease: 'power1.inOut', immediateRender: false, onUpdate: () => pintar(s) }, at);
  };

  M.secuencia('fuerza', {
    reiniciar(sec) {
      const s = estadoDe(sec);
      if (!s) return;
      gsap.killTweensOf(s);
      s.modo = 1; s.mag = 0; s.dx = 0;
      correr(s); pintar(s);
    },
    momentos: {
      /* D12, entrada: la nube pasa al centro de su mitad y vuelve a r = 0 desde donde la dejó la perilla */
      '2.0': (sec, tl, at = 0) => {
        const s = estadoDe(sec);
        if (!s) return;
        const desde = s.r1;
        tl.call(() => { s.modo = 2; }, null, at);
        /* el recuadro y la nota de SEÑALAR (D11, paso 4) no se van solos al cambiar de diapositiva */
        const creado = [...sec.querySelectorAll('.v-capa [data-v-creado], .v-capa .v-nota')];
        if (creado.length) tl.to(creado, { opacity: 0, duration: .3 }, at);
        tl.fromTo(s, { mag: desde }, { mag: 0, duration: .8, ease: M.mov.cambio, immediateRender: false, onUpdate: () => pintar(s) }, at);
        tl.fromTo(s, { dx: 0 }, { dx: DX, duration: .8, ease: M.mov.cambio, immediateRender: false, onUpdate: () => correr(s) }, at);
      },
      '2.1': escalar(0, Math.abs(PASOS[0])),
      '2.2': escalar(Math.abs(PASOS[0]), Math.abs(PASOS[1])),
      '2.3': escalar(Math.abs(PASOS[1]), Math.abs(PASOS[2])),
      '2.4': escalar(Math.abs(PASOS[2]), Math.abs(PASOS[3])),
      /* 2.5: el selector pasa a «Negativa» (su tutorial) y la nube lo sigue de r = 1 a r = −1 */
      '2.6': escalar(Math.abs(PASOS[4]), Math.abs(PASOS[5]), 1.2)
    }
  });
})();
