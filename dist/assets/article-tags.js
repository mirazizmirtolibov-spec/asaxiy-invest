(() => {
  const filters = document.querySelector('.article-tags[hidden]');
  if (!filters) return;

  const links = [...filters.querySelectorAll('[data-article-filter]')];
  const cards = [...document.querySelectorAll('[data-article-tags]')];

  function render() {
    const requested = new URLSearchParams(location.search).get('tag');
    const active = links.find(link => link.dataset.articleFilter === requested) ?? links[0];
    const tag = active.dataset.articleFilter;

    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    let visibleIndex = 0;
    for (const card of cards) {
      card.hidden = Boolean(tag) && !card.dataset.articleTags.split(' ').includes(tag);
      card.classList.toggle('story-image-right', !card.hidden && visibleIndex++ % 2 === 1);
    }
  }

  filters.addEventListener('click', event => {
    const link = event.target.closest('[data-article-filter]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.href !== location.href) history.pushState(null, '', link.href);
    render();
  });

  window.addEventListener('popstate', render);
  document.querySelector('.story-grid').classList.add('is-filterable');
  render();
  filters.hidden = false;
})();
