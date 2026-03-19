export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink-950 text-lg font-bold text-white shadow-soft">
        SM
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-signal-700">
          Social Media
        </p>
        <p className="text-lg font-semibold text-ink-950">Intelligence</p>
      </div>
    </div>
  );
}
