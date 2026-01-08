"use client";

import { inputStyles } from "./index";

interface StepAgeProps {
  value: string;
  onChange: (value: string) => void;
}

export function StepAge({ value, onChange }: StepAgeProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-slate-900 md:text-3xl">
        How old are you now?
      </h2>
      <input
        type="number"
        inputMode="numeric"
        placeholder="Enter your age"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputStyles}
        autoFocus
        min={18}
        max={120}
      />
    </div>
  );
}
