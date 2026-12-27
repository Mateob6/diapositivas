/* 05-graficos.js: las viñetas en foco de D18 y D19, y las dos fases de D20 (la tabla se retira y entran los histogramas). */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
  /* deja en foco una viñeta (o ninguna): lo demás del cuadro baja */
  const foco = (tl, sec, d, cual) => tl.call(() => $$(sec, `#transporte-${d} .gr-def > p, #transporte-${d} .gr-def li`).forEach(n => n.classList.toggle('gr-tenue', cual != null && !n.matches(cual))), null, 0);
  M.secuencia('transporte', {
    reiniciar(sec) { $$(sec, '.gr-tenue').forEach(n => n.classList.remove('gr-tenue')); gsap.set($$(sec, '.gr-p1, .gr-p2'), { autoAlpha: 1 }); },
    momentos: {
      /* mientras se dibuja la apuesta, su pregunta ocupa el lugar de la del caso; con la banda real vuelve la del caso */
      '1.0': sec => gsap.set($$(sec, '.gr-p1, .gr-p2'), { autoAlpha: 1 }),
      /* las 100 respuestas, escritas, caen cada una a su punto; el paso siguiente las vuelve histograma */
      '1.2': (sec, tl) => {
        const T = window.DATOS.transporte, marcas = ['cerca', 'lejos'].flatMap(g => $$(sec, `#transporte-hist circle.marca.g-${g}`).map((c, i) => ({ c, v: T[g][i] })));
        M.numerosCaen(tl, $(sec, '#transporte-numeros'), marcas.map(m => ({ el: m.c, texto: String(m.v) })), { figura: $(sec, '#transporte-hist'), en: .3, escala: .4 });
      },
      '1.3': (sec, tl) => tl.to($$(sec, '.gr-p1'), { autoAlpha: 0, duration: .3 }, 0),
      '1.5': (sec, tl) => { foco(tl, sec, 'd18', '.gr-foco'); tl.to($$(sec, '.gr-p2'), { autoAlpha: 0, duration: .3 }, 0); tl.to($$(sec, '.gr-p1'), { autoAlpha: 1, duration: .3 }, .3); }
    }
  });

  /* los histogramas por grupo: el de todos vuelve entero y se separa */
  M.secuencia('transporte-2', {
    reiniciar(sec) { $$(sec, '.gr-tenue').forEach(n => n.classList.remove('gr-tenue')); },
    momentos: {
      '1.2': (sec, tl) => foco(tl, sec, 'd19', '.gr-eje'),
      '1.3': (sec, tl) => foco(tl, sec, 'd19', '.gr-ancho'),
      '1.4': (sec, tl) => foco(tl, sec, 'd19', '.ninguna')
    }
  });

  /* de una variable a dos: el caso, las frases y, en su lugar, el árbol de dos variables */
  const salen = (el, tl, s) => { if (!M.leyendo) tl.to([...el.querySelectorAll(s)], { opacity: 0, duration: .35 }, 0); };
  M.diapositiva('grupos-cruce', {
    entrada(el) { gsap.set([...el.querySelectorAll('h2, .cz-caso-caja, .cz-frases, .cz-linea-caja')], { opacity: 1 }); },
    pasos: { 2: (el, tl) => salen(el, tl, '.cz-caso-caja'), 6: (el, tl) => salen(el, tl, 'h2, .cz-frases, .cz-linea-caja') }
  });

  const contador = (el, c2, c4) => { $(el, '#graficos-c2').className = c2; $(el, '#graficos-c4').className = c4; };
  M.diapositiva('graficos-una', {
    entrada(el) { gsap.set($$(el, '.gr-f1'), { opacity: 1 }); $$(el, '.gr-tenue').forEach(n => n.classList.remove('gr-tenue')); $$(el, '.forma-contador > li').slice(0, 2).forEach((l, i) => { l.className = i ? '' : 'actual'; }); },
    pasos: {
      3(el, tl) { tl.to($$(el, '.gr-f1'), { opacity: 0, duration: .35 }, 0); tl.call(() => $$(el, '.forma-contador > li').slice(0, 2).forEach((l, i) => { l.className = i ? 'actual' : 'vista'; }), null, 0); },
      5(el, tl) { tl.call(() => $$(el, '.gr-var, .gr-base').forEach(n => n.classList.add('gr-tenue')), null, 0); }
    }
  });
  M.diapositiva('graficos-d20', {
    entrada(el) { gsap.set($$(el, '.gr-f1'), { opacity: 1 }); $$(el, '.gr-tenue').forEach(n => n.classList.remove('gr-tenue')); contador(el, 'actual', ''); },
    pasos: {
      3(el, tl) { tl.to($$(el, '.gr-f1'), { opacity: 0, duration: .35 }, 0); tl.call(() => contador(el, 'vista', 'actual'), null, 0); },
      5(el, tl) { tl.call(() => $$(el, '.gr-var, .gr-base').forEach(n => n.classList.add('gr-tenue')), null, 0); }
    }
  });
})();
