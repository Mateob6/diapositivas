/* apariencia.js: el color y el fondo de la clase (decisión del 30 nov 2026).
   Quien ve la clase elige en el menú «Apariencia» de la portada una pareja de color (principal = foco y X,
   secundario = Y), un fondo (claro u oscuro) o sus propios colores. El motor calcula los 13 tonos de paleta.css para
   ese fondo (en OKLCH), corrige la luminosidad hasta el contraste AA y avisa si X e Y se confunden con daltonismo.
   - La clase abre con la paleta de su curso: <html data-paleta="pareja fondo">, que pone clase.py desde cursos.json.
   - El navegador recuerda la elección (para todas las clases del mismo sitio); «Restablecer» vuelve a la del curso.
   - ?color=…&fondo=… la fuerza sin guardarla (revisión, PDF, laboratorio); ?oscuro pone el fondo carbón y ?claro un
     fondo claro.
   - 17 dic: si la clase tiene variantes con data-preferencia="programa" (interaccion.js, «Variantes con botón»), el menú
     suma la fila «Programa» con los programas de la clase; elegir uno cambia todas las pestañas y se guarda igual.
   Va antes de motor.js: aplica la paleta al cargar, y motor.js arma el menú en la portada (Apariencia.menu).
   Sin DOM (node) solo exporta el cálculo, para probarlo. */
(function () {
'use strict';

/* ---------- color: sRGB, contraste WCAG, OKLab/OKLCH ---------- */
const rgb = h => { h = String(h).replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join('');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255); };
const hexa = c => '#' + c.map(x => Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const lin = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
const delin = c => { c = Math.max(0, Math.min(1, c)); return c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055; };
const lum = h => { const [r, g, b] = rgb(h).map(lin); return .2126 * r + .7152 * g + .0722 * b; };
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
function oklab(h) {
  const [r, g, b] = rgb(h).map(lin);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b);
  const m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b);
  const s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [.2104542553 * l + .7936177850 * m - .0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + .4505937099 * s,
          .0259040371 * l + .7827717662 * m - .8086757660 * s];
}
function rgbLab(L, a, b) {
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3,
        s = (L - .0894841775 * a - 1.2914855480 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
          -.0041960863 * l - .7034186147 * m + 1.7076147010 * s];
}
const lch = h => { const [L, a, b] = oklab(h); return [L, Math.hypot(a, b), Math.atan2(b, a)]; };
/* OKLCH → hex, bajando el croma hasta que quepa en sRGB */
function deLch(L, C, H) {
  for (let k = 0; k < 60; k++) {
    const c = rgbLab(L, C * Math.cos(H), C * Math.sin(H));
    if (c.every(x => x >= -1e-4 && x <= 1.0001)) return hexa(c.map(delin));
    C *= .95;
  }
  return hexa(rgbLab(L, 0, 0).map(delin));
}
/* t de a y 1 − t de b, en OKLab */
const mezclar = (a, b, t) => { const A = oklab(a), B = oklab(b); return hexa(rgbLab(...A.map((p, i) => t * p + (1 - t) * B[i])).map(delin)); };
const conL = (h, L, cmax) => { const [, C, H] = lch(h); return deLch(L, cmax == null ? C : Math.min(C, cmax), H); };
/* mueve la luminosidad (paso < 0 oscurece, > 0 aclara) hasta el contraste pedido */
function hastaContraste(h, fondo, minimo, paso) {
  let [L, C, H] = lch(h), x = h;
  for (let k = 0; k < 100; k++) {
    x = deLch(L, C, H);
    if (contraste(x, fondo) >= minimo) return x;
    L = Math.max(0, Math.min(1, L + paso));
  }
  return x;
}

/* ---------- daltonismo (Machado et al., 2009, severidad 1) y distancia ΔE (CIELAB) ---------- */
const CVD = [
  [[.152286, 1.052583, -.204868], [.114503, .786281, .099216], [-.003882, -.048116, 1.051998]],   /* protanopía */
  [[.367322, .860646, -.227968], [.280085, .672501, .047413], [-.011820, .042940, .968881]],      /* deuteranopía */
  [[1.255528, -.076749, -.178779], [-.078411, .930809, .147602], [.004733, .691367, .303900]],    /* tritanopía */
];
const simular = (h, m) => { const v = rgb(h).map(lin); return hexa(m.map(f => delin(f[0] * v[0] + f[1] * v[1] + f[2] * v[2]))); };
function cielab(h) {
  const [r, g, b] = rgb(h).map(lin);
  const X = (.4124 * r + .3576 * g + .1805 * b) / .95047, Y = .2126 * r + .7152 * g + .0722 * b, Z = (.0193 * r + .1192 * g + .9505 * b) / 1.08883;
  const f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}
