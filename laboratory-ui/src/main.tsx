import type { Experiment } from './render';
import './laboratory.css';

const modules = import.meta.glob<Experiment>('./experiments/*/*/index.tsx');

function observeLesson(lesson: HTMLElement) {
  const topic = lesson.dataset.laboratoryTopic;
  const entry = Object.keys(modules).find(path => path.endsWith('/' + topic + '/index.tsx'));
  if (!entry) throw new Error('Unknown laboratory: ' + topic);

  const loadExperiment = modules[entry];
  const sections = Array.from(lesson.querySelectorAll<HTMLElement>('.lab-lesson'));
  let observer: IntersectionObserver | undefined;
  let started = false;

  async function load() {
    if (started) return;
    started = true;
    observer?.disconnect();
    window.removeEventListener('hashchange', checkAnchor);
    const [{ mount }, experiment] = await Promise.all([import('./render'), loadExperiment()]);
    mount(lesson, experiment);
  }

  function checkAnchor() {
    if (sections.some(section => location.hash === '#' + section.id)) void load();
  }

  if (typeof IntersectionObserver === 'undefined' || !sections.length) return void load();
  observer = new IntersectionObserver(entries => {
    if (entries.some(item => item.isIntersecting)) void load();
  }, { rootMargin: '400px 0px' });
  for (const section of sections) observer.observe(section);
  window.addEventListener('hashchange', checkAnchor);
  checkAnchor();
}

const lesson = document.querySelector<HTMLElement>('[data-laboratory-topic]');
if (lesson) observeLesson(lesson);
