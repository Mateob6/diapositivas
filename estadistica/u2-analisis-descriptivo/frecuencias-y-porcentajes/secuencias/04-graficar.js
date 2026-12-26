/* 04-graficar.js: formas 3 a 6 (D13 a D15, la torta, la D18 y la D16). Pasa las filas de DATOS.musica y DATOS.redes a la
   forma que piden figure.tabla-esquema (un objeto por fila, con su clave) y figure.barras. No inventa cifras: todo sale de
   datos/*.js. Además: la torta de #g3-torta (pieza local figure.g3-torta, generalizada: recibe cronotipo o musica en
   data-torta; no hay gráfico de sectores en el motor). Los datos de la D18
   (DATOS.cruce4) vienen de 03-cruce.js, que carga antes. */
(() => {
  'use strict';
  const M = window.Motor, D = window.DATOS || {};
  if (!M || !D.musica || !D.redes) return;

  /* «Reggaetón» → reggaeton */
  const clave = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const mus = D.musica, red = D.redes;
  /* las claves de los intervalos de la D16: «60 a 90» → i60 */
  const claveIntervalo = s => 'i' + String(s).split(' ')[0];

  D.g3 = {
    musica: {
      tabla: Object.fromEntries(mus.filas.map(f => [clave(f.categoria), { categoria: f.categoria, f: String(f.f), pct: f.pct }])),
      /* la barra del todo y las barras, en porcentajes */
      barras: mus.filas.map(f => ({ clave: clave(f.categoria), nombre: f.categoria, valor: f.pct_num }))
    },
    redes: {
      tabla: Object.fromEntries(red.filas.map(f => [claveIntervalo(f.categoria), { categoria: f.categoria, f: String(f.f), pct: f.pct }]))
    }
  };

  /* ---------- #g3-torta: la torta (crea local, figure.g3-torta), generalizada (ronda 2) ----------
     Recibe sus datos en data-torta (cronotipo o musica) y dibuja las porciones en el sentido del reloj desde arriba, de la
     más grande a la más pequeña, con el nombre afuera; con data-cifras="si", el porcentaje va dentro de cada porción.
     Tonos: en el cronotipo, el intermedio (la mitad) en el principal; en la música, reggaetón y pop (las parecidas) en el
     secundario. Nada de 3D. Las cifras salen de datos/*.js. */
  const TORTAS = {
    cronotipo: { filas: D.cronotipo ? D.cronotipo.filas : [], tonos: { intermedio: 'principal', vespertino: 'tinta', matutino: 'tenue' } },
    musica: { filas: mus.filas, tonos: { salsa: 'tinta', reggaeton: 'secundario', pop: 'secundario', rock: 'tinta', vallenato: 'tenue' } }
  };
  const W = 584, R = 106, CY = 148, H = 292;
  let CX = W / 2;                              /* se corre según lo que midan los nombres de cada lado (en inglés, «Intermediate») */
  const medidor = document.createElement('canvas').getContext('2d');
  const punto = (ang, r) => [CX + r * Math.sin(ang), CY - r * Math.cos(ang)];
  const r1 = v => Math.round(v * 10) / 10;

  function dibujarTorta(fig) {
    const def = TORTAS[fig.dataset.torta];
    if (!def || !def.filas.length || fig.querySelector('svg')) return;
    const cifras = fig.dataset.cifras === 'si';
    const filas = def.filas.slice().sort((a, b) => b.f - a.f);
    const total = filas.reduce((a, f) => a + f.f, 0);
    const svg = M.svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'g3-torta-svg', role: 'img' }, fig);
    medidor.font = '400 34px "IBM Plex Sans", Arial, sans-serif';
    const lados = [R, R];
    filas.reduce((a, f) => {
      const med = a + f.f / total * Math.PI, s = Math.sin(med), w = medidor.measureText(M.t(f.categoria)).width, i = s > 0 ? 1 : 0;
      if (Math.abs(s) >= 0.2) lados[i] = Math.max(lados[i], Math.abs(s) * (R + 12) + w);
      return a + f.f / total * 2 * Math.PI;
    }, 0);
    CX = r1(lados[0] + (W - lados[0] - lados[1]) / 2);
    let a0 = 0;
    filas.forEach(f => {
      const k = clave(f.categoria), a1 = a0 + f.f / total * 2 * Math.PI, med = (a0 + a1) / 2;
      const [x0, y0] = punto(a0, R), [x1, y1] = punto(a1, R), grande = a1 - a0 > Math.PI ? 1 : 0;
      const g = M.svg('g', { class: `g3-sector s-${k} tono-${def.tonos[k] || 'tinta'}` }, svg);
      M.svg('path', { d: `M${CX},${CY} L${r1(x0)},${r1(y0)} A${R},${R} 0 ${grande} 1 ${r1(x1)},${r1(y1)} Z` }, g);
      const [tx, ty] = punto(med, R + 12), s = Math.sin(med);
      const t = M.svg('text', { x: r1(tx), y: r1(ty + 12), 'text-anchor': Math.abs(s) < 0.2 ? 'middle' : (s > 0 ? 'start' : 'end') }, g);
      t.textContent = M.t(f.categoria);
      if (cifras) {
        const [cx, cy] = punto(med, R * 0.56);
        const c = M.svg('text', { x: r1(cx), y: r1(cy + 12), 'text-anchor': 'middle', class: 'g3-cifra' }, g);
        c.textContent = f.pct;
      }
      a0 = a1;
    });
  }

  M.diapositiva('g3-torta', {
    preparar(el) { el.querySelectorAll('figure.g3-torta').forEach(dibujarTorta); }
  });

  /* ---------- D16: en un eje angosto, el nombre del eje va al inicio para no tocar «Datos de ejemplo» ---------- */
  M.diapositiva('g3-d16', {
    preparar(el) {
      const ne = el.querySelector('#g3-d16-hist text.nombre-eje'), eje = el.querySelector('#g3-d16-hist line.eje');
      if (ne && eje) { ne.setAttribute('x', eje.getAttribute('x1')); ne.setAttribute('text-anchor', 'start'); ne.classList.add('inicio'); }
      /* «Datos de ejemplo» sube al renglón del nombre del grupo: así el eje cierra la figura y queda más alto para las barras */
      const rot = el.querySelector('#g3-d16-hist text.rotulo-datos'), nom = [...el.querySelectorAll('#g3-d16-hist text')].find(t => t.textContent.trim() === window.Motor.t('Redes'));
      if (rot && nom) rot.setAttribute('y', nom.getAttribute('y'));
    }
  });

  /* de una variable a dos: el caso, las frases y, en su lugar, el árbol de dos variables */
  const salen = (el, tl, s) => { if (!M.leyendo) tl.to([...el.querySelectorAll(s)], { opacity: 0, duration: .35 }, 0); };
  M.diapositiva('grupos-cruce', {
    entrada(el) { gsap.set([...el.querySelectorAll('.cz-caso-caja, .cz-frases, .cz-linea-caja')], { opacity: 1 }); },
    pasos: { 2: (el, tl) => salen(el, tl, '.cz-caso-caja'), 6: (el, tl) => salen(el, tl, '.cz-frases, .cz-linea-caja') }
  });
})();
