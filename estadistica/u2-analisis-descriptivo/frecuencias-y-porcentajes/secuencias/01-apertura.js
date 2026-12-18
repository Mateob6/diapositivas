/* 01-apertura.js: lógica de pasos y guías medidas para D2 a D6 (secuencia 01-apertura). */
(() => {
  'use strict';
  const M = window.Motor;
  if (!M || !window.gsap) return;

  const numAttr = (el, k) => parseFloat(el?.getAttribute(k) || '0') || 0;
  const dyRaiz = svg => {
    const g = svg?.querySelector('g.d-raiz');
    const m = (g?.getAttribute('transform') || '').match(/translate\(\s*[-\d.]+\s+([-\d.]+)\s*\)/);
    return m ? parseFloat(m[1]) : 0;
  };

  /* ---------- D2 · La pregunta de hoy ---------- */
  M.diapositiva('apertura-d2', {
    preparar(el) {
      const fig = el.querySelector('#d2-arbol');
      const svg = fig?.querySelector('svg.d-svg');
      const nota = el.querySelector('#d2-nota-hojas');
      if (!svg || !nota) return;

      const W = svg.viewBox.baseVal.width || numAttr(svg, 'width');
      const H = svg.viewBox.baseVal.height || numAttr(svg, 'height');
      if (!W || !H) return;

      const dy = dyRaiz(svg);
      const k = Math.min(1, 814 / H, 1640 / W);
      const x0 = 140, y0 = 176;

      /* Alinear el rótulo de la rama horizontal «Cuali y cuanti» con sus hermanos (+/- 16 px desde la caja) */
      svg.querySelectorAll('.r-tipodos-2 text.rotulo-rama').forEach(t => {
        t.setAttribute('x', (numAttr(t, 'x') + 16).toFixed(1));
      });

      /* el borde derecho del árbol: la caja del análisis de la hoja (hojas[].detalle, desde el 17 dic) o la hoja */
      const r1 = svg.querySelector('.h-cuali rect.detalle-hoja') || svg.querySelector('.h-cuali rect');
      const r3 = svg.querySelector('.h-cualicuali rect.detalle-hoja') || svg.querySelector('.h-cualicuali rect');
      if (!r1 || !r3) return;

      const xDer = x0 + (numAttr(r1, 'x') + numAttr(r1, 'width')) * k;
      const y1 = y0 + (numAttr(r1, 'y') + numAttr(r1, 'height') / 2 + dy) * k;
      const y3 = y0 + (numAttr(r3, 'y') + numAttr(r3, 'height') / 2 + dy) * k;
      const yMid = (y1 + y3) / 2;

      const xNota = Math.round(xDer + 40);
      const hNota = nota.offsetHeight || 72;
      nota.style.left = xNota + 'px';
      nota.style.top = Math.round(yMid - hNota / 2) + 'px';
      nota.style.maxWidth = (1780 - xNota) + 'px';

      const xCodo = Math.round(xDer + 20);
      const xini = Math.round(xDer + 6);
      const xFin = xNota - 8;
      const gx = xini, gy = Math.round(Math.min(y1, y3) - 4);
      const gw = Math.max(12, xFin - xini), gh = Math.max(12, Math.round(Math.max(y1, y3) - gy + 4));
      const guias = M.svg('svg', { class: 'ap-d2-guias', viewBox: `${gx} ${gy} ${gw} ${gh}`, 'aria-hidden': 'true' });
      guias.style.left = gx + 'px';
      guias.style.top = gy + 'px';
      guias.style.width = gw + 'px';
      guias.style.height = gh + 'px';
      guias.setAttribute('data-paso', '4');
      M.svg('path', {
        d: `M${xini} ${Math.round(y1)} H${xCodo} V${Math.round(y3)} H${xini} M${xCodo} ${Math.round(yMid)} H${xFin}`
      }, guias);
      el.appendChild(guias);
    },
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
          tl.fromTo(preg, { y: 0, fontSize: '64px' }, { y: -158, fontSize: '42px', duration: .75, ease: 'power2.inOut', immediateRender: false }, .05);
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

  /* ---------- D5 · Una variable o dos ---------- */
  M.diapositiva('apertura-d5', {
    preparar(el) {
      const fig = el.querySelector('#d5-arbol');
      const svg = fig?.querySelector('svg.d-svg');
      if (!svg) return;

      /* Dejar a la vista solo la primera bifurcación (raíz, ¿Cuántas variables?, ramas Una/Dos y sus dos cajas siguientes).
         18 dic: el árbol a escala K (antes 1:1) y toda la composición (árbol, frases y separador) en el centro óptico del
         espacio bajo la frase de entrada, como el motor centra el contenido; las notas de los pasos 4 y 6 van bajo cada
         rótulo, dentro de su bloque (en el árbol se montaban sobre la caja «Dos» cuando las cajas pasaron a tres líneas). */
      svg.querySelectorAll('g.hoja, g.r-tipouna-1, g.r-tipouna-2, g.r-tipodos-1, g.r-tipodos-2, g.r-tipodos-3').forEach(g => {
        g.style.display = 'none';
      });

      const dy = dyRaiz(svg);
      const rUna = svg.querySelector('.n-tipouna rect');
      const rDos = svg.querySelector('.n-tipodos rect');
      const rCuantas = svg.querySelector('.n-cuantas rect');
      if (!rUna || !rDos || !rCuantas) return;

      const tit = svg.querySelector('text.raiz-arbol');
      const yTit = tit ? numAttr(tit, 'y') + dy - 22 : (numAttr(rCuantas, 'y') + dy - 60);
      const yTopUna = numAttr(rUna, 'y') + dy;
      const yBotDos = numAttr(rDos, 'y') + numAttr(rDos, 'height') + dy;

      /* 18 dic: el rótulo de «Dos» (dos renglones desde la ronda 4: «Dos:» y «su relación») va bajo su rama; el recorte lo cuenta */
      const rotDos = [...svg.querySelectorAll('.r-cuantas-2 text.rotulo-rama')];
      const yBotRot = rotDos.length ? Math.max(...rotDos.map(t => numAttr(t, 'y'))) + dy + 14 : 0;
      const vbY = Math.max(0, Math.min(yTit, yTopUna) - 18);
      const vbH = (Math.max(yBotDos, yBotRot) + 18) - vbY;
      const vbW = numAttr(rUna, 'x') + numAttr(rUna, 'width') + 16;
      const K = Math.min(1.2, 760 / vbW);      /* hasta 1,2, sin pasar de 760 px de ancho (la columna de frases necesita el resto) */
      const anchoArbol = Math.ceil(vbW * K), altoArbol = vbH * K;

      svg.setAttribute('viewBox', `0 ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`);
      svg.setAttribute('width', anchoArbol);
      svg.setAttribute('height', altoArbol.toFixed(1));
      fig.style.width = anchoArbol + 'px';

      /* La columna de frases, a la derecha del árbol */
      const frases = el.querySelector('.ap-d5-frases');
      const b1 = el.querySelector('#d5-bloque-una');
      const b2 = el.querySelector('#d5-bloque-dos');
      const sep = el.querySelector('.ap-d5-sep');
      if (!frases || !b1 || !b2) return;
      const xFrases = 140 + anchoArbol + 72, anchoFrases = 1780 - xFrases;
      frases.style.left = xFrases + 'px';
      frases.style.width = anchoFrases + 'px';
      b1.style.width = b2.style.width = anchoFrases + 'px';

      /* Alturas dentro de la composición (0 = borde de arriba del árbol): cada bloque centrado en su rama */
      const yCentroUna = (numAttr(rUna, 'y') + numAttr(rUna, 'height') / 2 + dy - vbY) * K;
      const yCentroDos = (numAttr(rDos, 'y') + numAttr(rDos, 'height') / 2 + dy - vbY) * K;
      const h1 = b1.offsetHeight || 260;
      const h2 = b2.offsetHeight || 290;
      let t1 = Math.round(yCentroUna - h1 / 2);
      let t2 = Math.round(yCentroDos - h2 / 2);
      if (t2 < t1 + h1 + 64) {                 /* no caben alineados: se abren hacia arriba y hacia abajo por igual */
        const falta = t1 + h1 + 64 - t2;
        t1 -= Math.ceil(falta / 2);
        t2 += Math.floor(falta / 2);
      }
      const arriba = Math.min(0, t1), abajo = Math.max(altoArbol, t2 + h2), alto = abajo - arriba;

      /* El centro óptico: el espacio entre la frase de entrada y el borde útil (980 px), con hasta 120 px de aire de más
         abajo (motor.css, «centro óptico») */
      const intro = el.querySelector('.ap-d5-intro');
      const y0 = (intro ? intro.offsetTop + intro.offsetHeight : 300) + 48;
      const libre = 980 - y0 - alto;
      const y = Math.round(y0 + Math.max(0, (libre - Math.min(120, Math.max(0, libre))) / 2)) - arriba;

      fig.style.top = y + 'px';
      frases.style.top = y + 'px';
      frases.style.height = Math.ceil(abajo) + 'px';
      b1.style.top = t1 + 'px';
      b2.style.top = t2 + 'px';
      if (sep) {
        sep.style.setProperty('--x', xFrases + 'px');
        sep.style.setProperty('--ancho', anchoFrases + 'px');
        sep.style.setProperty('--y', Math.round(y + (t1 + h1 + t2) / 2) + 'px');
      }
    },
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
