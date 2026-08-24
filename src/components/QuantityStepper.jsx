export default function QuantityStepper({ value, onChange, min = 1, max = 10 }) {
  return (
    <div className="inline-flex items-center rounded-full border border-ink/15 bg-white">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="grid h-9 w-9 place-items-center rounded-full text-lg leading-none text-ink/70 transition-colors hover:text-blush-600 disabled:opacity-30"
      >
        −
      </button>
      <span className="w-8 text-center text-sm font-medium" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="grid h-9 w-9 place-items-center rounded-full text-lg leading-none text-ink/70 transition-colors hover:text-blush-600 disabled:opacity-30"
      >
        +
      </button>
    </div>
  );
}
