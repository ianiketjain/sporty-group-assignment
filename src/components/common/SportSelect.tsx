type SportSelectProps = {
  id: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

export function SportSelect({ id, value, options, onChange }: SportSelectProps) {
  return (
    <div className="min-w-0 sm:w-56">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        Sport
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:border-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-emerald-500"
      >
        {options.map((sport) => (
          <option key={sport} value={sport}>
            {sport}
          </option>
        ))}
      </select>
    </div>
  );
}
