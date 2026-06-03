type SearchInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

export function SearchInput({ id, value, onChange }: SearchInputProps) {
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        Search leagues
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by league name"
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-emerald-500"
        autoComplete="off"
      />
    </div>
  );
}
