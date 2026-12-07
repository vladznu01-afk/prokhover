import { createRoot } from 'react-dom/client';
import './laboratory.css';

type Experiment = {
  title: string;
  description: string;
  status: string;
  lessonUrl: string;
  lessonLabel: string;
};

function ExperimentCard({ experiment }: { experiment: Experiment }) {
  return (
    <section className="lab-experiment" aria-labelledby="lab-experiment-title" data-react-experiment>
      <h2 id="lab-experiment-title">{experiment.title}</h2>
      <p className="lab-status">{experiment.status}</p>
      <p>{experiment.description}</p>
      <a href={experiment.lessonUrl}>{experiment.lessonLabel}</a>
    </section>
  );
}

const root = document.getElementById('mechanics-lab');
if (root) {
  const { title, description, status, lessonUrl, lessonLabel } = root.dataset;
  if (title && description && status && lessonUrl && lessonLabel) {
    createRoot(root).render(<ExperimentCard experiment={{ title, description, status, lessonUrl, lessonLabel }} />);
  }
}
