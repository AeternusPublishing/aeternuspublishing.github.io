// Opens the chosen realm in place. Without JavaScript all seven stay visible.
(() => {
  const realms = [...document.querySelectorAll('.ti-realm')];
  const gates = [...document.querySelectorAll('.ti-gate')];
  if (!realms.length) return;
  const show = id => {
    if (!realms.some(realm => realm.id === id)) return false;
    realms.forEach(realm => { realm.hidden = realm.id !== id; });
    gates.forEach(gate => gate.hash === '#' + id ? gate.setAttribute('aria-current', 'true') : gate.removeAttribute('aria-current'));
    return true;
  };
  const enter = id => {
    if (!show(id)) return;
    const realm = document.getElementById(id);
    realm.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    realm.querySelector('h2').focus({ preventScroll: true });
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href*="#"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || link.pathname !== location.pathname) return;
    const id = link.hash.slice(1);
    if (!realms.some(realm => realm.id === id)) return;
    event.preventDefault();
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    enter(id);
  });
  addEventListener('popstate', () => show(location.hash.slice(1)) || show(realms[2].id));
  if (realms.some(realm => '#' + realm.id === location.hash)) enter(location.hash.slice(1));
  else show(realms[2].id);
})();
