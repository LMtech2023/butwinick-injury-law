(function () {
  const burger = document.querySelector('.header__burger');
  const menu = document.getElementById('nav-menu');

  if (!burger || !menu) return;

  burger.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('header__menu--open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
})();
