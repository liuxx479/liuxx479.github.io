(() => {
  'use strict';
  const simulations = [
    {file: 'halfdome-50.jpg', label: 'Lensed cosmic microwave background'},
    {file: 'halfdome-51.jpg', label: 'Projected matter density (κ)'},
    {file: 'halfdome-52.jpg', label: 'Thermal Sunyaev–Zel’dovich effect'},
    {file: 'halfdome-53.jpg', label: 'Kinetic Sunyaev–Zel’dovich effect'},
    {file: 'halfdome-54.jpg', label: 'Cosmic infrared background'}
  ];
  let current = -1;
  let request = 0;
  const image = document.getElementById('simulation-image');
  const label = document.getElementById('simulation-label');
  const change = document.getElementById('change-simulation');
  function showSimulation(index) {
    const token = ++request;
    const source = 'images/' + simulations[index].file;
    const preload = new Image();
    preload.onload = () => {
      if (token !== request) return;
      image.setAttribute('href', source);
      label.textContent = simulations[index].label;
      current = index;
    };
    preload.src = source;
  }
  showSimulation(Math.floor(Math.random() * simulations.length));
  change.hidden = false;
  change.addEventListener('click', () => showSimulation((current + 1) % simulations.length));

  const menu = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('navigation');
  const smallScreen = window.matchMedia('(max-width: 760px)');
  function resetMenu() {
    menu.hidden = !smallScreen.matches;
    navigation.hidden = smallScreen.matches;
    menu.setAttribute('aria-expanded', String(!navigation.hidden));
  }
  resetMenu();
  smallScreen.addEventListener('change', resetMenu);
  menu.addEventListener('click', () => {
    navigation.hidden = !navigation.hidden;
    menu.setAttribute('aria-expanded', String(!navigation.hidden));
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a') && smallScreen.matches) resetMenu();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navigation.querySelectorAll('a').forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin: '-15% 0px -65% 0px'});
    document.querySelectorAll('main > section, .page-content > section').forEach(section => observer.observe(section));
  }
  // ISO dates compare in chronological order. End dates remain upcoming for the full day in Tokyo.
  const today = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const archive = document.getElementById('completed-commitments');
  document.querySelectorAll('#upcoming-commitments [data-end]').forEach(item => {
    if (item.dataset.end && item.dataset.end < today) {
      archive.hidden = false;
      archive.querySelector('ul').prepend(item);
    }
  });
})();
