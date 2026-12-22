(() => {
  const panel = document.querySelector('#explore-catalog-page');
  const source = document.querySelector('#explore-all-chapters');
  if (!panel || !source) return;

  const sidebar = document.querySelector('.explore-catalog-sidebar');
  const marker = document.querySelector('.explore-page-position');
  const chapterMenu = sidebar.querySelector('.explore-chapter-nav');
  const chapterLinks = [...chapterMenu.querySelectorAll('[data-chapter-link]')];
  const scrollControls = sidebar.querySelector('.chapter-scroll');
  const [up, down] = scrollControls.querySelectorAll('button');
  const range = scrollControls.querySelector('.chapter-range');
  const pager = document.querySelector('.explore-pager');
  const previous = pager.querySelector('[rel="prev"]');
  const next = pager.querySelector('[rel="next"]');
  const narrowScreen = window.matchMedia('(max-width: 860px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const chapters = [...source.content.children];
  const serverChapter = panel.firstElementChild.dataset.chapter;
  const catalogUrls = chapterLinks.map(link => new URL(link.href));

  function showChapterRange() {
    const { scrollTop, scrollHeight, clientHeight } = chapterMenu;
    scrollControls.hidden = scrollHeight <= clientHeight + 1;
    if (scrollControls.hidden) return;
    const visible = chapterLinks.filter(link =>
      link.offsetTop + link.offsetHeight > scrollTop + 1 && link.offsetTop < scrollTop + clientHeight - 1);
    if (!visible.length) return;
    const first = chapterLinks.indexOf(visible[0]) + 1;
    range.textContent = first + '–' + (first + visible.length - 1) + ' / ' + chapterLinks.length;
    up.disabled = scrollTop < 1;
    down.disabled = scrollTop + clientHeight >= scrollHeight - 1;
  }

  function scrollChapters(direction) {
    chapterMenu.scrollBy({
      top: direction * Math.max(40, chapterMenu.clientHeight - chapterLinks[0].offsetHeight),
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  }
  up.addEventListener('click', () => scrollChapters(-1));
  down.addEventListener('click', () => scrollChapters(1));
  chapterMenu.addEventListener('scroll', showChapterRange, { passive: true });

  function showChapter(index, from = null) {
    const chapter = chapters[index];
    if (!chapter) return;
    if (chapter.dataset.chapter !== panel.firstElementChild.dataset.chapter) {
      panel.replaceChildren(chapter.cloneNode(true));
      if (!reducedMotion.matches) {
        panel.animate([{ opacity: .5 }, { opacity: 1 }], { duration: 180 });
      }
    }
    marker.textContent = [marker.dataset.pageLabel, index + 1, marker.dataset.pageOf, chapters.length].join(' ');
    chapterLinks.forEach((link, i) => {
      link.classList.toggle('is-visible', i === index);
      if (i === index) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    for (const [link, target] of [[previous, index - 1], [next, index + 1]]) {
      link.hidden = !chapters[target];
      if (!link.hidden) link.href = catalogUrls[target].pathname;
    }

    const selected = chapterLinks[index];
    const top = selected.offsetTop;
    const bottom = top + selected.offsetHeight;
    if (top < chapterMenu.scrollTop) chapterMenu.scrollTop = top;
    else if (bottom > chapterMenu.scrollTop + chapterMenu.clientHeight) chapterMenu.scrollTop = bottom - chapterMenu.clientHeight;
    showChapterRange();

    if (from) {
      const url = catalogUrls[index].pathname;
      if (url !== location.pathname + location.hash) history.pushState(null, '', url);
      if (narrowScreen.matches || pager.contains(from)) {
        panel.focus({ preventScroll: true });
      }
      const panelTop = panel.getBoundingClientRect().top;
      if (panelTop < 0 || panelTop > window.innerHeight - 180) {
        const target = narrowScreen.matches && window.innerHeight >= 450 ? sidebar : panel;
        target.scrollIntoView({ block: 'start' });
      }
    }
  }

  function restore() {
    // Older catalog links also carry a chapter or topic fragment.
    const hash = location.hash === '#topic-mechanics/loom-and-sewing-machine'
      ? '#chapter-industry' : location.hash;
    const slug = hash.match(/^#(?:chapter|topic)-([^/]+)/)?.[1];
    let index = chapterLinks.findIndex(link => link.dataset.chapterLink === slug);
    if (index < 0) index = catalogUrls.findIndex(url => url.pathname === location.pathname);
    if (index < 0) index = chapterLinks.findIndex(link => link.dataset.chapterLink === serverChapter);
    showChapter(index);
  }

  function navigate(event) {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const index = catalogUrls.findIndex(url => url.pathname === link.pathname);
    if (index < 0) return;
    event.preventDefault();
    showChapter(index, link);
  }
  chapterMenu.addEventListener('click', navigate);
  pager.addEventListener('click', navigate);
  window.addEventListener('popstate', restore);
  window.addEventListener('resize', restore);
  restore();
})();
