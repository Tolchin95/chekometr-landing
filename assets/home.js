(() => {
  'use strict';

  // The full example lives in HTML. JavaScript only adds step navigation.
  const demo = document.querySelector('[data-demo]');
  if (demo) {
    const tabs = [...demo.querySelectorAll('[data-step]')];
    const panels = [...demo.querySelectorAll('.demo-panel')];
    const show = (index, focusTab = false) => {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
      });
      panels.forEach((panel, i) => { panel.hidden = i !== index; });
      if (focusTab) tabs[index].focus({ preventScroll: true });
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => show(index));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else return;
        event.preventDefault();
        show(next, true);
      });
    });
    demo.querySelectorAll('[data-next]').forEach(button => {
      button.addEventListener('click', () => show(Number(button.dataset.next), true));
      button.hidden = false;
    });
    panels.forEach((panel, i) => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabs[i].id);
    });
    show(0);
    demo.querySelector('.demo-tabs').hidden = false;
    demo.classList.add('enhanced');

    const purchases = [...demo.querySelectorAll('[data-price]')];
    const annotation = demo.querySelector('[data-price-annotation]');
    const cursor = demo.querySelector('[data-chart-cursor]');
    purchases.forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        purchases.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
        annotation.textContent = button.dataset.description;
        cursor.setAttribute('cx', button.dataset.x);
        cursor.setAttribute('cy', button.dataset.y);
      });
    });
    demo.querySelectorAll('[data-static-price]').forEach(item => { item.hidden = true; });
  }

  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }
})();
