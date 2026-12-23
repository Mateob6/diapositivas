/* 01-apertura.js: lógica de pasos y guías medidas para D2 a D6 (secuencia 01-apertura). */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;

  /* ---------- D2 · La pregunta de hoy ---------- */
  M.diapositiva('apertura-d2', {
    entrada(el) {
      const sub = el.querySelector('#d2-subpreguntas');
      const tit = el.querySelector('#d2-titulo');
      const preg = el.querySelector('#d2-pregunta');
      if (sub) gsap.set(sub, { clearProps: 'opacity,visibility,display' });
      if (tit) gsap.set(tit, { clearProps: 'display' });
      if (preg) gsap.set(preg, { clearProps: 'transform,y,fontSize' });
    },
    pasos: {
      3(el, tl) {
        const tit = el.querySelector('#d2-titulo');
        const sub = el.querySelector('#d2-subpreguntas');
        const preg = el.querySelector('#d2-pregunta');
        if (tit) {
          tl.fromTo(tit, { opacity: 1 }, { opacity: 0, duration: .35, ease: 'power1.out', immediateRender: false }, 0);
          tl.set(tit, { display: 'none' }, .36);
        }
        if (sub) {
          tl.fromTo(sub, { opacity: 1 }, { opacity: .6, duration: .24, ease: 'power1.out', immediateRender: false }, 0);
          tl.fromTo(sub, { opacity: .6 }, { opacity: 0, duration: .34, ease: 'power1.in', immediateRender: false }, .26);
          tl.set(sub, { display: 'none' }, .61);
        }
        if (preg) {
          tl.fromTo(preg, { y: 0, fontSize: '80px' }, { y: -160, fontSize: '44px', duration: .75, ease: 'power2.inOut', immediateRender: false }, .05);
        }
      }
    }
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

  /* ---------- D5 · Una variable o dos: el árbol lo recorta el motor (data-solo) y el lugar de cada cosa está en el CSS ---------- */
  M.diapositiva('apertura-d5', {
    entrada(el) {
      const b1 = el.querySelector('#d5-bloque-una');
      const r1 = el.querySelector('#d5-arbol .r-cuantas-1');
      if (b1) b1.classList.remove('ap-atenuado');
      if (r1) r1.classList.remove('ap-rama-atenuada');
    },
    pasos: {
      5(el, tl) {
        const b1 = el.querySelector('#d5-bloque-una');
        if (b1) tl.call(() => b1.classList.add('ap-atenuado'), null, 0);
      },
      6(el, tl) {
        const r1 = el.querySelector('#d5-arbol .r-cuantas-1');
        if (r1) tl.call(() => r1.classList.add('ap-rama-atenuada'), null, 0);
      }
    }
  });
})();
