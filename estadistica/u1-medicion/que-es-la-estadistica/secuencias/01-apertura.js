/* 01-apertura.js: lo que no es declarativo en D2 a D5 (sueltas).
   D2 · el subrayado que pasa de un pasaje de Wells al otro (receta cita-subrayado) y el resto de la cita al 60 %.
   D3 a D5 · GAP-local: la lámina abre a página completa y en el paso 1 se encoge (TRANSFORMAR) a la franja de la
        izquierda, donde se queda (también en el PDF; la franja es el estado del CSS).
   D3 · pasos 4 y 6: se apaga el recuadro de CONTENER del paso anterior.
   D4 · paso 4: las dos primeras viñetas bajan al 60 %.
   D5 · paso 5: el recuadro de «la pareja» (contorno de CSS, sin mover el texto); paso 6: la escalera vuelve al 100 %.
   Valores absolutos (fromTo, set); sin globales ni temporizadores. */
(() => {
'use strict';
const M = window.Motor;
if (!M || !M.diapositiva || !window.gsap) return;
const A = M.anim;

/* ---------- la lámina que se encoge a una franja ---------- */
const PAGINA = { left: 0, top: 0, width: 1920, height: 1080, borderRadius: 0, '--ap-lv': 1 };
const FRANJA = { left: 140, top: 270, width: 240, height: 710, borderRadius: 6, '--ap-lv': 0 };
const lamina = el => el.querySelector(':scope > .ap-lamina');
const conFranja = (id, extra = {}) => M.diapositiva(id, {
  entrada(el, tl) { tl.set(lamina(el), PAGINA, 0); const m = el.querySelector('.ap-marco'); if (m) tl.set(m, { '--ap-m': 0 }, 0); },
  pasos: Object.assign({
    1: (el, tl) => { tl.fromTo(lamina(el), PAGINA, Object.assign({}, FRANJA, { duration: .9, ease: 'power2.inOut', immediateRender: false }), 0); }
  }, extra)
});

/* ---------- D2: el subrayado de la cita ---------- */
M.diapositiva('apertura-d2', {
  entrada(el, tl) {
    const q = el.querySelector('.ap-cita'), [p1, p2] = el.querySelectorAll('.ap-pas');
    tl.set(q, { '--ap-velo': 0 }, 0);
    tl.set([p1, p2], { '--ap-pv': 0, backgroundSize: '0% 4px' }, 0);
  },
  pasos: {
    1: (el, tl) => { A.atenuar(el.querySelector('.pregunta'), tl, 0); },
    2: (el, tl) => {
      const q = el.querySelector('.ap-cita'), [p1, p2] = el.querySelectorAll('.ap-pas');
      tl.fromTo(q, { '--ap-velo': 0 }, { '--ap-velo': 1, duration: .45, immediateRender: false }, 0);
      tl.fromTo(p2, { '--ap-pv': 0 }, { '--ap-pv': 1, duration: .45, immediateRender: false }, 0);
      tl.fromTo(p1, { backgroundSize: '0% 4px' }, { backgroundSize: '100% 4px', duration: .8, ease: 'power2.inOut', immediateRender: false }, .2);
    },
    3: (el, tl) => {
      const [p1, p2] = el.querySelectorAll('.ap-pas');
      tl.fromTo(p1, { '--ap-pv': 0, backgroundSize: '100% 4px' }, { '--ap-pv': 1, backgroundSize: '0% 4px', duration: .45, immediateRender: false }, 0);
      tl.fromTo(p2, { '--ap-pv': 1 }, { '--ap-pv': 0, duration: .45, immediateRender: false }, 0);
      tl.fromTo(p2, { backgroundSize: '0% 4px' }, { backgroundSize: '100% 4px', duration: .8, ease: 'power2.inOut', immediateRender: false }, .25);
    },
    4: (el, tl) => {
      const q = el.querySelector('.ap-cita'), [p1] = el.querySelectorAll('.ap-pas');
      tl.fromTo(q, { '--ap-velo': 1 }, { '--ap-velo': 0, duration: .5, immediateRender: false }, 0);
      tl.fromTo(p1, { '--ap-pv': 1, backgroundSize: '0% 4px' }, { '--ap-pv': 0, backgroundSize: '100% 4px', duration: .6, immediateRender: false }, 0);
    }
  }
});

/* ---------- D3 a D5 ---------- */
/* D3: CONTENER dibuja el recuadro de los paneles en la capa; se apaga en el paso siguiente (no se retira con data-sale) */
const apagarRecuadros = (el, tl) => {
  const r = [...el.querySelectorAll('[data-v-creado]')];
  if (r.length) tl.to(r, { opacity: 0, duration: .3 }, 0);
};
conFranja('apertura-d3', { 4: apagarRecuadros, 6: apagarRecuadros });
conFranja('apertura-d4', {
  4: (el, tl) => { A.atenuar([...el.querySelectorAll('.ap-t1, .ap-t2')], tl, 0); }
});
conFranja('apertura-d5', {
  5: (el, tl) => { tl.fromTo(el.querySelector('.ap-marco'), { '--ap-m': 0 }, { '--ap-m': 1, duration: .5, immediateRender: false }, .5); },
  6: (el, tl) => { tl.to([...el.querySelectorAll('.ap-escalera > li')], { opacity: 1, duration: .45 }, 0); }
});
})();
