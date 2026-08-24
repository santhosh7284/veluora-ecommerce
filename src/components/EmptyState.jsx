import { Link } from 'react-router-dom';

export default function EmptyState({ icon, title, description, actionTo = '/shop', actionLabel = 'Continue Shopping' }) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-20 text-center">
      {icon && <div className="grid h-14 w-14 place-items-center rounded-full bg-blush-50 text-blush-500">{icon}</div>}
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="max-w-sm text-sm text-ink/60">{description}</p>
      <Link to={actionTo} className="btn-primary mt-3">
        {actionLabel}
      </Link>
    </div>
  );
}
