export function LanguageToggle({ value, onChange }) {
  const options = [
    { id: 'en', label: 'EN' },
    { id: 'bilingual', label: 'EN + ने' },
    { id: 'ne', label: 'नेपाली' },
  ];
  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={`rounded-md px-2.5 py-1 transition ${
            value === opt.id ? 'bg-white text-crimson-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
