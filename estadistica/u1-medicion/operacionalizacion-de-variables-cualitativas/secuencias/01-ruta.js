/* S1-ruta (D2 a D7) · lo que no es declarativo.
   1. El cuerpo en 3D de la D5 es del motor desde el 13 dic (figure.cuerpo3d, motor/tres/tres.js; cosecha): aquí solo se
      dice qué diapositiva está activa, para que los clics lleguen a su figura.
   2. Lo que baja al 60 % y vuelve en las capas (D2, D3, D4 y D7) y el subrayado de la cita (D3).
   3. El recinto de la D6 se apaga al pasar a la D7. */
(() => {
  const M = window.Motor, gsap = window.gsap;
  if (!M || !M.componente) return;
  /* la figura solo recibe el clic en su diapositiva (01-ruta.css); lo hecho a mano en el cuerpo lo suelta el motor */
  document.addEventListener('motor:cambio', e => {
    const d = e.detail || {}, sec = document.getElementById('ruta');
    if (sec) sec.dataset.activa = (d.el && d.el.id) || '';
  });

  /* ═════════ las capas ═════════ */
  const at60 = (tl, els, pos = 0) => { if (!M.lectura) tl.to(els, { opacity: 0.6, duration: 0.45 }, pos); };

  /* D2: cada pregunta del gancho baja al 60 % cuando entra la siguiente; con la pregunta de la meta, el gancho se va
     (la lámina se encoge a su franja: lo hace el motor, figure.lamina data-modo="franja" data-franja-en="3") */
  M.diapositiva('ruta-d2', {
    entrada(el) { gsap.set(el.querySelectorAll('.ruta-gancho'), { opacity: 1, visibility: 'inherit' }); },
    pasos: {
      1: (el, tl) => at60(tl, el.querySelector('.ruta-g:not([data-paso])')),
      3: (el, tl) => {
        const fuera = el.querySelectorAll('.ruta-gancho');
        tl.to(fuera, { opacity: 0, duration: 0.45 }, 0).set(fuera, { visibility: 'hidden' }, 0.45);
      }
    }
  });

  /* D3: la pregunta sube y baja al 60 % cuando llega la cita; los dos pasajes se subrayan uno por paso */
  M.diapositiva('ruta-d3', {
    entrada(el) {
      gsap.set(el.querySelector('.ruta-preg'), { scale: 1.3 });
      el.querySelector('.ruta-cita').removeAttribute('data-fase');
    },
    pasos: {
      1: (el, tl) => {
        const h = el.querySelector('.ruta-preg');
        tl.to(h, { scale: 1, duration: 0.6, ease: 'power2.inOut' }, 0);
        at60(tl, h, 0);
      },
      2: (el, tl) => tl.call(() => { el.querySelector('.ruta-cita').dataset.fase = '1'; }, null, 0),
      3: (el, tl) => tl.call(() => { el.querySelector('.ruta-cita').dataset.fase = '2'; }, null, 0)
    }
  });

  /* D4: al nombrar las dos cajas, las viñetas vuelven al 100 % */
  M.diapositiva('ruta-d4', { pasos: { 4: (el, tl) => tl.to(el.querySelectorAll('.lista > li'), { opacity: 1, duration: 0.45 }, 0) } });

  /* D7: con la variable, la columna de la definición operacional baja al 60 % */
  M.diapositiva('ruta-d7', {
    entrada(el) { gsap.set(el.querySelector('.ruta-izq'), { opacity: 1 }); },
    pasos: { 4: (el, tl) => at60(tl, el.querySelector('.ruta-izq')) }
  });

  /* el recinto de las tres casillas (CONTENER, D6) no se va solo: se apaga al entrar la D7 */
  M.secuencia('ruta', {
    momentos: {
      '7.0': (sec, tl, at) => tl.call(() => sec.querySelectorAll('.escenario [data-v-creado]').forEach(e => gsap.set(e, { opacity: 0 })), null, at)
    }
  });
})();
