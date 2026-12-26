/* 06-cierre.js: el paso «Directa» de D24, la tabla y los relevos de D25, el quiz, los esquemas de D26 y las instrucciones de D27 y D28. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
  const fuera = (tl, xs, at = 0) => tl.to(xs, { opacity: 0, duration: .35 }, at);
  /* solo lo de la lista queda al 60 % desde este paso */
  const tenues = (el, tl, s) => tl.call(() => { limpiar(el); if (s) $$(el, s).forEach(x => x.classList.add('ci-tenue')); }, null, 0);
  const limpiar = el => $$(el, '.ci-tenue').forEach(x => x.classList.remove('ci-tenue'));

  /* ---------- D24: el último paso muestra «Directa» solo en la pantalla: no pasa por Motor.variantes.elegir, así que no guarda
     la preferencia ni cambia la elección; al volver, el botón queda como estaba ---------- */
  const ver = (el, v) => {
    $$(el, '#cierre-estilos > [data-variante]').forEach(x => { x.hidden = x.dataset.variante !== v; });
    $$(el, '#cierre-estilos .variantes-pestana').forEach(b => { const on = b.dataset.valor === v; b.classList.toggle('activa', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  };
  const senalar = (el, si) => { $(el, '.ci-parecidas').classList.toggle('ci-vista', si); $(el, '.ci-nota').style.visibility = si ? '' : 'hidden'; };
  const d24 = document.getElementById('cierre-d24');
  /* en el último paso, quien toque un botón ve lo que eligió; fuera de «Directa» no hay nada que señalar */
  if (d24) d24.addEventListener('click', ev => {
    const b = ev.target.closest('#cierre-estilos .variantes-pestana');
    if (!b || M.leyendo) return;
    const v = b.dataset.valor;
    gsap.delayedCall(0, () => { if (d24.classList.contains('on') && M.estado().paso === 5) { ver(d24, v); senalar(d24, v === 'directa'); } });
  }, true);
  M.diapositiva('cierre-d24', {
    entrada(el) { limpiar(el); gsap.set($$(el, '.ci-ejemplo'), { clearProps: 'top' }); gsap.set($$(el, '.ci-plantilla'), { opacity: 1 }); ver(el, M.variantes.actual('estilo-reporte') || 'las-dos'); senalar(el, false); },
    pasos: {
      /* el ejemplo entra debajo de la plantilla, para ver qué llenó cada espacio; con las preguntas, sube a su lugar */
      2(el, tl) { tl.set($$(el, '.ci-ejemplo'), { top: 590 }, 0); },
      3(el, tl) { fuera(tl, $$(el, '.ci-plantilla')); tl.to($$(el, '.ci-ejemplo'), { top: 192, duration: .7, ease: 'power2.inOut' }, .15); },
      4(el, tl) { tenues(el, tl, '.ci-una'); },
      5(el, tl) { tenues(el, tl, '.ci-guia, .ci-tit'); tl.call(() => { ver(el, 'directa'); senalar(el, true); }, null, 0); }
    }
  });

  /* ---------- D25 ---------- */
  const X = D.examen, f1 = v => M.fmt(v, 1), f0 = v => M.fmt(v, 0), fila = (medida, f) => ({ medida, a: f(X.A), b: f(X.B) });
  D.cierreTabla = {
    esquema: { columnas: [{ clave: 'medida', nombre: 'Medida' }, { clave: 'a', nombre: 'Curso A' }, { clave: 'b', nombre: 'Curso B' }], filas: 4, anchos: '40 30 30' },
    textos: [fila('Media', c => f1(c.media)), fila('Mediana', c => f0(c.mediana)), fila('Mínimo', c => f0(Math.min(...c.valores))), fila('Máximo', c => f0(Math.max(...c.valores)))]
  };
  M.diapositiva('cierre-d25', {
    entrada(el) {
      limpiar(el); gsap.set($$(el, '.ci-vinetas'), { opacity: 1 });
      const t = $$(el, '#cierre-tabla tbody tr'); t[0].classList.add('ta-media'); t[1].classList.add('ta-mediana');
    },
    pasos: {
      2(el, tl) { fuera(tl, $$(el, '.ci-caso')); },
      4(el, tl) { tenues(el, tl, '#cierre-v1'); },
      5(el, tl) { tenues(el, tl, '#cierre-tabla'); fuera(tl, $$(el, '.ci-vinetas')); }
    }
  });

  /* ---------- Quiz: el clic impar trae la pregunta (y retira la anterior); el par muestra la respuesta (.tarjetas) ---------- */
  const contar = (el, n) => $$(el, '.forma-contador > li').forEach((x, i) => { x.classList.toggle('vista', i + 1 < n); x.classList.toggle('actual', i + 1 === n); if (i + 1 === n) x.setAttribute('aria-current', 'step'); else x.removeAttribute('aria-current'); });
  M.diapositiva('cierre-quiz', {
    entrada(el) { contar(el, 0); gsap.set($$(el, '.qz-pregunta'), { autoAlpha: 1 }); },
    pasos: Object.fromEntries([1, 2, 3, 4].map(n => [2 * n - 1, (el, tl) => {
      tl.call(() => contar(el, n), null, 0);
      if (n > 1) tl.to($$(el, `.qz-${n - 1}`), { autoAlpha: 0, duration: .25 }, 0);
    }]))
  });

  /* ---------- D26: un esquema a la vez; el árbol toma toda la página ---------- */
  const li = n => `.ci-sintesis li:nth-child(-n+${n})`;
  M.diapositiva('cierre-d26', {
    entrada(el) { limpiar(el); gsap.set($$(el, 'h2, .ci-uno, .ci-sintesis, .ci-e1'), { opacity: 1 }); },
    pasos: {
      2(el, tl) { tenues(el, tl, li(1)); },
      3(el, tl) { tenues(el, tl, li(2)); },
      4(el, tl) { tenues(el, tl, li(3)); fuera(tl, $$(el, '.ci-e1')); },
      5(el, tl) { tenues(el, tl, li(4)); fuera(tl, $$(el, '.ci-e2')); },
      6(el, tl) { tenues(el, tl, li(5)); fuera(tl, $$(el, '.ci-e3')); },
      7(el, tl) { tenues(el, tl, ''); fuera(tl, $$(el, 'h2, .ci-sintesis, .ci-e4')); },
      8(el, tl) { if (!M.leyendo) fuera(tl, $$(el, '.ci-uno')); }
    }
  });

  /* ---------- D27 y D28: la instrucción en turno; al final, todas ---------- */
  const turno = (id, n) => M.diapositiva(id, {
    entrada: limpiar,
    pasos: Object.fromEntries(Array.from({ length: n - 1 }, (_, i) => [i + 3, (el, tl) => tenues(el, tl, i + 2 < n ? `.ci-inst > li:nth-child(-n+${i + 1})` : '')]))
  });
  turno('cierre-d27', 4); turno('cierre-d28', 5);
})();
