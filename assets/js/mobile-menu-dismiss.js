(() => {
  const panel = document.getElementById('navbar-content');
  const toggle = document.querySelector('#navbar-main button[aria-controls="navbar-content"]');
  if (!panel || !toggle) return;

  const collapse = $(panel);
  const hide = () => {
    if (!toggle.getClientRects().length) return;
    if (panel.contains(document.activeElement)) toggle.focus({preventScroll: true});
    collapse.collapse('hide');
  };

  document.addEventListener('click', event => {
    if (toggle.getAttribute('aria-expanded') !== 'true' ||
        !toggle.getClientRects().length ||
        panel.contains(event.target) || toggle.contains(event.target)) return;

    // Bootstrap ignores hide requests while the panel is opening.
    if (panel.classList.contains('collapsing')) {
      collapse.off('shown.bs.collapse.outsideClick').one('shown.bs.collapse.outsideClick', hide);
      return;
    }

    hide();
  }, {capture: true});
})();
