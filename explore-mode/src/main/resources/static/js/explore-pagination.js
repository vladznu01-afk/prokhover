(() => {
  const panel = document.querySelector('#explore-catalog-page');
  const source = document.querySelector('#explore-all-chapters');
  if (!panel || !source) return;

  const stage = panel.parentElement;
  const sidebar = document.querySelector('.explore-catalog-sidebar');
  const marker = sidebar.querySelector('.explore-page-position');
  const chapterMenu = sidebar.querySelector('.explore-chapter-nav');
  const chapterLinks = [...chapterMenu.querySelectorAll('[data-chapter-link]')];
  const pager = document.querySelector('.explore-pager');
  const previous = pager.querySelector('[rel="prev"]');
  const next = pager.querySelector('[rel="next"]');
  const languageLinks = [...document.querySelectorAll('.language-switch a')];
  const narrowScreen = window.matchMedia('(max-width: 860px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const chapters = [...source.content.children];
  const firstTopicByChapter = new Map(chapters.map((chapter) =>
    [chapter.dataset.chapter, chapter.querySelector('[data-topic]').dataset.topic]
  ));
  const serverTopic = panel.querySelector('[data-topic]')?.dataset.topic;
  if (!serverTopic || !chapters.length) return;
  const firstCatalogTopic = firstTopicByChapter.values().next().value;
  const catalogUrls = new Map(chapterLinks.map((link) => [link.dataset.chapterLink, link.href]));

  const measure = document.createElement('div');
  measure.className = 'explore-page-measure';
  measure.setAttribute('aria-hidden', 'true');
  measure.inert = true;
  stage.append(measure);

  let pages = [];
  let topicsToPages = new Map();
  let current = 0;
  let currentTopic;
  let outgoing;
  let incomingAnimation;
  let resizeTimer;

  function locationForTopic(topic) {
    const url = new URL(catalogUrls.get(topic.split('/')[0]));
    url.hash = topic === firstCatalogTopic ? '' : 'topic-' + topic;
    return url;
  }

  function locationTopic() {
    const url = new URL(window.location.href);
    if (url.hash === '#topic-mechanics/loom-and-sewing-machine') return 'industry/loom-and-sewing-machine';
    if (url.hash.startsWith('#topic-')) return url.hash.slice('#topic-'.length);
    const chapter = url.hash.startsWith('#chapter-') ? url.hash.slice('#chapter-'.length) : '';
    return firstTopicByChapter.get(chapter)
      ?? (url.searchParams.has('page') ? serverTopic : firstCatalogTopic);
  }

  function paginate() {
    const pageTop = stage.getBoundingClientRect().top + window.scrollY;
    const reserve = pager.offsetHeight + parseFloat(getComputedStyle(pager).marginTop)
      + parseFloat(getComputedStyle(stage.closest('.explore-catalog')).paddingBottom) + 10;
    const available = Math.max(145, Math.floor(window.innerHeight - pageTop - reserve));
    pages = [];
    topicsToPages = new Map();
    let count = 0;
    let stageHeight = available;

    const startChapter = (chapter) => {
      const section = chapter.cloneNode(true);
      const grid = section.querySelector('.explore-topic-grid');
      grid.replaceChildren();
      measure.append(section);
      return grid;
    };

    const finishPage = () => {
      stageHeight = Math.max(stageHeight, Math.ceil(measure.getBoundingClientRect().height));
      const sections = [...measure.children];
      const topics = [...measure.querySelectorAll('[data-topic]')];
      for (const item of topics) topicsToPages.set(item.dataset.topic, pages.length);
      pages.push({ sections, firstTopic: topics[0].dataset.topic });
      measure.replaceChildren();
      count = 0;
    };

    for (const chapter of chapters) {
      let grid = startChapter(chapter);
      for (const item of chapter.querySelectorAll('[data-topic]')) {
        const card = item.cloneNode(true);
        grid.append(card);
        if (count && measure.getBoundingClientRect().height > available) {
          card.remove();
          if (!grid.childElementCount) grid.parentElement.remove();
          finishPage();
          grid = startChapter(chapter);
          grid.append(card);
        }
        count++;
      }
    }
    if (count) finishPage();
    stage.style.blockSize = stageHeight + 'px';
    sidebar.style.setProperty('--explore-sidebar-height', (stageHeight + pager.offsetHeight) + 'px');
  }

  function updatePagerLink(link, index) {
    const page = pages[index];
    link.hidden = false;
    link.href = locationForTopic(page?.firstTopic ?? currentTopic);
    link.setAttribute('aria-disabled', String(!page));
    link.tabIndex = page || document.activeElement === link ? 0 : -1;
  }

  function updateNavigation() {
    marker.textContent = [
      marker.dataset.pageLabel, current + 1, marker.dataset.pageOf, pages.length
    ].join(' ');
    const activeChapters = new Set(pages[current].sections.map((section) => section.dataset.chapter));
    for (const link of chapterLinks) {
      link.classList.toggle('is-visible', activeChapters.has(link.dataset.chapterLink));
    }
    updatePagerLink(previous, current - 1);
    updatePagerLink(next, current + 1);
    const topicUrl = locationForTopic(currentTopic);
    for (const link of languageLinks) {
      const url = new URL(link.href);
      url.hash = topicUrl.hash;
      url.search = topicUrl.search;
      link.href = url.href;
    }
  }

  function render(index, animate) {
    incomingAnimation?.cancel();
    outgoing?.remove();
    const direction = Math.sign(index - current);
    const play = animate && direction && !reducedMotion.matches && typeof panel.animate === 'function';

    if (play) {
      const layer = panel.cloneNode(true);
      layer.removeAttribute('id');
      for (const element of layer.querySelectorAll('[id]')) element.removeAttribute('id');
      layer.classList.add('explore-page-outgoing');
      layer.setAttribute('aria-hidden', 'true');
      layer.inert = true;
      stage.append(layer);
      outgoing = layer;
      layer.animate(
        [{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(' + (-14 * direction) + 'px)', opacity: 0 }],
        { duration: 170, easing: 'ease-in', fill: 'forwards' }
      ).finished.then(() => layer.remove(), () => layer.remove());
    }

    current = index;
    panel.replaceChildren(...pages[index].sections.map((section) => section.cloneNode(true)));
    updateNavigation();

    if (play) {
      incomingAnimation = panel.animate(
        [{ transform: 'translateX(' + (18 * direction) + 'px)', opacity: 0 },
          { transform: 'translateX(0)', opacity: 1 }],
        { duration: 290, easing: 'cubic-bezier(.22,.61,.36,1)' }
      );
    }
  }

  function select(topic, options = {}) {
    const index = topicsToPages.get(topic);
    if (index == null) return;
    currentTopic = topic;
    if (options.push) {
      const url = locationForTopic(topic);
      if (url.href !== window.location.href) history.pushState(null, '', url);
    }
    if (index !== current || options.force) render(index, options.animate);
    else updateNavigation();
  }

  function rebuild(topic) {
    if (narrowScreen.matches) chapterMenu.open = false;
    paginate();
    select(topicsToPages.has(topic) ? topic : pages[0].firstTopic, { force: true });
  }

  function isPrimaryClick(event) {
    return event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
  }

  pager.addEventListener('click', (event) => {
    const link = event.target.closest('a[rel]');
    if (!link || !isPrimaryClick(event)) return;
    event.preventDefault();
    const target = pages[current + (link === next ? 1 : -1)];
    if (target) select(target.firstTopic, { push: true, animate: true });
  });

  chapterMenu.addEventListener('click', (event) => {
    const link = event.target.closest('[data-chapter-link]');
    if (!link || !isPrimaryClick(event)) return;
    event.preventDefault();
    if (narrowScreen.matches) {
      chapterMenu.open = false;
      chapterMenu.querySelector('summary').focus({ preventScroll: true });
    }
    select(firstTopicByChapter.get(link.dataset.chapterLink), { push: true, animate: true });
  });

  history.scrollRestoration = 'manual';
  window.addEventListener('popstate', () => select(locationTopic(), { animate: true }));
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => rebuild(currentTopic), 130);
  });

  rebuild(locationTopic());
})();
