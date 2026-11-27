(() => {
  const controls = document.querySelector('.projection-options');
  const panel = document.getElementById('terrainPanel');
  const image = document.getElementById('terrainImage');
  const sculpture = document.getElementById('heroArt');
  const status = document.getElementById('webglStatus');
  const studies = {
    relief: {
      title: 'Signal terrain', number: 'Fig. 01',
      alt: 'Fine contour lines rise into twin peaks beneath a striped sun.'
    },
    plan: {
      title: 'Contour plan', number: 'Fig. 02',
      alt: 'The same terrain from above, with rings enclosing each summit and a highlighted contour marking one elevation.'
    }
  };
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-study]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    const view = button.dataset.study;
    const showSculpture = view === 'sculpture';
    sculpture.hidden = !showSculpture;
    status.hidden = !showSculpture;
    panel.hidden = showSculpture;
    controls.querySelectorAll('button').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    if (showSculpture) {
      document.dispatchEvent(new Event('portfolio:sculpture'));
    } else {
      const study = studies[view];
      image.src = './assets/art/terrain-' + view + '.webp';
      image.alt = study.alt;
      document.getElementById('plateTitle').textContent = study.title;
      document.getElementById('plateNumber').textContent = study.number;
    }
  });
  controls.hidden = false;
})();
