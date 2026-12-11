for (const shelf of document.querySelectorAll('[data-shelf]')) {
  const form = shelf.querySelector('[data-shelf-filters]');
  const list = shelf.querySelector('[data-shelf-list]');
  const results = [...list.querySelectorAll('[data-shelf-item]')];
  const status = shelf.querySelector('[data-shelf-status]');
  const more = shelf.querySelector('[data-shelf-more]');
  const pageSize = Number(shelf.dataset.pageSize);
  const fields = [...form.elements].filter(field => field.name);
  let visible = pageSize;
  const normalize = value => value.normalize('NFKD').toLowerCase().replace(/\p{Diacritic}/gu, '');

  function readURL() {
    const parameters = new URLSearchParams(location.search);
    for (const field of fields) field.value = parameters.get(field.name) || '';
  }

  function show() {
    const { q, reihe, format, autor, sort, verfuegbar } = form.elements;
    const terms = normalize(q?.value || '').trim().split(/\s+/).filter(Boolean);
    const matching = results.filter(({ dataset: data }) =>
      (!reihe?.value || data.series === reihe.value) &&
      (!format?.value || data.formats.split(' ').includes(format.value)) &&
      (!autor?.value || data.author === autor.value) &&
      (!verfuegbar?.value || data.live === 'true') &&
      terms.every(term => normalize(data.search).includes(term)));
    if (sort?.value === 'title') matching.sort((a, b) => a.dataset.title.localeCompare(b.dataset.title));
    if (sort?.value === 'recent') matching.sort((a, b) => b.dataset.date.localeCompare(a.dataset.date) || a.dataset.title.localeCompare(b.dataset.title));
    results.forEach(card => { card.hidden = true; });
    for (const card of matching.slice(0, visible)) {
      list.append(card);
      card.hidden = false;
    }
    status.textContent = matching.length + ' ' + shelf.dataset.resultLabel;
    more.hidden = matching.length <= visible;
  }

  function filter() {
    const url = new URL(location.href);
    for (const { name, value } of fields) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    history.replaceState(null, '', url);
    visible = pageSize;
    show();
  }

  form.hidden = false;
  form.addEventListener('input', filter);
  form.addEventListener('submit', event => { event.preventDefault(); filter(); });
  form.addEventListener('reset', () => {
    fields.forEach(field => { field.value = ''; });
    filter();
  });
  more.addEventListener('click', () => { visible += pageSize; show(); });
  window.addEventListener('popstate', () => { readURL(); visible = pageSize; show(); });
  readURL();
  show();
}
