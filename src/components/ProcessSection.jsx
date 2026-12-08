import './sections.css';

const steps = [
  ['Consultation', 'Understanding your IP landscape, goals, and objectives.'],
  ['Evaluation', 'Comprehensive review and formulating a strategy.'],
  ['Filing', 'Documentation, submissions, and legal proceedings.'],
  ['Protection', 'Ongoing monitoring, enforcement, and threat detection.'],
];

export default function ProcessSection() {
  return (
    <section id="process" className="process">
      <div className="wrap process-grid">
        <header>
          <p className="eyebrow">Methodology</p>
          <h2>Our process</h2>
        </header>
        <ol>
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
