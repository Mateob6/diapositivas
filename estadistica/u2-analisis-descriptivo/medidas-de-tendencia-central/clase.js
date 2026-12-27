/* clase.js: lo propio de esta clase (figuras, simulaciones, actividades interactivas).
   Va después del motor. Cada diapositiva con código propio se registra por su id:

   Motor.diapositiva('id-de-la-section', {
     preparar(el) { },                // una vez, al cargar: construir el SVG
     entrada(el, tl) { },             // se suma a la entrada automática
     pasos: [ (el, tl) => { } ]       // pasos propios (o { 3: fn } para sumarse al paso 3)
   });

   Utilidades: Motor.anim (sube, aparece, dibujar, contar…), Motor.svg, Motor.flecha, Motor.fmt, Motor.color.
   Los datos van en datos/*.js (window.DATOS = …), porque fetch no funciona al abrir el archivo desde el disco.
   Si algo de aquí sirve para otras clases, se sube al motor central (diapositivas-web/motor/). */

/* El número que se vuelve punto (26 dic; D6 y «¿Qué medida usa todos los valores?»). Un <g> con el número suelto, en grande, y la bola con el
   número adentro. Todo se mueve con valores absolutos: Numeros.suelto(b) y Numeros.bola(b) dejan el estado; volar() lo anima. */
window.Numeros = (() => {
  const pon = (padre, t, a = {}, txt) => { const n = window.Motor.svg(t, a, padre); if (txt != null) n.textContent = txt; return n; };
  const crear = (svg, txt, { r = 26, letra = 28, grande = 56 } = {}) => {
    const g = pon(svg, 'g', { class: 'nu' }), c = pon(g, 'circle', { class: 'nu-c', r }), dentro = pon(g, 'text', { class: 'nu-dentro', style: `font-size: ${letra}px` }, txt), solo = pon(g, 'text', { class: 'nu-solo', style: `font-size: ${grande}px` }, txt);
    return { g, c, dentro, solo, decir(t) { dentro.textContent = solo.textContent = t; } };
  };
  const suelto = (b, x, y) => { gsap.set(b.g, { x, y, opacity: 1 }); gsap.set(b.c, { scale: 0, transformOrigin: '50% 50%' }); gsap.set(b.dentro, { opacity: 0 }); gsap.set(b.solo, { opacity: 1, scale: 1, transformOrigin: '50% 50%' }); };
  /* del aire a su lugar: se encoge mientras baja y, al tocar la recta, se vuelve bola */
  const volar = (tl, b, x, y, en, dura = .8) => {
    tl.to(b.g, { x, duration: dura, ease: 'power1.inOut' }, en).to(b.g, { y, duration: dura, ease: 'power2.in' }, en);
    tl.to(b.solo, { scale: .5, duration: dura, ease: 'power1.in' }, en).to(b.solo, { opacity: 0, duration: .12 }, en + dura - .1);
    tl.to(b.c, { scale: 1, duration: .3, ease: 'back.out(2)' }, en + dura - .1).to(b.dentro, { opacity: 1, duration: .15 }, en + dura);
  };
  return { pon, crear, suelto, volar };
})();
