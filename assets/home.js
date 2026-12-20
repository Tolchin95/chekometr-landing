(() => {
  'use strict';

  // The full example lives in HTML; JavaScript adds navigation and purchase selection.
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
    const points = [...demo.querySelectorAll('[data-chart-point]')];
    const plot = demo.querySelector('[data-fuel-plot]');
    const guide = demo.querySelector('[data-fuel-guide]');
    const selectPurchase = index => {
      const button = purchases[index];
      purchases.forEach((other, i) => other.setAttribute('aria-pressed', String(i === index)));
      points.forEach((point, i) => { point.dataset.selected = String(i === index); });
      annotation.textContent = button.dataset.description;
      demo.querySelector('[data-fuel-date]').textContent = button.dataset.date;
      demo.querySelector('[data-fuel-price]').textContent = button.dataset.price.replace('.', ',');
      demo.querySelector('[data-fuel-change]').textContent = button.dataset.change;
      demo.querySelector('[data-fuel-baseline]').hidden = index === 0;
      guide.style.left = points[index].style.left;
    };
    purchases.forEach((button, index) => {
      button.hidden = false;
      button.addEventListener('click', () => selectPurchase(index));
      button.addEventListener('keydown', event => {
        let next;
        if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = purchases.length - 1;
        else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = Math.min(index + 1, purchases.length - 1);
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = Math.max(index - 1, 0);
        else return;
        event.preventDefault();
        selectPurchase(next);
        purchases[next].focus({ preventScroll: true });
      });
    });
    plot.addEventListener('click', event => {
      const rect = plot.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width * 100;
      const index = points.reduce((nearest, point, i) =>
        Math.abs(parseFloat(point.style.left) - x) < Math.abs(parseFloat(points[nearest].style.left) - x) ? i : nearest, 0);
      selectPurchase(index);
    });
    demo.querySelector('.fuel-chart-hint').hidden = false;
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
