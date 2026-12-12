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
