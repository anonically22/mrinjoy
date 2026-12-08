import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const EditorialIndexRow = ({ number, title, description, to, onClick }) => {
  const content = (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-t border-blue/25 py-8 px-4 -mx-4 rounded-none group hover:bg-blue/10 focus-visible:bg-blue/10 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] w-full text-left items-start">
      <div className="md:col-span-1 flex items-start pt-1.5">
        <span className="type-index text-blue group-hover:text-navy group-focus-visible:text-navy transition-colors duration-300">
          {number}
        </span>
      </div>

      <div className="md:col-span-4">
        <h3 className="type-h3 text-navy mb-2 md:mb-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2">
          {title}
        </h3>
      </div>

      <div className="md:col-span-6">
        <p className="type-body text-blue group-hover:text-navy group-focus-visible:text-navy transition-colors duration-300">
          {description}
        </p>
      </div>

      <div className="md:col-span-1 flex md:justify-end mt-2 md:mt-1.5">
        <div className="flex items-center gap-2 text-navy md:opacity-0 md:-translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <span className="md:hidden type-ui">Explore</span>
          <ArrowRight size={18} />
        </div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block w-full group focus-visible:outline-none">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="block w-full cursor-pointer group focus-visible:outline-none">
        {content}
      </button>
    );
  }

  return <div className="block w-full">{content}</div>;
};

export default EditorialIndexRow;
