import { StarIcon } from './Icons';

export default function Rating({ value, reviews, size = 'sm' }) {
  const dimension = size === 'lg' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <div className="flex items-center gap-1.5">
      <span className="flex text-gold">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon key={star} className={dimension} filled={star <= Math.round(value)} />
        ))}
      </span>
      <span className="text-xs text-ink/60">
        {value.toFixed(1)}
        {reviews != null && ` (${reviews.toLocaleString('en-IN')})`}
      </span>
    </div>
  );
}
