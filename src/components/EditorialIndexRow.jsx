import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const EditorialIndexRow = ({ number, title, description, to, onClick }) => {
  const content = (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-t border-gold/20 py-8 group hover:border-gold/60 transition-colors duration-500 w-full text-left items-start">
      <div className="md:col-span-1 flex items-start">
        <span className="font-mono text-[13px] text-muted group-hover:text-gold transition-colors duration-500">
          {number}
        </span>
      </div>
      
      <div className="md:col-span-4">
        <h3 className="font-display text-[22px] md:text-[24px] text-parchment mb-2 md:mb-0 group-hover:text-gold transition-colors duration-300">
          {title}
        </h3>
      </div>
      
      <div className="md:col-span-6">
        <p className="text-muted text-[15px] font-body leading-[1.6]">
          {description}
        </p>
      </div>
      
      <div className="md:col-span-1 flex md:justify-end mt-4 md:mt-0">
        <div className="flex items-center gap-2 opacity-50 md:opacity-0 md:-translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
          <span className="md:hidden font-mono text-[11px] uppercase tracking-widest text-gold">Explore</span>
          <ArrowRight size={18} className="text-gold" />
        </div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block w-full">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} className="block w-full cursor-pointer">
        {content}
      </button>
    );
  }

  return (
    <div className="block w-full">
      {content}
    </div>
  );
};

export default EditorialIndexRow;
