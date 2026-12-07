import { createRoot } from 'react-dom/client';
import './laboratory.css';

type Experiment = {
  title: string;
  description: string;
  status: string;
};

function ExperimentCard({ experiment }: { experiment: Experiment }) {
  return (
    <div className="lab-experiment" data-react-experiment>
      <h3>{experiment.title}</h3>
      <p className="lab-status">{experiment.status}</p>
      <p>{experiment.description}</p>
    </div>
  );
}

const root = document.getElementById('mechanics-lab');
if (root) {
  const { title, description, status } = root.dataset;
  if (title && description && status) {
    createRoot(root).render(<ExperimentCard experiment={{ title, description, status }} />);
  }
}
