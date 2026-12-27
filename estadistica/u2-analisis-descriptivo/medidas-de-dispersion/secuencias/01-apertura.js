/* 01-apertura.js: los relevos y los atenuados de D2 a D5, y la lámina de D3 que se encoge. Los estados son clases o valores absolutos, así que ir, volver y
   saltar dan lo mismo. */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;
  const $$ = (el, s) => [...el.querySelectorAll(s)];
  const fuera = (tl, xs) => tl.to(xs, { opacity: 0, duration: .35 }, 0);
  /* solo lo de la lista queda al 60 % desde este paso */
  const tenues = (el, tl, s) => tl.call(() => {
    $$(el, '.ap-tenue').forEach(x => x.classList.remove('ap-tenue'));
    if (s) $$(el, s).forEach(x => x.classList.add('ap-tenue'));
  }, null, 0);
  const limpiar = el => $$(el, '.ap-tenue').forEach(x => x.classList.remove('ap-tenue'));

  /* D2: lo que se dice sale de los tiros del curso (la diana mide 20 cm de radio) */
  const DIANA = {}, FRASES = {
    mismo: 'El centro es casi el mismo; lo que cambia es <b class="secundario">qué tan lejos</b> cae cada tiro.',
    lejos: 'Los centros quedaron separados. <b class="principal">Arrastren los tiros</b> hasta juntarlos.',
    igual: 'Los dos grupos quedaron igual de juntos. <b class="secundario">Arrastren los tiros</b> del segundo para regarlos.'
  };
  document.addEventListener('motor:diana', ev => {
    const f = ev.target, el = f.closest('#apertura-d2'); if (!el) return;
    DIANA[f.id] = ev.detail; const a = DIANA['apertura-juntos'], b = DIANA['apertura-regados'];
    f.parentElement.querySelector('.ap-lejos b').textContent = M.fmt(ev.detail.lejos * 20, 0);
    if (!a || !b || !a.n || !b.n) return;
    const k = Math.hypot(a.x - b.x, a.y - b.y) > .24 ? 'lejos' : b.lejos < a.lejos * 1.5 ? 'igual' : 'mismo', d = el.querySelector('.ap-dicho');
    if (d.dataset.ve !== k) { d.dataset.ve = k; d.innerHTML = M.t(FRASES[k]); }
  });

  M.diapositiva('apertura-d2', {
    entrada(el) { gsap.set($$(el, 'h2, .ap-dos'), { opacity: 1 }); gsap.set($$(el, '.ap-juego'), { autoAlpha: 1 }); },
    pasos: {
      4(el, tl) { if (!M.leyendo) tl.to($$(el, '.ap-juego'), { autoAlpha: 0, duration: .35 }, 0); },   /* las dianas le dejan su lugar a la lista */
      5(el, tl) { fuera(tl, $$(el, 'h2, .ap-dos')); }
    }
  });

  /* la lámina se encoge de 630 a 210 px y la figura entra debajo */
  const encoger = (tl, x) => tl.fromTo(x, { height: 630 }, { height: 210, duration: .8, ease: 'power2.inOut', immediateRender: false }, 0);
  M.diapositiva('apertura-d3', {
    entrada(el) { limpiar(el); gsap.set($$(el, '.ap-caso-1, .ap-caso-2'), { opacity: 1 }); gsap.set($$(el, '.ej-lamina'), { height: 630 }); },
    pasos: {
      2(el, tl) { tenues(el, tl, '.ap-caso-1 .ap-antes'); },
      3(el, tl) { encoger(tl, $$(el, '.ap-caso-1 .ej-lamina')); },
      4(el, tl) { tenues(el, tl, ''); fuera(tl, $$(el, '.ap-caso-1')); },
      5(el, tl) { tenues(el, tl, '.ap-caso-2 .ap-antes'); },
      6(el, tl) { encoger(tl, $$(el, '.ap-caso-2 .ej-lamina')); },
      7(el, tl) { tenues(el, tl, ''); }
    }
  });

  M.diapositiva('apertura-d4', {
    entrada(el) { limpiar(el); gsap.set($$(el, '.ap-estudio'), { opacity: 1 }); },
    pasos: {
      2(el, tl) { tenues(el, tl, '#apertura-bienestar'); },
      3(el, tl) { fuera(tl, $$(el, '.ap-estudio')); }
    }
  });

})();
