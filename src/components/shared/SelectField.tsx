"use client";

import { ChevronDown } from "lucide-react";

interface SelectOption {
  label: string;
  value: string;
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  hint?: string;
  error?: string;
  onChange: (value: string) => void;
}

export function SelectField({ id, label, value, options, hint, error, onChange }: SelectFieldProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold tracking-wide text-zinc-950">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="ui-select w-full appearance-none rounded-xl border border-zinc-300 bg-white px-3 py-2.5 pr-10 text-base font-semibold text-zinc-950 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-white text-zinc-950">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600"
          aria-hidden="true"
        />
      </div>
      {hint ? <p className="mt-2 text-sm text-zinc-600">{hint}</p> : null}
      {error ? <p className="mt-2 text-sm font-medium text-red-700">{error}</p> : null}
    </div>
  );
}
