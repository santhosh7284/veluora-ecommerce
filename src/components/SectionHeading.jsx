import { Link } from 'react-router-dom';
import { ChevronRightIcon } from './Icons';

export default function SectionHeading({ eyebrow, title, description, linkTo, linkLabel }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm text-ink/60">{description}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className="btn-ghost group px-0 text-sm font-medium text-ink">
          {linkLabel}
          <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