const de = (a, b) => { const A = cielab(a), B = cielab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
/* qué tan distintos ven X e Y quienes tienen daltonismo: el menor ΔE de los tres tipos (20 o más se distingue bien) */
const distincion = (x, y) => Math.min(...CVD.map(m => de(simular(x, m), simular(y, m))));

/* ---------- las muestras ---------- */
/* Las parejas (30 nov, versión 3, pedido del docente: «más vistosas, deja una sola para daltonismo»).
   - Las vivas parten de la paleta de Tailwind CSS (tonos 500-600, hechos para pantalla y texto): el trazo conserva su
     tono y su saturación y solo se oscurece lo justo para el contraste, y los rellenos van con toda la saturación que cabe.
   - «Para daltonismo» es la de Okabe e Ito (bermellón y azul, la más citada), con la luminosidad separada para que X e Y
     se distingan también en gris.
   - «Terracota y azul» es la de siempre (la de los cursos hoy), también con la luminosidad separada. */
const PAREJAS = {   /* nombre: [rótulo, principal = foco y X, secundario = Y, fuente, modo] */
  terracota: ['Terracota y azul', '#A8431F', '#2F6178', 'la del sistema', 'separado'],
  magenta: ['Magenta y azul', '#DB2777', '#2563EB', 'Tailwind', 'vivo'],
  naranja: ['Naranja y violeta', '#EA580C', '#7C3AED', 'Tailwind', 'vivo'],
  esmeralda: ['Esmeralda y fucsia', '#059669', '#C026D3', 'Tailwind', 'vivo'],
  rojo: ['Rojo y celeste', '#DC2626', '#0284C7', 'Tailwind', 'vivo'],
  indigo: ['Índigo y ámbar', '#4F46E5', '#F59E0B', 'Tailwind', 'vivo'],
  frambuesa: ['Frambuesa y turquesa', '#E11D48', '#0D9488', 'Tailwind', 'vivo'],
  daltonismo: ['Para daltonismo', '#D55E00', '#0072B2', 'Okabe e Ito', 'separado'],
};
/* Para proyectar, el texto oscuro sobre un fondo claro se lee mejor que al revés, y un crema o un azul pálido deslumbran
   menos que el blanco; los oscuros quedan para quien los prefiera en pantalla. */
const FONDOS = {
  crema: ['Crema', '#FBF8F4'], azulpalido: ['Azul pálido', '#EBF1F7'], blanco: ['Blanco', '#FFFFFF'], marfil: ['Marfil', '#F7F1E3'],
  gris: ['Gris cálido', '#F1EFEC'], arena: ['Arena', '#ECE4D6'],
  carbon: ['Carbón', '#1D1B22'], noche: ['Azul noche', '#13202C'], pizarra: ['Pizarra', '#1E2A25'],
};
const esOscuro = f => oklab(f)[0] < .5;
/* ---------- los 13 tonos de una combinación ---------- */
/* los tonos de la pareja para el fondo F (30 nov, versión 2): se respeta la luminosidad natural de cada tono. El más
   claro de la pareja (naranja, ámbar, rosa) queda claro y el otro (azul, índigo) profundo, con una separación fija, para
   que X e Y se distingan también sin color (proyector lavado, fotocopia, daltonismo). Después se asegura el contraste. */
const META = { claro: { trazo: [.58, .36], relleno: [.87, .72] }, oscuro: { trazo: [.84, .66], relleno: [.52, .38] } };
function par(P, S, F, oscuro, modo) {
  const m = META[oscuro ? 'oscuro' : 'claro'], pClaro = lch(P)[0] >= lch(S)[0], paso = oscuro ? .01 : -.01, mt = oscuro ? .14 : .13;
  return [P, S].map((base, i) => {
    const k = (i === 0) === pClaro ? 0 : 1;                       /* 0 = el más claro de la pareja, 1 = el más profundo */
    /* «separado» (daltonismo): metas de luminosidad; «vivo»: el tono y la saturación del color, oscurecido o aclarado solo
       lo justo para el contraste, y rellenos con toda la saturación que quepa */
    const vivo = modo === 'vivo';
    let texto = hastaContraste(vivo ? (oscuro ? conL(base, Math.max(lch(base)[0], .72)) : base) : conL(base, m.trazo[k]), F, 4.6, paso);
    let tinte = mezclar(texto, F, mt);
    for (let j = 0; j < 60 && contraste(texto, tinte) < 4.5; j++) { texto = conL(texto, lch(texto)[0] + paso); tinte = mezclar(texto, F, mt); }
    const relleno = vivo ? conL(base, oscuro ? .50 : .80, .37) : conL(base, m.relleno[k], oscuro ? .12 : .17);
    return [texto, relleno, mezclar(texto, F, oscuro ? .36 : .38), tinte];
  });
}

/* un fondo propio se lleva a un claro o un oscuro tranquilos (así la tinta siempre se lee) */
function fondoTranquilo(f) {
  const [L, C, H] = lch(f);
  return L < .5 ? deLch(Math.min(L, .30), Math.min(C, .05), H) : deLch(Math.max(L, .90), Math.min(C, .045), H);
}
function tonos(P, S, F, modo = 'vivo') {
  const osc = esOscuro(F), [Lf, Cf, Hf] = lch(F);
  let v;
  if (!osc) v = { tinta: hastaContraste(F === '#FFFFFF' ? '#1E1B25' : '#2A2633', F, 7, -.01), 'tinta-2': hastaContraste('#5E5866', F, 6, -.01),
                  linea: deLch(Lf - .085, Math.min(Cf + .012, .03), Hf), 'sobre-principal': '#FFFFFF', mezcla: 'multiply' };
  else v = { tinta: deLch(.94, .008, Hf), 'tinta-2': hastaContraste(deLch(.76, .02, Hf), F, 7, .01),
             linea: deLch(Lf + .1, Cf, Hf), 'sobre-principal': F, mezcla: 'screen' };
  const [p, s] = par(P, S, F, osc, modo);
  /* sobre los rellenos solo va tinta: se mueven hasta que la tinta se lea (4,5) */
  [p, s].forEach(t => { for (let j = 0; j < 40 && contraste(v.tinta, t[1]) < 4.5; j++) t[1] = conL(t[1], lch(t[1])[0] + (osc ? -.01 : .01)); });
  return { fondo: F, ...v, principal: p[0], 'principal-relleno': p[1], 'principal-medio': p[2], 'principal-tinte': p[3],
           secundario: s[0], 'secundario-relleno': s[1], 'secundario-medio': s[2], 'secundario-tinte': s[3] };
}
/* estado → tonos: {color, fondo} de las muestras, o {propia: {x, y, f}} */
function paleta(e) {
  if (e.propia) return tonos(e.propia.x, e.propia.y, fondoTranquilo(e.propia.f));
  return tonos(PAREJAS[e.color][1], PAREJAS[e.color][2], FONDOS[e.fondo][1], PAREJAS[e.color][4]);
}

const A = { PAREJAS, FONDOS, paleta, tonos, contraste, distincion, esOscuro, fondoTranquilo };
if (typeof module !== 'undefined' && module.exports) module.exports = A;
if (typeof document === 'undefined') return;

/* ---------- el estado: la del curso, lo guardado o lo que fuerza la dirección ---------- */
const CLAVE = 'motor-apariencia';
const raiz = document.documentElement;
const q = new URLSearchParams(location.search);
/* el estilo de la clase: <html data-estilo="lados"> (motor/estilo-lados.css, 22 dic). ?estilo=lados lo prueba en cualquier clase y
   ?estilo=no lo quita, sin guardar nada */
if (q.has('estilo')) { if (['', 'no'].includes(q.get('estilo'))) delete raiz.dataset.estilo; else raiz.dataset.estilo = q.get('estilo'); }
const valido = e => e && (e.propia ? ['x', 'y', 'f'].every(k => /^#[0-9a-f]{6}$/i.test(e.propia[k] || '')) : PAREJAS[e.color] && FONDOS[e.fondo]);
const curso = (() => {
  const [color, fondo] = String(raiz.dataset.paleta || '').trim().split(/\s+/);
  return { color: PAREJAS[color] ? color : 'terracota', fondo: FONDOS[fondo] ? fondo : 'crema' };
})();
const leerGuardado = () => { try { const e = JSON.parse(localStorage.getItem(CLAVE) || 'null'); return valido(e) ? e : null; } catch (err) { return null; } };
function inicial() {
  let e = leerGuardado();
  if (!e) {
    let viejo = null; try { viejo = localStorage.getItem('motor-tema'); } catch (err) { /* sin almacenamiento */ }
    e = { ...curso, ...(viejo === 'oscuro' && !esOscuro(FONDOS[curso.fondo][1]) ? { fondo: 'carbon' } : {}) };
  }
  if (q.has('color') || q.has('fondo')) e = { color: PAREJAS[q.get('color')] ? q.get('color') : (e.color || curso.color),
                                                fondo: FONDOS[q.get('fondo')] ? q.get('fondo') : (e.fondo || curso.fondo) };
  if (FONDOS[q.get('fondo')]) return e;     /* un fondo pedido en la dirección gana sobre ?oscuro y ?claro */
  if (q.has('oscuro')) e = { color: e.color || curso.color, fondo: 'carbon' };
  else if (q.has('claro')) e = { color: e.color || curso.color, fondo: esOscuro(FONDOS[curso.fondo][1]) ? 'crema' : curso.fondo };
  return e;
}
let estado = inicial();

function aplicar(e) {
  const t = paleta(e), osc = esOscuro(t.fondo);
  Object.entries(t).forEach(([k, v]) => raiz.style.setProperty('--' + k, v));
  raiz.style.colorScheme = osc ? 'dark' : 'light';
  raiz.dataset.tema = osc ? 'oscuro' : 'claro';
  raiz.dataset.color = e.propia ? 'propia' : e.color;
  raiz.dataset.fondo = e.propia ? 'propio' : e.fondo;
  document.dispatchEvent(new CustomEvent('motor:apariencia', { detail: { estado: e, tonos: t } }));
}
function guardar(e) { try { if (e) localStorage.setItem(CLAVE, JSON.stringify(e)); else localStorage.removeItem(CLAVE); } catch (err) { /* sin almacenamiento */ } }
A.estado = () => ({ ...estado });
A.curso = () => ({ ...curso });
A.elegir = cambios => {
  const base = estado.propia ? { color: estado.color || curso.color, fondo: estado.fondo || curso.fondo } : { color: estado.color, fondo: estado.fondo };
  estado = cambios.propia ? { ...base, propia: cambios.propia } : { ...base, ...cambios };
  guardar(estado); aplicar(estado);
};
A.restablecer = () => { estado = { ...curso }; guardar(null); aplicar(estado); };
aplicar(estado);

/* ---------- el menú de la portada (lo llama motor.js con sus textos y su cambio de idioma) ---------- */
A.menu = (caja, op) => {
  const t = op.t || (s => s);
  const crear = (tag, props = {}, ...hijos) => { const n = Object.assign(document.createElement(tag), props); n.append(...hijos); return n; };
  const boton = crear('button', { type: 'button', className: 'boton-portada boton-apariencia' },
    crear('span', { className: 'icono-apariencia' }), crear('span', { textContent: t('Apariencia') }));
  boton.setAttribute('aria-haspopup', 'true'); boton.setAttribute('aria-expanded', 'false');
  const panel = crear('div', { className: 'apariencia-panel', hidden: true });
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', t('Apariencia'));
  ['click', 'pointerdown', 'mousedown', 'touchstart', 'wheel', 'keydown'].forEach(ev => panel.addEventListener(ev, e => {
    e.stopPropagation(); if (ev === 'keydown' && e.key === 'Escape') cerrar();
  }));
  const abrir = () => { dibujar(); panel.hidden = false; boton.setAttribute('aria-expanded', 'true'); };
  const cerrar = () => { panel.hidden = true; boton.setAttribute('aria-expanded', 'false'); };
  boton.addEventListener('click', e => { e.stopPropagation(); panel.hidden ? abrir() : cerrar(); boton.blur(); });
  document.addEventListener('click', e => { if (!panel.hidden && !caja.contains(e.target)) cerrar(); });
  document.addEventListener('keydown', e => { if (!panel.hidden && e.key === 'Escape') cerrar(); });

  const fila = (rotulo, actual, ...cosas) => crear('div', { className: 'apariencia-fila' },
    crear('p', { className: 'rotulo' }, crear('span', { textContent: rotulo }), crear('span', { className: 'actual', textContent: actual || '' })),
    crear('div', { className: 'apariencia-opciones' }, ...cosas));
  function dibujar() {
    const e = estado, t0 = paleta(e), F = t0.fondo, osc = esOscuro(F);
    panel.replaceChildren();
    /* idioma */
    const idioma = ['es', 'en'].map(l => {
      const b = crear('button', { type: 'button', className: 'apariencia-texto', textContent: l === 'es' ? 'Español' : 'English', lang: l });
      b.setAttribute('aria-pressed', String((op.en ? 'en' : 'es') === l));
      b.addEventListener('click', () => { if ((op.en ? 'en' : 'es') !== l && op.idioma) op.idioma(); });
      return b;
    });
    panel.append(fila(t('Idioma'), '', ...idioma));
    /* programa (17 dic): solo si la clase tiene variantes con data-preferencia="programa" (interaccion.js); lista los
       programas que hay en la clase y cambia todas a la vez (la misma preferencia guardada de las pestañas) */
    const V = window.Motor && window.Motor.variantes;
    const progs = V && V.opciones ? V.opciones('programa') : [];
    if (progs.length) {
      const ahora = V.actual('programa');
      const bs = progs.map(p => {
        const b = crear('button', { type: 'button', className: 'apariencia-texto', textContent: p.rotulo });
        b.setAttribute('aria-pressed', String(p.valor === ahora));
        b.addEventListener('click', () => { V.elegir('programa', p.valor); dibujar(); });
        return b;
      });
      panel.append(fila(t('Programa'), '', ...bs));
    }
    /* color: cada muestra con su pareja calculada para el fondo de ahora */
    const parejas = Object.entries(PAREJAS).flatMap(([k, [nombre, P, S]]) => {
      const x = e.propia ? tonos(P, S, F, PAREJAS[k][4]) : paleta({ color: k, fondo: e.fondo });
      const b = crear('button', { type: 'button', className: 'apariencia-muestra', title: t(nombre) });
      b.style.background = `linear-gradient(90deg, ${x.principal} 50%, ${x.secundario} 50%)`;
      b.setAttribute('aria-label', t(nombre)); b.setAttribute('aria-pressed', String(!e.propia && e.color === k));
      b.addEventListener('click', () => { A.elegir({ color: k }); dibujar(); });
      return k === 'daltonismo' ? [crear('span', { className: 'sep' }), b] : [b];
    });
    panel.append(fila(t('Color'), e.propia ? t('Personalizado') : t(PAREJAS[e.color][0]), ...parejas));
    /* fondo: claros y oscuros */
    const fondos = [];
    Object.entries(FONDOS).forEach(([k, [nombre, f]], i, todos) => {
      if (i && esOscuro(f) && !esOscuro(todos[i - 1][1][1])) fondos.push(crear('span', { className: 'sep' }));
      const b = crear('button', { type: 'button', className: 'apariencia-muestra apariencia-fondo', title: t(nombre) });
      b.style.background = f;
      b.setAttribute('aria-label', t(nombre)); b.setAttribute('aria-pressed', String(!e.propia && e.fondo === k));
      b.addEventListener('click', () => { A.elegir({ fondo: k }); dibujar(); });
      fondos.push(b);
    });
    panel.append(fila(t('Fondo'), e.propia ? t('Personalizado') : t(FONDOS[e.fondo][0]), ...fondos));
    /* personalizar: tres selectores libres; el motor corrige el contraste y avisa si X e Y se confunden */
    const base = e.propia || { x: PAREJAS[e.color][1], y: PAREJAS[e.color][2], f: FONDOS[e.fondo][1] };
    const aviso = crear('p', { className: 'apariencia-aviso' });
    const revisarAviso = () => {
      const x = paleta(estado);
      aviso.textContent = distincion(x.principal, x.secundario) < 20 ? t('Con daltonismo, X e Y se parecen. Prueba tonos más distintos.') : '';
    };
    const selector = (k, rotulo) => {
      const i = crear('input', { type: 'color', value: base[k].toLowerCase() });
      i.addEventListener('input', () => { const p = { ...(estado.propia || base), [k]: i.value.toUpperCase() }; A.elegir({ propia: p }); revisarAviso(); });
      i.addEventListener('change', () => dibujar());
      return crear('label', {}, i, crear('span', { textContent: rotulo }));
    };
    const propia = crear('details', { className: 'apariencia-propia', open: !!e.propia },
      crear('summary', { textContent: t('Personalizar') }),
      crear('div', { className: 'apariencia-opciones' }, selector('x', t('Foco y X')), selector('y', 'Y'), selector('f', t('Fondo'))),
      aviso);
    panel.append(propia);
    revisarAviso();
    const rest = crear('button', { type: 'button', className: 'apariencia-texto apariencia-restablecer', textContent: t('Restablecer') });
    rest.addEventListener('click', () => { A.restablecer(); dibujar(); });
    panel.append(rest);
    panel.classList.toggle('sobre-oscuro', osc);
  }
  caja.append(boton, panel);
  if (q.has('apariencia')) abrir();     /* ?apariencia abre el menú (para revisarlo en captura) */
  return boton;
};

window.Apariencia = A;
})();
