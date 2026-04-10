"use client";

interface InputFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  hint?: string;
  error?: string;
  onChange: (value: number) => void;
}

export function InputField({
  id,
  label,
  value,
  min,
  max,
  step = 0.1,
  unit,
  hint,
  error,
  onChange,
}: InputFieldProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold tracking-wide text-zinc-950">
          {label}
        </label>
        <span className="text-sm font-medium text-zinc-700">
          {min} - {max} {unit}
        </span>
      </div>

      <div className="grid grid-cols-[1fr_8rem] gap-3">
        <input
          id={`${id}-range`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="ui-range h-2.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200"
          aria-label={`${label} range input`}
        />

        <div className="flex items-center gap-3 rounded-xl border border-zinc-300 bg-white px-3 shadow-sm">
          <input
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            value={Number.isNaN(value) ? "" : value}
            onChange={(event) => onChange(Number(event.target.value))}
            className="ui-input w-full bg-transparent py-2.5 text-base font-semibold text-zinc-950 outline-none placeholder:text-zinc-400"
            aria-label={label}
          />
          {unit ? <span className="text-sm font-semibold text-zinc-700">{unit}</span> : null}
        </div>
      </div>

      {hint ? <p className="mt-2 text-sm text-zinc-600">{hint}</p> : null}
      {error ? <p className="mt-2 text-sm font-medium text-red-700">{error}</p> : null}
    </div>
  );
}
