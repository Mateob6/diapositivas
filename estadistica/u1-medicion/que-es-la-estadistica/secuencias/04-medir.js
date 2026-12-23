/* S4-medir (la fila de un participante de D16 es figure.fila del motor, desde el 12 dic):
   la regla de Müller-Lyer que baja al segmento B (D15.3) y el recinto de «medir» que se apaga al entrar a D16. */
(() => {
  const M = window.Motor;
  if (!M) return;
  M.secuencia('medir', {
    momentos: {
      /* D15.3 (COMPARAR): la regla baja del segmento A al B; las guías punteadas entran con su data-paso */
      '5.3': (sec, tl, at) => {
        const r = sec.querySelector('#medir-regla');
        if (r) tl.fromTo(r, { y: 0 }, { y: 220, duration: .9, ease: 'power2.inOut' }, at);
      },
      /* D16.0: el recinto de «medir» (CONTENER de D15.4) se apaga */
      '6.0': (sec, tl, at) => {
        tl.call(() => sec.querySelectorAll('.escenario [data-v-creado]').forEach(e => gsap.set(e, { opacity: 0 })), null, at);
      }
    },
    reiniciar(sec) {
      const r = sec.querySelector('#medir-regla');
      if (r) gsap.set(r, { y: 0 });
    }
  });
})();
