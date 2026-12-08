import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const PracticeCard = ({ number, title, subServices = [], to, className = '' }) => {
  return (
    <Link
      to={to}
      className={`practice-card group block p-7 md:p-8 min-h-[290px] flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${className}`}
    >
      {/* Sweeping blue tint fill starting from top-right arrow square (350ms) */}
      <span aria-hidden="true" className="practice-card-fill" />

      {/* Top row: 01 left, arrow in filled square top-right */}
      <div className="relative z-10 flex items-start justify-between">
        <span className="type-index text-navy">{number}</span>
        <span className="practice-card-arrow-box w-11 h-11 flex items-center justify-center shrink-0">
          <ArrowUpRight size={18} strokeWidth={1.75} className="practice-card-arrow" />
        </span>
      </div>

      {/* Bottom: sub-services + title */}
      <div className="relative z-10 mt-10">
        {subServices.length > 0 && (
          <ul className="mb-5 space-y-1.5">
            {subServices.map((item, idx) => (
              <li
                key={idx}
                className="practice-card-sub-item type-body text-[15px] text-navy flex items-center gap-2"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <span className="w-1.5 h-1.5 bg-navy shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        <h3 className="type-h3 text-navy">{title}</h3>
      </div>
    </Link>
  );
};

export default PracticeCard;
