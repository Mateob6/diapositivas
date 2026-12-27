/* 06-cierre.js: el paso «Directa» de D21, los relevos de D22, el turno del quiz, los esquemas y la frase de D23 y las instrucciones de D24. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS;
  if (!M || !window.gsap || !D || !D.intervencion) return;
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
  const fuera = (tl, xs, at = 0) => tl.to(xs, { opacity: 0, duration: .35 }, at);
  /* solo lo de la lista queda al 60 % desde este paso */
  const limpiar = el => $$(el, '.ci-tenue').forEach(x => x.classList.remove('ci-tenue'));
  const tenues = (el, tl, s) => tl.call(() => { limpiar(el); if (s) $$(el, s).forEach(x => x.classList.add('ci-tenue')); }, null, 0);

  /* ---------- D21: el último paso muestra «Directa» solo en la pantalla: no pasa por Motor.variantes.elegir, así que no guarda
     la preferencia ni cambia la elección; al volver, el botón queda como estaba ---------- */
  const ver = (el, v) => {
    $$(el, '#cierre-estilos > [data-variante]').forEach(x => { x.hidden = x.dataset.variante !== v; });
    $$(el, '#cierre-estilos .variantes-pestana').forEach(b => { const on = b.dataset.valor === v; b.classList.toggle('activa', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  };
  const senalar = (el, si) => $(el, '.ci-iguales').classList.toggle('ci-vista', si);
  const d21 = document.getElementById('cierre-d21');
  /* en el último paso, quien toque un botón ve lo que eligió */
  if (d21) d21.addEventListener('click', ev => {
    const b = ev.target.closest('#cierre-estilos .variantes-pestana');
    if (!b || M.leyendo) return;
    const v = b.dataset.valor;
    gsap.delayedCall(0, () => { if (d21.classList.contains('on') && M.estado().paso === 5) { ver(d21, v); senalar(d21, v === 'directa'); } });
  }, true);
  M.diapositiva('cierre-d21', {
    entrada(el) { limpiar(el); ver(el, M.variantes.actual('estilo-reporte') || 'las-dos'); senalar(el, false); },
    pasos: {
      2(el, tl) { fuera(tl, $$(el, '.ci-plantilla')); },
      4(el, tl) { tenues(el, tl, '.ci-una'); },
      5(el, tl) { tenues(el, tl, ''); fuera(tl, $$(el, '.ci-guia, .ci-tit')); tl.call(() => { ver(el, 'directa'); senalar(el, true); }, null, 0); }
    }
  });

  /* ---------- D22 ---------- */
  D.cierreTabla = { esquema: { columnas: [{ clave: 'medida', nombre: 'Medida' }, { clave: 'antes', nombre: 'Antes' }, { clave: 'despues', nombre: 'Después' }], filas: 5, anchos: '40 30 30' } };
  const CLASE = ['ci-media', 'ci-disp', '', '', 'ci-disp'];   /* por número de fila: no depende del idioma */
  M.diapositiva('cierre-d22', {
    entrada(el) {
      limpiar(el); gsap.set($$(el, '.ci-vinetas'), { opacity: 1 });
      $$(el, '#cierre-tabla tbody tr').forEach((tr, i) => { if (CLASE[i]) tr.classList.add(CLASE[i]); });
    },
    pasos: {
      2(el, tl) { fuera(tl, $$(el, '.ci-caso')); },
      3(el, tl) { fuera(tl, $$(el, '.ci-pregunta')); },
      4(el, tl) { tenues(el, tl, '#cierre-v1'); },
      5(el, tl) { fuera(tl, $$(el, '.ci-va')); },
      6(el, tl) { tenues(el, tl, '#cierre-tabla'); fuera(tl, $$(el, '.ci-vb')); }
    }
  });

  /* ---------- Quiz: la pregunta n entra en el paso 2n - 1 (la anterior se va entera, con sus botones) y se responde en el 2n ---------- */
  const turno = (el, n) => $$(el, '.forma-contador > li').forEach((li, i) => {
    li.classList.toggle('vista', i + 1 < n); li.classList.toggle('actual', i + 1 === n);
    if (i + 1 === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  M.diapositiva('cierre-quiz', {
    entrada(el) { turno(el, 0); gsap.set($$(el, '.qz-pregunta'), { autoAlpha: 1 }); },
    pasos: Object.fromEntries([1, 2, 3, 4].map(n => [2 * n - 1, (el, tl) => {
      tl.call(turno, [el, n], 0);
      if (n > 1) tl.to($$(el, `.qz-${n - 1}`), { autoAlpha: 0, duration: .25 }, 0);
    }]))
  });

  /* ---------- D23: un esquema a la vez; la frase toma la página y sube cuando entra el árbol ---------- */
  const li = n => `.ci-sintesis li:nth-child(-n+${n})`;
  M.diapositiva('cierre-d23', {
    entrada(el) { limpiar(el); gsap.set($$(el, 'h2, .ci-uno, .ci-sintesis, .ci-e1'), { opacity: 1 }); $(el, '.ci-respuesta').classList.remove('ci-bajada'); },
    pasos: {
      2(el, tl) {
        tenues(el, tl, li(1));
        const c = M.controlador($(el, '#cierre-recta'));
        if (c) { c.aplicar('rango=no; apoyo=media; media=si; distancias=si', tl, 0); c.aplicar('distancias=no; bandas=si', tl, 2.4); }
      },
      3(el, tl) { tenues(el, tl, li(2)); fuera(tl, $$(el, '.ci-e1')); },
      4(el, tl) { tenues(el, tl, li(3)); fuera(tl, $$(el, '.ci-e2')); },
      5(el, tl) { tenues(el, tl, li(4)); fuera(tl, $$(el, '.ci-e3')); },
      6(el, tl) { tenues(el, tl, ''); fuera(tl, $$(el, '.ci-sintesis, .ci-e4')); },
      7(el, tl) {
        const r = $(el, '.ci-respuesta');
        fuera(tl, $$(el, 'h2'));
        tl.to(r, { opacity: 0, duration: .3 }, 0).call(() => r.classList.add('ci-bajada'), null, .3).to(r, { opacity: 1, duration: .4 }, .35);
      },
      8(el, tl) { if (!M.leyendo) fuera(tl, $$(el, '.ci-uno')); }
    }
  });

  /* ---------- D24: la instrucción en turno; al final, las cinco ---------- */
  M.diapositiva('cierre-d24', {
    entrada: limpiar,
    pasos: Object.fromEntries([1, 2, 3, 4].map(i => [i + 2, (el, tl) => tenues(el, tl, i < 4 ? `.ci-inst > li:nth-child(-n+${i})` : '')]))
  });
})();
