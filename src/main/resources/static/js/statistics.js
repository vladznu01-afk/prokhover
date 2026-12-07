if (typeof Element.prototype.animate === 'function') {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('.statistics-chart button').forEach(button => {
    const marks = [...button.closest('figure').querySelectorAll('.statistics-mark')];
    let running = [];
    button.hidden = false;

    const cancelAnimation = () => {
      running.forEach(animation => animation.cancel());
      running = [];
    };

    reducedMotion.addEventListener('change', cancelAnimation);
    button.addEventListener('click', () => {
      cancelAnimation();
      if (reducedMotion.matches) return;

      running = marks.map((mark, index) => {
        const transform = mark.classList.contains('statistics-bar') ? 'scaleY(0)' :
          mark.classList.contains('statistics-range') ? 'scaleX(0)' : 'none';
        return mark.animate([
          { opacity: 0, transform },
          { opacity: 1, transform: 'none' }
        ], {
          duration: 460,
          delay: Math.min(index * 125, 1000),
          easing: 'ease-out',
          fill: 'backwards'
        });
      });
    });
  });
}
