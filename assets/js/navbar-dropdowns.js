(() => {
  const navbar = document.querySelector('#navbar-main');
  if (!navbar) return;

  let active;

  for (const trigger of navbar.querySelectorAll('.dropdown > [data-toggle="dropdown"]')) {
    const dropdown = trigger.parentElement;
    const menu = dropdown.querySelector(':scope > .dropdown-menu');
    if (!menu) continue;

    const toggle = $(trigger);
    const entry = {trigger, menu, toggle};
    const activate = () => {
      if (active && active !== entry) active.toggle.dropdown('hide');
      active = entry;
    };

    trigger.setAttribute('aria-expanded', 'false');

    // Replace the shared navbar's hover timer for these dropdowns.
    $(dropdown)
      .on('mouseenter mouseleave', event => event.stopPropagation())
      .on('shown.bs.dropdown', activate)
      .on('hidden.bs.dropdown', () => {
        trigger.setAttribute('aria-expanded', 'false');
        if (active === entry) active = undefined;
      });

    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      activate();

      // Bootstrap's show method focuses the trigger. Preserve focus on hover.
      dropdown.classList.add('show');
      menu.classList.add('show');
      trigger.setAttribute('aria-expanded', 'true');
    });

    trigger.addEventListener('click', event => {
      const fromMouse = event.pointerType === 'mouse' ||
        (!event.pointerType && event.detail > 0 && matchMedia('(hover: hover)').matches);
      if (fromMouse && menu.classList.contains('show')) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, {capture: true});

    // Keep Bootstrap's keyboard, touch and outside-click behavior.
    toggle.dropdown();
  }

  document.addEventListener('pointermove', event => {
    if (!active || event.pointerType !== 'mouse') return;
    const {trigger, menu, toggle} = active;
    if (trigger.contains(event.target) || menu.contains(event.target) ||
        menu.contains(document.activeElement)) return;

    // Track the rectangle without covering the links underneath it.
    const panel = menu.getBoundingClientRect();
    const inGap = event.clientX >= panel.left && event.clientX <= panel.right &&
      event.clientY >= trigger.getBoundingClientRect().top && event.clientY <= panel.top;
    if (!inGap) toggle.dropdown('hide');
  });

  document.documentElement.addEventListener('pointerleave', event => {
    if (active && event.pointerType === 'mouse' && !active.menu.contains(document.activeElement)) {
      active.toggle.dropdown('hide');
    }
  });

  document.addEventListener('keydown', event => {
    if (active && event.key === 'Escape') {
      const {trigger, menu, toggle} = active;
      if (menu.contains(document.activeElement)) trigger.focus();
      toggle.dropdown('hide');
    }
  });
})();
