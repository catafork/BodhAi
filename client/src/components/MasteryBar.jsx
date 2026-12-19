export function MasteryBar({ value = 0, label }) {
  const clamped = Math.max(0, Math.min(100, value));
  const color = clamped >= 70 ? 'bg-emerald-500' : clamped >= 50 ? 'bg-amber-500' : 'bg-crimson-600';
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1 flex justify-between text-xs font-medium text-slate-600">
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
