/* 01-apertura.js: lógica de pasos y guías medidas para D2 a D6 (secuencia 01-apertura). */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;

  /* ---------- D2 · La pregunta de hoy ---------- */
  M.diapositiva('apertura-d2', {
    entrada(el) { gsap.set([...el.querySelectorAll('h2, .ap-dos')], { opacity: 1 }); },
    pasos: { 3(el, tl) { tl.to([...el.querySelectorAll('h2, .ap-dos')], { opacity: 0, duration: .35 }, 0); } }
  });

  /* ---------- D3 · Tres situaciones: un caso por paso con .ej-par (17 dic); no necesita JS propio ---------- */

  /* ---------- D4 · El miedo más intenso ---------- */
  M.diapositiva('apertura-d4', {
    preparar(el) {
      const lam = el.querySelector('#d4-lamina');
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

      const tabla = el.querySelector('#d4-base');
      const ubicarRecuadro = (recId, sel) => {
        const rec = el.querySelector(recId);
        const celdas = tabla ? [...tabla.querySelectorAll(`thead ${sel}, tbody ${sel}`)] : [];
        if (!rec || !celdas.length) return;
        const th = celdas[0], ult = celdas[celdas.length - 1];
        const m = 4;
        rec.style.left = (th.offsetLeft - m) + 'px';
        rec.style.top = (th.offsetTop - m) + 'px';
        rec.style.width = (th.offsetWidth + m * 2) + 'px';
        rec.style.height = (ult.offsetTop + ult.offsetHeight - th.offsetTop + m * 2) + 'px';
      };
      ubicarRecuadro('#d4-rec-miedo', '.col-miedo');
      ubicarRecuadro('#d4-rec-sexo', '.col-sexo');
    },
    entrada(el) {
      const t = el.querySelector('#d4-base');
      if (t) t.classList.remove('foco-miedo', 'foco-sexo');
    },
    pasos: {
      3(el, tl) {
        const t = el.querySelector('#d4-base');
        if (t) tl.call(() => { t.classList.add('foco-miedo'); t.classList.remove('foco-sexo'); }, null, 0);
      },
      4(el, tl) {
        const t = el.querySelector('#d4-base');
        if (t) tl.call(() => { t.classList.remove('foco-miedo'); t.classList.add('foco-sexo'); }, null, 0);
      },
      5(el, tl) {
        const t = el.querySelector('#d4-base');
        if (t) tl.call(() => { t.classList.remove('foco-miedo', 'foco-sexo'); }, null, 0);
      }
    }
  });
})();
