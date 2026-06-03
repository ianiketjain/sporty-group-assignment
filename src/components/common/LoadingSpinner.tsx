type LoadingSpinnerProps = {
  label?: string;
  size?: 'sm' | 'md';
};

export function LoadingSpinner({ label = 'Loading', size = 'md' }: LoadingSpinnerProps) {
  const dimension = size === 'sm' ? 'h-5 w-5 border-2' : 'h-8 w-8 border-[3px]';

  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-6"
      role="status"
      aria-live="polite"
    >
      <div
        className={`${dimension} animate-spin rounded-full border-slate-200 border-t-emerald-500`}
        aria-hidden="true"
      />
      <p className="text-sm text-slate-600">{label}</p>
    </div>
  );
}
