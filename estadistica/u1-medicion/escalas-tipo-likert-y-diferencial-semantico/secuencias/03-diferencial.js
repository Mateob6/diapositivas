/* S3-diferencial: el pasaje de la cita de Corbetta (D7) se subraya cuando entra su viñeta (receta cita-subrayado). */
(() => {
  const M = window.Motor;
  if (!M) return;
  M.diapositiva('diferencial-d7', {
    entrada(el) { el.querySelector('.df-cita').classList.remove('df-sub'); },
    pasos: { 3: (el, tl) => tl.call(() => el.querySelector('.df-cita').classList.add('df-sub'), null, 0.3) }
  });
})();
